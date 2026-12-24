import OpenAI from 'openai';
import { NextResponse } from 'next/server';

/**
 * Shared AI client. Uses Groq when GROQ_API_KEY is set, otherwise OpenAI when
 * OPENAI_API_KEY is set. Callers keep using OpenAI model names ('gpt-4o',
 * 'gpt-4o-mini', 'whisper-1'); they are translated when running on Groq.
 *
 * Groq's free limits are small (per model: 8K tokens/minute, 100 requests/day,
 * shared by the whole site; the picture model may also write only 1K
 * tokens/minute), so this module also keeps each
 * request within the per-minute limit and moves on to another model when one
 * is used up. Set GROQ_TOKENS_PER_MINUTE after moving to a bigger Groq plan.
 */

export type AIProvider = 'groq' | 'openai';
type AIErrorCode = 'not_configured' | 'bad_key' | 'busy' | 'daily_limit' | 'too_long' | 'unavailable';

const GROQ_BASE_URL = process.env.GROQ_BASE_URL || 'https://api.groq.com/openai/v1';
const GROQ_TOKENS_PER_MINUTE = Number(process.env.GROQ_TOKENS_PER_MINUTE) || 8000;
const GROQ_LARGE = 'openai/gpt-oss-120b';
const GROQ_SMALL = 'openai/gpt-oss-20b';
const GROQ_VISION = 'qwen/qwen3.8-27b';
const GROQ_WHISPER = 'whisper-large-v3-turbo';
/** What the picture model may write per request on the free plan, kept just under its 1K/minute limit. */
const GROQ_VISION_OUTPUT = 950;
const onFreeLimits = GROQ_TOKENS_PER_MINUTE <= 8000;

/** Smallest answer worth asking for; prompts are shortened to leave this much room. */
const MIN_OUTPUT_TOKENS = 1200;
/** Token counts here are estimates, so stay a little under the real limit. */
const SAFETY_TOKENS = 400;
const IMAGE_TOKENS = 1500;
/** A model that needs longer than this to recover has hit its daily limit. */
const DAILY_LIMIT_SECONDS = 300;

const STATUS: Record<AIErrorCode, number> = {
  not_configured: 503,
  bad_key: 503,
  busy: 429,
  daily_limit: 429,
  too_long: 413,
  unavailable: 503,
};

/** An AI failure whose message is safe and useful to show to the student. */
export class AIError extends Error {
  readonly status: number;
  constructor(readonly code: AIErrorCode, message: string, readonly retryAfter?: number) {
    super(message);
    this.name = 'AIError';
    this.status = STATUS[code];
  }
}

export function getAIProvider(): AIProvider | null {
  if (process.env.GROQ_API_KEY?.trim()) return 'groq';
  if (process.env.OPENAI_API_KEY?.trim()) return 'openai';
  return null;
}

export function isAIConfigured(): boolean {
  return getAIProvider() !== null;
}

function notConfigured(): AIError {
  return new AIError('not_configured', 'The AI is not set up yet. Please try again later.');
}

/** JSON reply for an AIError, or null for any other error so callers can use their own handling. */
export function aiErrorResponse(error: unknown, extra: Record<string, unknown> = {}): NextResponse | null {
  if (!(error instanceof AIError)) return null;
  return NextResponse.json(
    { success: false, error: error.message, message: error.message, code: error.code, ...extra },
    {
      status: error.status,
      headers: error.retryAfter ? { 'Retry-After': String(Math.ceil(error.retryAfter)) } : undefined,
    }
  );
}

let client: OpenAI | null = null;

// Created on first use: constructing it at import time throws when no key is
// set, which breaks `next build` (Next imports every route).
function getClient(): OpenAI {
  if (!client) {
    const provider = getAIProvider();
    if (!provider) throw notConfigured();
    client =
      provider === 'groq'
        ? new OpenAI({ apiKey: process.env.GROQ_API_KEY!.trim(), baseURL: GROQ_BASE_URL, maxRetries: 0, timeout: 60_000 })
        : new OpenAI({ apiKey: process.env.OPENAI_API_KEY!.trim() });
  }
  return client;
}

/** Groq has no voices for Indian languages, so reading aloud needs OpenAI; without it the browser's voice is used. */
export function getSpeechClient(): OpenAI | null {
  const key = process.env.OPENAI_API_KEY?.trim();
  return key ? new OpenAI({ apiKey: key }) : null;
}

type ChatParams = OpenAI.Chat.Completions.ChatCompletionCreateParamsNonStreaming;
type ChatMessage = OpenAI.Chat.Completions.ChatCompletionMessageParam;

export interface AIChatOptions {
  /** Drop old messages and shorten the last one instead of failing when the prompt is too long. */
  shortenIfNeeded?: boolean;
  /** Room to keep for the answer when shortening. Structured (JSON) answers need more, or they get cut off. */
  minOutput?: number;
  /** Think longer before answering. For work where a wrong answer matters, such as exam questions. */
  careful?: boolean;
  /** When the AI is briefly busy, wait and retry for up to this many seconds instead of failing. */
  patience?: number;
  /** Fail with 'too_long' rather than accept a shorter answer than asked for. */
  needsFullOutput?: boolean;
  /** Start from a different model, so parallel requests use separate limits. */
  startAt?: number;
}

export type AIChatCompletion = OpenAI.Chat.Completions.ChatCompletion & {
  /** True when part of the last message was left out to fit the limit. */
  shortened?: boolean;
};

/** Rough token count. Indian scripts use far more tokens per character than English. */
export function estimateTokens(text: string): number {
  const nonLatin = (text.match(/[^\u0000-\u024f\u2000-\u22ff]/g) || []).length;
  return Math.ceil((text.length - nonLatin) / 3.5 + nonLatin / 1.3);
}

function messageTokens(message: ChatMessage): number {
  const content = message.content;
  if (!content) return 4;
  if (typeof content === 'string') return estimateTokens(content) + 4;
  return (content as any[]).reduce(
    (sum, part) => sum + (part.type === 'text' ? estimateTokens(part.text) : IMAGE_TOKENS),
    4
  );
}

const total = (messages: ChatMessage[]) => messages.reduce((sum, m) => sum + messageTokens(m), 0);

function shortenText(text: string, maxTokens: number): string {
  const keep = Math.max(200, Math.floor(text.length * (maxTokens / estimateTokens(text)) * 0.95));
  // Keep the start and the end: the question can be on either side of attached text.
  const head = Math.floor(keep * 0.75);
  return `${text.slice(0, head)}\n\n[... part of this text was left out because it was too long ...]\n\n${text.slice(-(keep - head))}`;
}

function fitMessages(original: ChatMessage[], room: number, shorten: boolean) {
  const messages = [...original];
  if (shorten) {
    // Oldest conversation first; always keep the system prompt and the new message.
    while (total(messages) > room && messages.length > 2) {
      messages.splice(messages[0].role === 'system' ? 1 : 0, 1);
    }
  }
  let shortened = false;
  if (total(messages) > room) {
    const last = messages[messages.length - 1];
    const left = room - total(messages.slice(0, -1));
    if (!shorten || typeof last.content !== 'string' || left < 300) {
      throw new AIError('too_long', 'That is too long for the AI to read in one go. Please send a shorter piece.');
    }
    messages[messages.length - 1] = { ...last, content: shortenText(last.content, left) } as ChatMessage;
    shortened = true;
  }
  return { messages, shortened };
}

/** Models that recently hit a limit, and when they can be used again. */
const restingUntil = new Map<string, number>();

function limitError(seconds: number): AIError {
  if (seconds > DAILY_LIMIT_SECONDS) {
    return new AIError(
      'daily_limit',
      'The free AI limit for today has been used up. Please try again later or tomorrow.',
      seconds
    );
  }
  const wait = Math.max(5, Math.ceil(seconds));
  return new AIError('busy', `The AI is busy right now. Please try again in about ${wait} seconds.`, wait);
}

function secondsToWait(error: any): number {
  const header = Number(error?.headers?.get?.('retry-after') ?? error?.headers?.['retry-after']);
  if (header > 0) return header;
  return /per day|\((RPD|TPD|ASD)\)/i.test(error?.message || '') ? 3600 : 60;
}

/** Groq reports a request that can never fit as 413, or as 429 "Request too large". */
function isTooLarge(error: any): boolean {
  return error?.status === 413 || (error?.status === 429 && /request too large/i.test(error?.message || ''));
}

function toAIError(error: any): Error {
  if (error instanceof AIError) return error;
  if (error?.status === 401 || error?.status === 403) {
    return new AIError('bad_key', 'The AI is not set up correctly. Please try again later.');
  }
  if (error?.status === 429) return limitError(secondsToWait(error));
  if (error instanceof OpenAI.APIConnectionError || error?.status >= 500) {
    return new AIError('unavailable', 'The AI service is not responding. Please try again in a minute.');
  }
  return error;
}

async function groqChat(params: ChatParams, options: AIChatOptions): Promise<AIChatCompletion> {
  const { model, max_tokens, messages: original, ...rest } = params;
  const hasImage = original.some(
    (m) => Array.isArray(m.content) && (m.content as any[]).some((part) => part.type === 'image_url')
  );
  let models = hasImage
    ? [GROQ_VISION]
    : model.includes('mini')
      ? [GROQ_SMALL, GROQ_LARGE, GROQ_VISION]
      : [GROQ_LARGE, GROQ_VISION, GROQ_SMALL];
  const wanted = max_tokens ?? 1000;
  // The picture model cannot write long answers on the free plan.
  if (!hasImage && onFreeLimits && wanted > GROQ_VISION_OUTPUT * 1.2) {
    models = models.filter((m) => m !== GROQ_VISION);
  }
  if (options.startAt) {
    const n = options.startAt % models.length;
    models = [...models.slice(n), ...models.slice(0, n)];
  }

  const budget = GROQ_TOKENS_PER_MINUTE - SAFETY_TOKENS;
  const room = budget - Math.min(wanted, options.minOutput ?? MIN_OUTPUT_TOKENS);
  const { messages, shortened } = fitMessages(original, room, !!options.shortenIfNeeded);
  const left = budget - total(messages);

  const ask = (name: string, limit: number) => {
    const isGptOss = name.startsWith('openai/');
    // Thinking counts towards the output, so allow extra for it.
    const thinking = !isGptOss ? 0 : options.careful ? 2000 : 600;
    return getClient().chat.completions.create({
      ...rest,
      model: name,
      messages,
      max_completion_tokens: Math.min(wanted + thinking, left, limit),
      ...(isGptOss
        ? { reasoning_effort: options.careful ? 'medium' : 'low', include_reasoning: false }
        : { reasoning_effort: 'none' }),
    } as any) as Promise<AIChatCompletion>;
  };
  const tooLong = new AIError('too_long', 'That is too long for the AI to handle in one go. Please send a shorter piece.');

  let lastError: unknown = null;
  const waits: number[] = [];
  for (const name of models) {
    const resting = ((restingUntil.get(name) || 0) - Date.now()) / 1000;
    if (resting > 0) {
      waits.push(resting);
      continue;
    }
    try {
      let completion: AIChatCompletion;
      try {
        completion = await ask(name, Infinity);
      } catch (error: any) {
        // Over this model's output limit however long we wait: ask for a shorter answer.
        if (name !== GROQ_VISION || !isTooLarge(error)) throw error;
        if (options.needsFullOutput) throw tooLong;
        completion = await ask(name, GROQ_VISION_OUTPUT);
      }
      if (!completion.choices?.[0]?.message?.content?.trim()) {
        lastError = new AIError('unavailable', 'The AI did not return an answer. Please try again.');
        continue;
      }
      completion.shortened = shortened;
      return completion;
    } catch (error: any) {
      lastError = error;
      console.error(`Groq ${name} failed:`, error?.status || '', error?.message);
      if (isTooLarge(error)) {
        lastError = tooLong;
      } else if (error?.status === 429 && !(error instanceof AIError)) {
        const seconds = secondsToWait(error);
        restingUntil.set(name, Date.now() + seconds * 1000);
        waits.push(seconds);
      } else if (error?.status === 401 || error?.status === 403) {
        break; // Same key for every model.
      }
      // Otherwise (limit reached, model retired, server problem): try the next model.
    }
  }

  if (waits.length) throw limitError(Math.min(...waits));
  throw toAIError(lastError);
}

async function createChat(params: ChatParams, options: AIChatOptions = {}): Promise<AIChatCompletion> {
  if (getAIProvider() === 'groq') {
    const giveUpAt = Date.now() + (options.patience || 0) * 1000;
    for (;;) {
      try {
        return await groqChat(params, options);
      } catch (error) {
        const wait = error instanceof AIError && error.code === 'busy' ? (error.retryAfter || 60) * 1000 : Infinity;
        if (Date.now() + wait > giveUpAt) throw error;
        await new Promise((resolve) => setTimeout(resolve, wait));
      }
    }
  }
  try {
    return await getClient().chat.completions.create(params);
  } catch (error) {
    throw toAIError(error);
  }
}

async function createTranscription(params: OpenAI.Audio.TranscriptionCreateParamsNonStreaming) {
  const model = getAIProvider() === 'groq' ? GROQ_WHISPER : params.model;
  try {
    return await getClient().audio.transcriptions.create({ ...params, model });
  } catch (error) {
    throw toAIError(error);
  }
}

export const openai = {
  chat: { completions: { create: createChat } },
  audio: { transcriptions: { create: createTranscription } },
};

/** Text of a reply, with a note when the question or the answer had to be cut short. */
export function replyText(completion: AIChatCompletion): string {
  const choice = completion.choices[0];
  let text = choice?.message?.content || '';
  if (!text) return text;
  if (choice.finish_reason === 'length') {
    text += '\n\n<em>This answer was cut short because it reached the length limit. Ask me to continue from here.</em>';
  }
  if (completion.shortened) {
    text += '\n\n<em>Your text was too long to read in one go, so part of it was left out. For a complete answer, send it in smaller parts.</em>';
  }
  return text;
}

/** Parses JSON from an AI reply, allowing for code fences, surrounding text and trailing commas. */
export function parseJSON(content: string): any {
  const cleaned = content.replace(/```(?:json)?\n?/g, '').trim();
  const start = cleaned.search(/[[{]/);
  const end = Math.max(cleaned.lastIndexOf('}'), cleaned.lastIndexOf(']'));
  const json = start >= 0 && end > start ? cleaned.slice(start, end + 1) : cleaned;
  try {
    return JSON.parse(json);
  } catch {
    return JSON.parse(json.replace(/,(\s*[}\]])/g, '$1'));
  }
}

/** Asks for a JSON reply. If it is broken or fails the check, asks once more, starting with another model. */
export async function askForJSON(
  params: ChatParams,
  options: AIChatOptions = {},
  isValid: (value: any) => boolean = () => true
): Promise<any> {
  const [first, ...others] = params.messages;
  const messages = [
    { ...first, content: `${first.content} Write the JSON compactly, without indentation or line breaks between items.` } as ChatMessage,
    ...others,
  ];
  for (let attempt = 0; attempt < 2; attempt++) {
    const completion = await createChat({ ...params, messages }, { ...options, startAt: attempt });
    try {
      const value = parseJSON(completion.choices[0]?.message?.content || '');
      if (isValid(value)) return value;
      console.error('AI JSON reply was missing required parts');
    } catch (error: any) {
      console.error('AI JSON reply could not be read:', error?.message, completion.choices[0]?.finish_reason);
    }
  }
  throw new AIError('unavailable', 'The AI did not return a usable result. Please try again.');
}

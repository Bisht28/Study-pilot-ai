import { AIError, estimateTokens, getAIProvider, openai, parseJSON } from '@/lib/openai-client';

export interface PaperDetails {
  subject: string;
  year?: string;
  board?: string;
}

export interface PaperResult {
  /** Solved questions in paper order, as returned by the AI. */
  solutions: any[];
  /** How many parts the paper was split into, and how many of them were solved. */
  parts: number;
  solvedParts: number;
  /** Why some parts are missing, when they are. */
  error?: Error;
}

/** Small enough that the text and its worked answers fit one Groq request. */
const PART_TOKENS = 900;
/** One for each model that can write long answers. */
const PARTS_AT_ONCE = 2;

const SYSTEM_PROMPT =
  'You are an expert educator solving exam papers. Always respond with valid JSON only. Solve every question you are given, accurately, with a clear step-by-step solution for each one.';

function buildPrompt(text: string, { subject, year, board }: PaperDetails, part: number, parts: number): string {
  return `Solve this previous year exam paper.

- Subject: ${subject}
- Year: ${year || 'Not specified'}
- Board: ${board || 'Not specified'}
${parts > 1 ? `\nThis is part ${part} of ${parts}. Solve only the questions in this part. If a part has no questions (only instructions), return [].\n` : ''}
Paper text:
${text}

Solve EVERY question above, from the first to the last, in all sections. Do not skip any.

Return a JSON array:
[
  {
    "questionNumber": "1",
    "question": "Complete question text",
    "type": "multiple_choice" | "short_answer" | "long_answer",
    "options": ["Option A", "Option B", "Option C", "Option D"],
    "explanation": "Step-by-step solution",
    "correctAnswer": "The final answer that the solution arrives at",
    "concepts": ["Concept 1", "Concept 2"]
  }
]

Work each question out in "explanation" first and check it, then give "correctAnswer". Include "options" only for multiple choice questions. Return only the JSON array.`;
}

/** Splits the paper between questions where possible, so a question is not cut in half. */
export function splitPaper(text: string, maxTokens = PART_TOKENS): string[] {
  const parts: string[] = [];
  let current: string[] = [];
  let size = 0;
  const push = () => {
    if (current.join('').trim()) parts.push(current.join('\n'));
    current = [];
    size = 0;
  };
  for (const line of text.split('\n')) {
    // A single very long line (common in PDF text) is cut into pieces.
    const lineTokens = estimateTokens(line);
    const step = lineTokens > maxTokens ? Math.floor((line.length * maxTokens) / lineTokens) : line.length || 1;
    for (let i = 0; i === 0 || i < line.length; i += step) {
      const piece = line.slice(i, i + step);
      const tokens = estimateTokens(piece);
      const startsQuestion = /^\s*(?:Q(?:uestion)?\.?\s*)?\d{1,3}\s*[.):]/i.test(piece);
      if (size + tokens > maxTokens || (startsQuestion && size > maxTokens * 0.7)) push();
      current.push(piece);
      size += tokens;
    }
  }
  push();
  return parts;
}

/**
 * Solves a whole paper. OpenAI takes it in one request; Groq's free limits are
 * too small for that, so the paper is solved in parts until `deadline` (ms
 * timestamp). Whatever was solved by then is returned.
 */
export async function solvePaper(text: string, details: PaperDetails, deadline: number): Promise<PaperResult> {
  const onGroq = getAIProvider() === 'groq';
  const texts = onGroq ? splitPaper(text) : [text];
  const solved = new Map<number, any[]>();
  const attempts = new Map<number, number>();
  let waiting = texts.map((_, i) => i);
  let error: Error | undefined;

  const solvePart = async (index: number) => {
    const completion = await openai.chat.completions.create(
      {
        model: 'gpt-4o',
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: buildPrompt(texts[index], details, index + 1, texts.length) },
        ],
        temperature: 0.3,
        max_tokens: onGroq ? 5000 : 16000,
      },
      { startAt: index, careful: true }
    );
    const solutions = parseJSON(completion.choices[0]?.message?.content || '');
    if (!Array.isArray(solutions)) throw new Error('The AI reply was not in the expected format.');
    solved.set(index, solutions);
  };

  while (waiting.length && Date.now() < deadline) {
    const batch = waiting.slice(0, PARTS_AT_ONCE);
    const results = await Promise.allSettled(batch.map(solvePart));
    const retry: number[] = [];
    let pause = 0;
    let stop = false;
    results.forEach((result, i) => {
      if (result.status === 'fulfilled') return;
      error = result.reason;
      const index = batch[i];
      const tries = (attempts.get(index) || 0) + 1;
      attempts.set(index, tries);
      if (error instanceof AIError && error.code === 'busy') {
        pause = Math.max(pause, error.retryAfter || 60);
        retry.push(index);
      } else if (error instanceof AIError && ['daily_limit', 'bad_key', 'not_configured'].includes(error.code)) {
        stop = true;
      } else if (tries < 2) {
        retry.push(index); // Badly formatted reply or a one-off failure.
      }
    });
    waiting = [...retry, ...waiting.slice(batch.length)];
    if (stop || !waiting.length) break;
    if (pause) {
      if (Date.now() + pause * 1000 >= deadline) break;
      await new Promise((resolve) => setTimeout(resolve, pause * 1000));
    }
  }

  return {
    solutions: texts.flatMap((_, i) => solved.get(i) || []),
    parts: texts.length,
    solvedParts: solved.size,
    error: solved.size < texts.length ? error : undefined,
  };
}

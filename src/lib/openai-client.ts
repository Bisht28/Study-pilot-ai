import OpenAI from 'openai';

let client: OpenAI | null = null;

/**
 * Shared OpenAI client, created on first use rather than at import time.
 * Constructing it at module load throws when OPENAI_API_KEY is unset, which
 * breaks `next build` (Next imports every route while collecting page data).
 */
export const openai: OpenAI = new Proxy({} as OpenAI, {
  get(_target, prop) {
    if (!client) {
      client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    }
    const value = (client as any)[prop];
    return typeof value === 'function' ? value.bind(client) : value;
  },
});

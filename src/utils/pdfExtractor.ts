import { AIError, openai } from '@/lib/openai-client';

/** Reads the text of a PDF. Scanned pages, which hold no text, are read by the AI as pictures. */

export interface PDFExtractionResult {
  success: boolean;
  text: string;
  numPages?: number;
  /** Pages the text covers. Lower than numPages when a scanned PDF was only partly read. */
  pagesRead?: number;
  error?: string;
}

const MIN_TEXT = 50;
/** Groq accepts at most 3 pictures in one request. */
const PAGES_PER_REQUEST = 3;
const MAX_SCANNED_PAGES = 12;
const READ_TIMEOUT = 30_000;
/** How long a scanned PDF may take in total, waiting for the AI's per-minute limit in between. */
const SCAN_SECONDS = 100;

const UNREADABLE =
  'Could not read this PDF. Please try a clearer copy, or upload the pages as images (JPEG/PNG).';

async function openPDF(buffer: Buffer) {
  // The worker module has to be loaded first in serverless environments.
  // @ts-ignore -- this project's module resolution cannot see the package's sub-path types
  const { CanvasFactory } = await import('pdf-parse/worker');
  const { PDFParse } = await import('pdf-parse');
  return new PDFParse({ data: new Uint8Array(buffer), CanvasFactory });
}

function withTimeout<T>(work: Promise<T>): Promise<T> {
  return Promise.race([
    work,
    new Promise<T>((_, reject) => setTimeout(() => reject(new Error('PDF reading timed out')), READ_TIMEOUT)),
  ]);
}

/** Some pages of a group were read before the AI limit was reached. */
class PartlyRead extends Error {
  constructor(readonly texts: string[]) {
    super('Only some pages could be read');
  }
}

async function readPictures(pages: Uint8Array[], deadline: number): Promise<string> {
  try {
    return await askForText(pages, deadline, pages.length > 1);
  } catch (error) {
    if (!(error instanceof AIError) || error.code !== 'too_long' || pages.length === 1) throw error;
  }
  // Too much to write at once: one page at a time, keeping what was read if the limit is reached.
  const texts: string[] = [];
  for (const page of pages) {
    try {
      texts.push(await askForText([page], deadline));
    } catch (error) {
      throw texts.length ? new PartlyRead(texts) : error;
    }
  }
  return texts.join('\n\n');
}

async function askForText(pages: Uint8Array[], deadline: number, needsFullOutput = false): Promise<string> {
  const completion = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      {
        role: 'user',
        content: [
          {
            type: 'text',
            text: 'Extract all text from these pages, in order. Return ONLY the text, without comments. Keep question numbers and line breaks.',
          },
          ...pages.map((page) => ({
            type: 'image_url' as const,
            image_url: { url: `data:image/png;base64,${Buffer.from(page).toString('base64')}` },
          })),
        ],
      },
    ],
    max_tokens: 3000,
    temperature: 0,
  }, { needsFullOutput, patience: (deadline - Date.now()) / 1000 });
  const { message, finish_reason } = completion.choices[0];
  const text = message.content?.trim() || '';
  return finish_reason === 'length' ? `${text}\n[The rest of this page could not be read]` : text;
}

export async function extractTextFromPDF(buffer: Buffer): Promise<PDFExtractionResult> {
  let pdf: Awaited<ReturnType<typeof openPDF>> | null = null;
  try {
    pdf = await openPDF(buffer);
    const { text, total } = await withTimeout(pdf.getText({ pageJoiner: '' }));
    if (text.trim().length > MIN_TEXT) {
      return { success: true, text: text.trim(), numPages: total, pagesRead: total };
    }

    const deadline = Date.now() + SCAN_SECONDS * 1000;
    const texts: string[] = [];
    const lastPage = Math.min(total, MAX_SCANNED_PAGES);
    let pagesRead = 0;
    while (pagesRead < lastPage) {
      const partial = Array.from(
        { length: Math.min(PAGES_PER_REQUEST, lastPage - pagesRead) },
        (_, i) => pagesRead + i + 1
      );
      try {
        const { pages } = await withTimeout(
          pdf.getScreenshot({ partial, desiredWidth: 1100, imageDataUrl: false })
        );
        texts.push(await readPictures(pages.map((page) => page.data), deadline));
      } catch (error) {
        // Keep the pages already read when the AI limit is reached part way.
        if (error instanceof PartlyRead) {
          texts.push(...error.texts);
          pagesRead += error.texts.length;
          break;
        }
        if (error instanceof AIError && pagesRead > 0) break;
        throw error;
      }
      pagesRead += partial.length;
    }

    const scanned = texts.join('\n\n').trim();
    if (scanned.length <= MIN_TEXT) {
      return { success: false, text: '', numPages: total, error: UNREADABLE };
    }
    return { success: true, text: scanned, numPages: total, pagesRead };
  } catch (error: any) {
    console.error('PDF reading failed:', error?.name, error?.message);
    if (error instanceof AIError) return { success: false, text: '', error: error.message };
    if (error?.name === 'PasswordException') {
      return { success: false, text: '', error: 'This PDF is password-protected. Please remove the password and try again.' };
    }
    return { success: false, text: '', error: UNREADABLE };
  } finally {
    await pdf?.destroy().catch(() => {});
  }
}

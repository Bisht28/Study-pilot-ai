import { NextRequest, NextResponse } from 'next/server';
import { verifyAuth } from '@/lib/auth-middleware';
import { checkRateLimitEnhanced } from '@/lib/rate-limit-enhanced';
import VercelHybridOCRService from '../../../../../services/ocr/vercelHybridOcr.mjs';
import { aiErrorResponse, isAIConfigured } from '@/lib/openai-client';
import { solvePaper } from '@/lib/paper-solver';
import { extractTextFromPDF } from '@/utils/pdfExtractor';

// Force Node.js runtime for PDF parsing compatibility
export const runtime = 'nodejs';
export const maxDuration = 300; // Long papers are solved in parts, waiting for the AI's per-minute limit

// Configure body size limit for App Router
// Note: Next.js App Router doesn't have a built-in way to set body size limits
// The limit is typically handled by the deployment platform (Vercel, etc.)
// For local development, this might be limited by Node.js default settings

export async function POST(request: NextRequest) {
  const startedAt = Date.now();
  // Log request details immediately for debugging
  const contentLength = request.headers.get('content-length');
  const contentType = request.headers.get('content-type');
  console.log('📥 Incoming request:', {
    method: request.method,
    url: request.url,
    contentLength: contentLength ? `${(parseInt(contentLength) / (1024 * 1024)).toFixed(2)} MB` : 'unknown',
    contentType: contentType,
    hasBody: !!request.body
  });
  
  try {
    // Check rate limit
    const rateLimit = checkRateLimitEnhanced(request, 'exam-generate');
    if (!rateLimit.allowed) {
      return NextResponse.json(
        { 
          error: 'Too many requests. Please wait a moment.',
          retryAfter: rateLimit.retryAfter
        },
        { 
          status: 429,
          headers: {
            'Retry-After': rateLimit.retryAfter?.toString() || '60'
          }
        }
      );
    }

    const authResult = await verifyAuth(request);
    if (authResult.error || !authResult.user) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }

    if (!isAIConfigured()) {
      return NextResponse.json(
        { error: 'The AI is not set up yet. Please try again later.' },
        { status: 503 }
      );
    }

    // Get form data
    // Note: Next.js App Router has a default body size limit (~1MB for local dev, ~4.5MB for Vercel)
    // If the file is larger, FormData parsing will fail before we can check the size
    let formData: FormData;
    try {
      // Try to get the request body size first (if available)
      const contentLength = request.headers.get('content-length');
      if (contentLength) {
        const sizeMB = (parseInt(contentLength) / (1024 * 1024)).toFixed(2);
        console.log(`📦 Request body size: ${sizeMB} MB`);
      }
      
      formData = await request.formData();
    } catch (formDataError: any) {
      console.error('❌ Failed to parse form data:', formDataError);
      console.error('FormData error details:', {
        message: formDataError.message,
        name: formDataError.name,
        code: formDataError.code,
        stack: formDataError.stack?.substring(0, 500)
      });
      
      // Check if it's a size limit error (common error messages)
      const errorMsg = formDataError.message?.toLowerCase() || '';
      const isSizeError = errorMsg.includes('size') || 
                         errorMsg.includes('limit') || 
                         errorMsg.includes('too large') ||
                         errorMsg.includes('payload') ||
                         errorMsg.includes('413') ||
                         formDataError.code === 'LIMIT_FILE_SIZE' ||
                         formDataError.code === 'LIMIT_UNEXPECTED_FILE';
      
      if (isSizeError) {
        const contentLength = request.headers.get('content-length');
        const sizeInfo = contentLength ? ` (Request size: ${(parseInt(contentLength) / (1024 * 1024)).toFixed(2)} MB)` : '';
        
        return NextResponse.json(
          { 
            error: `File upload size limit exceeded${sizeInfo}. Next.js has a default body size limit. For local development, the limit is typically 1MB. For production (Vercel), it's 4.5MB. Please try with a smaller file or use a file upload service.`,
            message: `File upload size limit exceeded${sizeInfo}. Next.js has a default body size limit. For local development, the limit is typically 1MB. For production (Vercel), it's 4.5MB. Please try with a smaller file or use a file upload service.`,
            details: process.env.NODE_ENV === 'development' ? {
              error: formDataError.message,
              code: formDataError.code,
              suggestion: 'For local development, you may need to increase the limit in your Next.js configuration or use a different upload method.'
            } : undefined
          },
          { status: 413 } // 413 Payload Too Large
        );
      }
      
      return NextResponse.json(
        { 
          error: 'Failed to process file upload. Please ensure the file is valid.',
          message: 'Failed to process file upload. Please ensure the file is valid.',
          details: process.env.NODE_ENV === 'development' ? {
            error: formDataError.message,
            code: formDataError.code
          } : undefined
        },
        { status: 400 }
      );
    }
    
    // Support both single file ('paper') and multiple files ('papers')
    const singleFile = formData.get('paper') as File;
    const multipleFiles = formData.getAll('papers') as File[];
    const files = multipleFiles.length > 0 ? multipleFiles : (singleFile ? [singleFile] : []);
    
    // Log file details for debugging
    console.log('📄 Files received:', {
      count: files.length,
      files: files.map(f => ({
        name: f?.name,
        size: f?.size,
        sizeMB: f ? (f.size / (1024 * 1024)).toFixed(2) + ' MB' : 'N/A',
        type: f?.type
      }))
    });
    
    const subject = formData.get('subject') as string || 'General';
    const year = formData.get('year') as string || '';
    const board = formData.get('board') as string || '';

    if (!files || files.length === 0) {
      return NextResponse.json(
        { error: 'No paper file(s) provided' },
        { status: 400 }
      );
    }

    // Validate file types and sizes
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'application/pdf'];
    const maxSize = 100 * 1024 * 1024; // 100MB per file
    const maxTotalSize = 200 * 1024 * 1024; // 200MB total
    
    let totalSize = 0;
    for (const file of files) {
      if (!allowedTypes.includes(file.type)) {
        return NextResponse.json(
          { error: `Invalid file format for "${file.name}". Supported: JPEG, PNG, WebP, PDF` },
          { status: 400 }
        );
      }
      
      if (file.size > maxSize) {
        const fileSizeMB = (file.size / (1024 * 1024)).toFixed(2);
        return NextResponse.json(
          { 
            error: `File "${file.name}" is too large (${fileSizeMB} MB). Maximum size per file: 100MB.`,
            message: `File "${file.name}" is too large (${fileSizeMB} MB). Maximum size per file: 100MB.`
          },
          { status: 400 }
        );
      }
      
      totalSize += file.size;
    }
    
    if (totalSize > maxTotalSize) {
      const totalSizeMB = (totalSize / (1024 * 1024)).toFixed(2);
      return NextResponse.json(
        { 
          error: `Total file size is too large (${totalSizeMB} MB). Maximum total size: 200MB.`,
          message: `Total file size is too large (${totalSizeMB} MB). Maximum total size: 200MB.`
        },
        { status: 400 }
      );
    }
    
    console.log(`✅ ${files.length} file(s) validated, total size: ${(totalSize / (1024 * 1024)).toFixed(2)} MB`);

    console.log('📄 Processing previous year paper(s):', {
      fileCount: files.length,
      fileNames: files.map(f => f.name),
      subject,
      year,
      board
    });

    // Step 1: Extract text from all files using OCR or PDF parsing
    let extractedText = '';
    const extractedTexts: string[] = [];
    const unread: string[] = []; // Files or pages that could not be read, and why
    
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      console.log(`📄 Processing file ${i + 1}/${files.length}: ${file.name}`);
      
      let fileText = '';
      
      if (file.type === 'application/pdf') {
        const pdf = await extractTextFromPDF(Buffer.from(await file.arrayBuffer()));
        if (!pdf.success) {
          unread.push(`${file.name}: ${pdf.error}`);
          continue;
        }
        fileText = pdf.text;
        if (pdf.pagesRead! < pdf.numPages!) {
          unread.push(`${file.name}: only the first ${pdf.pagesRead} of ${pdf.numPages} scanned pages could be read.`);
        }
      } else {
        // Process image with OCR
        const buffer = Buffer.from(await file.arrayBuffer());
        const ocrResult = await VercelHybridOCRService.processImage(buffer);
        
        if (!ocrResult.success || !ocrResult.text) {
          unread.push(`${file.name}: ${ocrResult.aiMessage || 'no readable text was found in this image.'}`);
          continue;
        }
        
        fileText = ocrResult.text;
        console.log(`✅ Image OCR succeeded: ${fileText.length} characters from ${file.name}`);
      }
      
      // Add file separator and text
      if (fileText && fileText.trim().length > 0) {
        extractedTexts.push(`\n\n[=== File ${i + 1}: ${file.name} ===]\n\n${fileText}`);
      }
    }
    
    // Combine all extracted texts
    extractedText = extractedTexts.join('\n\n');
    
    if (extractedText.trim().length < 50) {
      const reason = unread.join('\n') || 'No readable text was found. Please make sure the files are clear and readable.';
      return NextResponse.json({ error: reason, message: reason }, { status: 400 });
    }

    console.log(`📝 Total extracted text length from ${files.length} file(s): ${extractedText.length} characters`);

    // Step 2: Solve it, leaving time to send the reply before the server's own limit
    const deadline = startedAt + (maxDuration - 25) * 1000;
    const result = await solvePaper(extractedText, { subject, year, board }, deadline);
    const solutions = result.solutions;

    if (solutions.length === 0 && result.error) {
      const aiError = aiErrorResponse(result.error);
      if (aiError) return aiError;
      return NextResponse.json(
        { error: 'Failed to parse solutions. The paper may be too complex or unclear.' },
        { status: 500 }
      );
    }

    const partial = result.solvedParts < result.parts || unread.length > 0;
    const notes = [...unread];
    if (result.solvedParts < result.parts) {
      notes.unshift(`Only part of the paper was solved (${result.solvedParts} of ${result.parts} parts), because the free AI limit was reached. Try again in a few minutes, or upload the remaining pages separately.`);
    }

    // Validate and format solutions
    const formattedSolutions = Array.isArray(solutions) ? solutions.map((sol: any, index: number) => ({
      id: `q_${index + 1}`,
      questionNumber: sol.questionNumber || `${index + 1}`,
      question: sol.question || `Question ${index + 1}`,
      type: sol.type || 'short_answer',
      options: sol.options || [],
      correctAnswer: sol.correctAnswer || 'Answer not provided',
      explanation: sol.explanation || 'Explanation not available',
      concepts: sol.concepts || [],
    })) : [];

    if (formattedSolutions.length === 0) {
      return NextResponse.json(
        { error: 'No questions found in the paper. Please ensure the paper is clear and readable.' },
        { status: 400 }
      );
    }
    
    // Warn if we only got a few questions (might indicate incomplete processing)
    if (formattedSolutions.length <= 10) {
      console.warn(`⚠️ Only ${formattedSolutions.length} questions extracted. The paper might have more questions.`);
    }
    
    console.log(`✅ Successfully extracted and solved ${formattedSolutions.length} questions from the paper`);

    return NextResponse.json({
      success: true,
      solutions: formattedSolutions,
      count: formattedSolutions.length,
      subject,
      year,
      board,
      extractedTextLength: extractedText.length,
      partial,
      warning: partial
        ? notes.join('\n')
        : formattedSolutions.length <= 10 
        ? `Only ${formattedSolutions.length} questions were extracted. If the paper has more questions, they may not have been processed.` 
        : undefined,
    });

  } catch (error: any) {
    console.error('❌ Solve paper error:', error);
    console.error('Error stack trace:', error?.stack?.substring(0, 500));
    console.error('Error details:', {
      message: error?.message || 'Unknown error',
      stack: error?.stack?.substring(0, 300),
      name: error?.name,
      type: typeof error
    });
    
    // Always return proper JSON - bulletproof error handling
    const safeErrorMessage =
      error?.message?.length > 0
        ? error.message
        : 'Unknown server error occurred while processing the paper.';
    
    // Provide more helpful error messages based on error type
    let userFriendlyMessage = safeErrorMessage;
    if (safeErrorMessage.includes('ENOENT') || safeErrorMessage.includes('Cannot find module')) {
      userFriendlyMessage = 'PDF processing library is not available. Please contact support.';
    } else if (safeErrorMessage.includes('timeout')) {
      userFriendlyMessage = 'Request timed out. The paper might be too large. Please try with a smaller file.';
    } else if (safeErrorMessage.includes('Failed to load PDF parser') || safeErrorMessage.includes('PDF processing library')) {
      userFriendlyMessage = 'PDF processing library is not available. Please contact support.';
    } else if (safeErrorMessage.includes('size limit') || safeErrorMessage.includes('too large') || safeErrorMessage.includes('413')) {
      userFriendlyMessage = safeErrorMessage; // Keep the original message for size errors
    } else if (safeErrorMessage.includes('OpenAI') || safeErrorMessage.includes('API key')) {
      userFriendlyMessage = safeErrorMessage; // Keep OpenAI errors as-is
    } else if (!safeErrorMessage.includes('Failed to solve paper')) {
      userFriendlyMessage = `Failed to solve paper: ${safeErrorMessage}`;
    }
    
    const fullErrorResponse = {
      success: false,
      error: userFriendlyMessage,
      message: userFriendlyMessage,
      details:
        process.env.NODE_ENV === 'development'
          ? {
              name: error?.name || 'UnknownError',
              stack: error?.stack?.substring(0, 300),
              type: typeof error,
              originalMessage: safeErrorMessage,
            }
          : undefined,
    };
    
    // Always return JSON safely using NextResponse with stringify
    try {
      return new NextResponse(JSON.stringify(fullErrorResponse), {
        status: 500,
        headers: { 
          'Content-Type': 'application/json',
          'Content-Length': JSON.stringify(fullErrorResponse).length.toString()
        },
      });
    } catch (jsonError: any) {
      // Ultimate fallback - if even JSON.stringify fails
      console.error('❌ Failed to create error response JSON:', jsonError);
      const fallbackResponse = {
        success: false,
        error: 'An unexpected error occurred. Please try again.',
        message: 'An unexpected error occurred. Please try again.',
      };
      return new NextResponse(JSON.stringify(fallbackResponse), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      });
    }
  }
}

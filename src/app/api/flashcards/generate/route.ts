import { NextRequest, NextResponse } from 'next/server';
import { PrismaDatabase } from '@/lib/prisma-database';
import { verifyAuth } from '@/lib/auth-middleware';
import { checkRateLimitEnhanced } from '@/lib/rate-limit-enhanced';
import { checkAndAwardAchievements } from '@/lib/achievement-system';
import { openai } from '@/lib/openai-client';

export async function POST(request: NextRequest) {
  try {
    const rateLimit = checkRateLimitEnhanced(request, 'flashcards-generate');
    if (!rateLimit.allowed) {
      return NextResponse.json(
        { error: 'Too many requests. Please slow down.' },
        { status: 429 }
      );
    }

    const authResult = await verifyAuth(request);
    if (authResult.error || !authResult.user) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }

    const body = await request.json();
    let { topic, conversationHistory, sourceType, count, difficulty, category, autoSave } = body;

    if (!topic && !conversationHistory) {
      return NextResponse.json(
        { error: 'Either topic or conversationHistory is required' },
        { status: 400 }
      );
    }

    // Use topic as category if category is not provided
    if (!category && topic) {
      category = topic.trim();
    }

    // Check if OpenAI API key is configured
    const openaiApiKey = process.env.OPENAI_API_KEY;
    if (!openaiApiKey) {
      return NextResponse.json(
        { error: 'OpenAI API key not configured' },
        { status: 503 }
      );
    }

    // Generate flashcards using AI
    let generatedFlashcards;
    try {
      if (conversationHistory && conversationHistory.length > 0) {
        // Generate from conversation history
        generatedFlashcards = await generateFlashcardsFromConversation(
          conversationHistory,
          count || 10,
          difficulty || 'medium'
        );
      } else if (topic) {
        // Generate from topic
        generatedFlashcards = await generateFlashcardsFromTopic(
          topic,
          count || 10,
          difficulty || 'medium'
        );
      } else {
        throw new Error('No valid input provided');
      }

      // Optionally save the flashcards automatically
      if (autoSave && generatedFlashcards && generatedFlashcards.length > 0) {
        try {
          const savedFlashcards = [];
          // Final category determination: use provided category, or topic, or AI Generated
          const finalCategory = category || (topic ? topic.trim() : 'AI Generated');
          
          for (const flashcard of generatedFlashcards) {
            const savedFlashcard = await PrismaDatabase.createFlashcard({
              question: flashcard.question,
              answer: flashcard.answer,
              category: finalCategory,
              difficulty: flashcard.difficulty || difficulty || 'medium',
              userId: authResult.user.id,
              metadata: {
                sourceType: sourceType || 'ai_generation',
                generatedAt: new Date().toISOString(),
                topic: topic || 'conversation'
              }
            });
            savedFlashcards.push(savedFlashcard);
          }

          // Check achievements after creating flashcards
          try {
            const user = await PrismaDatabase.getUserById(authResult.user.id);
            if (user) {
              await checkAndAwardAchievements(authResult.user.id, user.stats || {});
            }
          } catch (error) {
            console.error('Error checking achievements:', error);
          }

          return NextResponse.json({
            success: true,
            flashcards: generatedFlashcards,
            savedFlashcards: savedFlashcards,
            autoSaved: true,
            count: savedFlashcards.length
          });
        } catch (saveError: any) {
          console.error('Error auto-saving flashcards:', saveError);
          // Return generated flashcards even if save fails
          return NextResponse.json({
            success: true,
            flashcards: generatedFlashcards,
            autoSaved: false,
            error: 'Failed to save flashcards: ' + saveError.message,
            count: generatedFlashcards.length
          });
        }
      }

      return NextResponse.json({
        success: true,
        flashcards: generatedFlashcards,
        autoSaved: false,
        count: generatedFlashcards.length
      });

    } catch (genError: any) {
      console.error('Error generating flashcards:', genError);
      return NextResponse.json(
        { error: 'Failed to generate flashcards: ' + genError.message },
        { status: 500 }
      );
    }

  } catch (error: any) {
    console.error('Flashcards generation API error:', error);
    return NextResponse.json(
      { error: 'Internal server error: ' + (error.message || 'Unknown error') },
      { status: 500 }
    );
  }
}

/**
 * Generate flashcards from a conversation history
 */
async function generateFlashcardsFromConversation(
  conversationHistory: any[],
  count: number = 10,
  difficulty: string = 'medium'
): Promise<Array<{ question: string; answer: string; category?: string; difficulty?: string }>> {
  // Extract key information from conversation
  const conversationText = conversationHistory
    .slice(-20) // Last 20 messages
    .map((msg: any) => {
      const role = msg.isUser ? 'Student' : 'Assistant';
      const text = msg.text || msg.content || msg.message || '';
      return `${role}: ${text}`;
    })
    .join('\n\n');

  const prompt = `You are an expert at creating educational flashcards from conversations.

Conversation History:
${conversationText}

Create ${count} high-quality flashcards from this conversation. Each flashcard should:
1. Have a clear, concise question that tests understanding
2. Have a comprehensive answer that explains the concept
3. Cover different aspects and key concepts from the conversation
4. Be appropriate for ${difficulty} difficulty level
5. Test both factual knowledge and conceptual understanding

Return ONLY a JSON array with this structure:
[
  {
    "question": "Clear, concise question",
    "answer": "Comprehensive answer explaining the concept",
    "category": "Subject or topic category (optional)",
    "difficulty": "${difficulty}"
  },
  ...
]

Rules:
- Generate exactly ${count} flashcards
- Questions should be specific and testable
- Answers should be educational and comprehensive
- Vary the types of questions (definition, explanation, application, etc.)
- Return ONLY valid JSON array, no explanations or markdown formatting
- Each flashcard should cover different concepts from the conversation`;

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'system',
          content: 'You are an expert at creating educational flashcards. Return only valid JSON array.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      max_tokens: 4000,
      temperature: 0.7,
    });

    const responseText = completion.choices[0]?.message?.content || '[]';
    
    // Clean the response
    const cleanedResponse = responseText
      .replace(/```json\n?/g, '')
      .replace(/```\n?/g, '')
      .trim();

    const flashcards = JSON.parse(cleanedResponse);
    
    // Validate
    if (!Array.isArray(flashcards) || flashcards.length === 0) {
      throw new Error('Invalid flashcards structure generated');
    }

    // Ensure all flashcards have required fields
    const validatedFlashcards = flashcards
      .filter((fc: any) => fc.question && fc.answer)
      .map((fc: any) => ({
        question: fc.question.trim(),
        answer: fc.answer.trim(),
        category: fc.category || undefined,
        difficulty: fc.difficulty || difficulty
      }));

    if (validatedFlashcards.length === 0) {
      throw new Error('No valid flashcards generated');
    }

    return validatedFlashcards;
  } catch (error: any) {
    console.error('Error generating flashcards from conversation:', error);
    throw new Error('Failed to generate flashcards: ' + error.message);
  }
}

/**
 * Generate flashcards from a topic
 */
async function generateFlashcardsFromTopic(
  topic: string,
  count: number = 10,
  difficulty: string = 'medium'
): Promise<Array<{ question: string; answer: string; category?: string; difficulty?: string }>> {
  const prompt = `Create ${count} high-quality educational flashcards for the topic: "${topic}"

Each flashcard should:
1. Have a clear, concise question that tests understanding
2. Have a comprehensive answer that explains the concept
3. Cover different aspects and key concepts of the topic
4. Be appropriate for ${difficulty} difficulty level
5. Test both factual knowledge and conceptual understanding

Return ONLY a JSON array with this structure:
[
  {
    "question": "Clear, concise question",
    "answer": "Comprehensive answer explaining the concept",
    "category": "Subject or topic category (optional)",
    "difficulty": "${difficulty}"
  },
  ...
]

Rules:
- Generate exactly ${count} flashcards
- Questions should be specific and testable
- Answers should be educational and comprehensive
- Vary the types of questions (definition, explanation, application, analysis, etc.)
- Cover the topic comprehensively
- Return ONLY valid JSON array, no explanations or markdown formatting
- Each flashcard should cover different concepts within the topic`;

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'system',
          content: 'You are an expert educator creating flashcards. Return only valid JSON array.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      max_tokens: 4000,
      temperature: 0.7,
    });

    const responseText = completion.choices[0]?.message?.content || '[]';
    
    // Clean the response
    const cleanedResponse = responseText
      .replace(/```json\n?/g, '')
      .replace(/```\n?/g, '')
      .trim();

    const flashcards = JSON.parse(cleanedResponse);
    
    // Validate
    if (!Array.isArray(flashcards) || flashcards.length === 0) {
      throw new Error('Invalid flashcards structure generated');
    }

    // Ensure all flashcards have required fields
    const validatedFlashcards = flashcards
      .filter((fc: any) => fc.question && fc.answer)
      .map((fc: any) => ({
        question: fc.question.trim(),
        answer: fc.answer.trim(),
        category: fc.category || undefined,
        difficulty: fc.difficulty || difficulty
      }));

    if (validatedFlashcards.length === 0) {
      throw new Error('No valid flashcards generated');
    }

    return validatedFlashcards;
  } catch (error: any) {
    console.error('Error generating flashcards from topic:', error);
    throw new Error('Failed to generate flashcards: ' + error.message);
  }
}


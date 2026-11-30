import { NextRequest, NextResponse } from 'next/server';
import { PrismaDatabase } from '@/lib/prisma-database';
import { checkAndAwardAchievements } from '@/lib/achievement-system';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

function verifyToken(request: NextRequest) {
  const authHeader = request.headers.get('authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  
  const token = authHeader.substring(7);
  try {
    return jwt.verify(token, JWT_SECRET) as any;
  } catch {
    return null;
  }
}

/**
 * POST /api/mobile/exam/submit
 * Submit exam results and generate score
 * 
 * Request Body:
 * {
 *   "examId": "exam_session_id",
 *   "userAnswers": [{"questionId": "q1", "answer": "A"}, ...],
 *   "timeSpent": 1800, // in seconds
 *   "autoGrade": true // whether to auto-grade short answer questions
 * }
 */
export async function POST(request: NextRequest) {
  try {
    // Verify JWT token
    const decoded = verifyToken(request);
    if (!decoded) {
      return NextResponse.json(
        { 
          success: false,
          error: 'Authentication required',
          code: 'AUTH_REQUIRED'
        },
        { status: 401 }
      );
    }

    const { examId, userAnswers, timeSpent, autoGrade = false } = await request.json();

    if (!examId) {
      return NextResponse.json(
        { 
          success: false,
          error: 'Exam ID is required',
          code: 'MISSING_EXAM_ID'
        },
        { status: 400 }
      );
    }

    if (!userAnswers || !Array.isArray(userAnswers)) {
      return NextResponse.json(
        { 
          success: false,
          error: 'User answers array is required',
          code: 'MISSING_ANSWERS'
        },
        { status: 400 }
      );
    }

    // Get exam session
    const examSession = await PrismaDatabase.getExamSession(examId);
    if (!examSession) {
      return NextResponse.json(
        { 
          success: false,
          error: 'Exam session not found',
          code: 'EXAM_NOT_FOUND'
        },
        { status: 404 }
      );
    }

    // Verify ownership
    if (examSession.userId !== decoded.userId) {
      return NextResponse.json(
        { 
          success: false,
          error: 'Unauthorized - exam does not belong to user',
          code: 'UNAUTHORIZED'
        },
        { status: 403 }
      );
    }

    // Parse questions from database
    const questions = typeof examSession.questions === 'string' 
      ? JSON.parse(examSession.questions) 
      : examSession.questions;

    if (!Array.isArray(questions) || questions.length === 0) {
      return NextResponse.json(
        { 
          success: false,
          error: 'Invalid exam questions',
          code: 'INVALID_EXAM'
        },
        { status: 400 }
      );
    }

    // Calculate score
    let totalMarks = 0;
    let earnedMarks = 0;
    const results = [];
    const answerMap = new Map();
    
    // Convert userAnswers array to map for easy lookup
    userAnswers.forEach((ans: any) => {
      if (ans.questionId) {
        answerMap.set(ans.questionId, ans.answer);
      } else if (ans.index !== undefined) {
        // Support index-based answers
        answerMap.set(ans.index, ans.answer);
      }
    });

    // Grade each question
    for (let i = 0; i < questions.length; i++) {
      const question = questions[i];
      const questionId = question.id || `q${i}`;
      const userAnswer = answerMap.get(questionId) ?? answerMap.get(i) ?? null;
      const questionMarks = question.marks || 1;
      totalMarks += questionMarks;

      let isCorrect = false;
      let pointsEarned = 0;
      let explanation = question.explanation || '';

      if (question.type === 'mcq' || question.type === 'multiple_choice') {
        // For MCQ, check exact match with correctAnswer
        const correctAnswer = question.correctAnswer;
        if (userAnswer === correctAnswer || userAnswer === question.options?.[correctAnswer]) {
          isCorrect = true;
          pointsEarned = questionMarks;
          earnedMarks += questionMarks;
        }
      } else if (question.type === 'short_answer' || question.type === 'text') {
        // For short answer questions
        if (autoGrade && question.finalAnswer) {
          // Simple text matching (case-insensitive, trimmed)
          const userAnswerNormalized = String(userAnswer || '').trim().toLowerCase();
          const correctAnswerNormalized = String(question.finalAnswer || '').trim().toLowerCase();
          
          // Check for exact match or partial match
          if (userAnswerNormalized === correctAnswerNormalized) {
            isCorrect = true;
            pointsEarned = questionMarks;
            earnedMarks += questionMarks;
          } else if (userAnswerNormalized.includes(correctAnswerNormalized) || 
                     correctAnswerNormalized.includes(userAnswerNormalized)) {
            // Partial credit for close matches
            isCorrect = true;
            pointsEarned = Math.floor(questionMarks * 0.5);
            earnedMarks += pointsEarned;
          }
        } else {
          // Manual grading required - mark as pending
          isCorrect = false;
          pointsEarned = 0;
        }
      } else if (question.type === 'true_false') {
        // For true/false questions
        const correctAnswer = question.correctAnswer;
        if (String(userAnswer).toLowerCase() === String(correctAnswer).toLowerCase() ||
            userAnswer === correctAnswer) {
          isCorrect = true;
          pointsEarned = questionMarks;
          earnedMarks += questionMarks;
        }
      }

      results.push({
        questionId,
        questionIndex: i,
        question: question.question,
        type: question.type,
        userAnswer: userAnswer,
        correctAnswer: question.correctAnswer ?? question.finalAnswer,
        options: question.options,
        isCorrect,
        pointsEarned,
        totalPoints: questionMarks,
        explanation: explanation
      });
    }

    // Calculate percentage score
    const percentageScore = totalMarks > 0 ? (earnedMarks / totalMarks) * 100 : 0;
    const roundedScore = Math.round(percentageScore * 100) / 100;

    // Convert userAnswers to the format expected by database
    const userAnswersArray = questions.map((q: any, index: number) => {
      const questionId = q.id || `q${index}`;
      const answer = answerMap.get(questionId) ?? answerMap.get(index) ?? null;
      return {
        questionId: questionId,
        questionIndex: index,
        answer: answer
      };
    });

    // Update exam session
    const existingMetadata = examSession.metadata 
      ? (typeof examSession.metadata === 'string' 
          ? JSON.parse(examSession.metadata) 
          : examSession.metadata)
      : {};
    
    const updatedMetadata = {
      ...existingMetadata,
      timeSpent: timeSpent || existingMetadata.timeSpent,
      completedAt: new Date().toISOString(),
      platform: 'mobile',
      autoGraded: autoGrade
    };

    const updatedSession = await PrismaDatabase.updateExamSession(examId, {
      userAnswers: JSON.stringify(userAnswersArray),
      score: roundedScore,
      timeSpent: timeSpent || undefined,
      status: 'completed',
      metadata: JSON.stringify(updatedMetadata),
      completedAt: new Date()
    });

    // Check achievements after completing exam
    try {
      const user = await PrismaDatabase.getUserById(decoded.userId);
      if (user) {
        await checkAndAwardAchievements(decoded.userId, user.stats || {});
      }
    } catch (error) {
      console.error('Error checking achievements:', error);
      // Don't fail the request if achievement check fails
    }

    // Parse session for response
    const parsedSession = {
      ...updatedSession,
      questions: typeof updatedSession.questions === 'string' ? JSON.parse(updatedSession.questions) : updatedSession.questions,
      userAnswers: typeof updatedSession.userAnswers === 'string' ? JSON.parse(updatedSession.userAnswers) : updatedSession.userAnswers,
      metadata: typeof updatedSession.metadata === 'string' ? JSON.parse(updatedSession.metadata) : updatedSession.metadata,
    };

    return NextResponse.json({
      success: true,
      exam: {
        id: parsedSession.id,
        title: parsedSession.title,
        score: roundedScore,
        totalMarks: earnedMarks,
        maxMarks: totalMarks,
        percentage: roundedScore,
        timeSpent: timeSpent,
        status: 'completed',
        completedAt: parsedSession.completedAt,
        totalQuestions: questions.length,
        answeredQuestions: userAnswers.length
      },
      results: results,
      summary: {
        totalQuestions: questions.length,
        answeredQuestions: userAnswers.length,
        correctAnswers: results.filter(r => r.isCorrect).length,
        incorrectAnswers: results.filter(r => !r.isCorrect).length,
        totalMarks: totalMarks,
        earnedMarks: earnedMarks,
        percentage: roundedScore,
        grade: getGrade(roundedScore)
      },
      timestamp: new Date().toISOString()
    });

  } catch (error: any) {
    console.error('Mobile exam submit error:', error);
    return NextResponse.json(
      { 
        success: false,
        error: 'Failed to submit exam',
        code: 'SUBMIT_ERROR',
        details: process.env.NODE_ENV === 'development' ? error.message : undefined
      },
      { status: 500 }
    );
  }
}

/**
 * Get grade based on percentage score
 */
function getGrade(percentage: number): string {
  if (percentage >= 90) return 'A+';
  if (percentage >= 80) return 'A';
  if (percentage >= 70) return 'B+';
  if (percentage >= 60) return 'B';
  if (percentage >= 50) return 'C+';
  if (percentage >= 40) return 'C';
  if (percentage >= 30) return 'D';
  return 'F';
}


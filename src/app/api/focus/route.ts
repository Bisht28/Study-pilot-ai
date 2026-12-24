import { NextRequest, NextResponse } from 'next/server';
import { requireUser } from '@/lib/auth-middleware';
import { PrismaDatabase } from '@/lib/prisma-database';
import { prisma } from '@/lib/prisma-database';
import { checkAndAwardAchievements } from '@/lib/achievement-system';

export async function GET(request: NextRequest) {
  try {
    const { user: authUser, response: denied } = await requireUser(request);
    if (!authUser) return denied;
    const userId = authUser.id;


    const sessions = await PrismaDatabase.getFocusSessions(userId);
    
    const totalFocusTime = sessions.reduce((sum, s) => sum + s.duration, 0);
    
    return NextResponse.json({
      success: true,
      sessions,
      count: sessions.length,
      totalFocusTime
    });

  } catch (error) {
    console.error('Error fetching focus sessions:', error);
    return NextResponse.json(
      { error: 'Failed to fetch focus sessions' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { user: authUser, response: denied } = await requireUser(request);
    if (!authUser) return denied;
    const userId = authUser.id;
    const { duration, mode, metadata } = await request.json();

    if (!duration || !mode) {
      return NextResponse.json(
        { error: 'duration and mode are required' },
        { status: 400 }
      );
    }

    const session = await PrismaDatabase.createFocusSession({
      duration,
      mode,
      userId,
      metadata: metadata || {}
    });

    return NextResponse.json({
      success: true,
      session
    });

  } catch (error) {
    console.error('Error creating focus session:', error);
    return NextResponse.json(
      { error: 'Failed to create focus session' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const { user: authUser, response: denied } = await requireUser(request);
    if (!authUser) return denied;
    const { id, status } = await request.json();

    if (!id) {
      return NextResponse.json(
        { error: 'Session id is required' },
        { status: 400 }
      );
    }

    if (!(await prisma.focusSession.count({ where: { id, userId: authUser.id } }))) {
      return NextResponse.json({ error: 'Session not found' }, { status: 404 });
    }

    const session = await PrismaDatabase.updateFocusSession(id, {
      status,
      completedAt: status === 'completed' ? new Date() : undefined
    });

    // Check achievements after completing focus session
    if (status === 'completed') {
      try {
        // Get user ID from session
        const focusSession = await prisma.focusSession.findUnique({ where: { id } });
        if (focusSession) {
          const user = await PrismaDatabase.getUserById(focusSession.userId);
          if (user) {
            await checkAndAwardAchievements(focusSession.userId, user.stats || {});
          }
        }
      } catch (error) {
        console.error('Error checking achievements:', error);
        // Don't fail the request if achievement check fails
      }
    }

    return NextResponse.json({
      success: true,
      session
    });

  } catch (error) {
    console.error('Error updating focus session:', error);
    return NextResponse.json(
      { error: 'Failed to update focus session' },
      { status: 500 }
    );
  }
}

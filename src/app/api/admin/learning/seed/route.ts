import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma-database';
import { verifyAdmin } from '@/lib/admin-utils';
import { syncLearningContent } from '@/lib/learning-sync';

// POST - Sync the learning database with the built-in NCERT content
// (CBSE only; Class 10 all subjects, Classes 11–12 Physics/Chemistry/Mathematics).
// Removes other boards, other classes and subjects that are no longer offered.
export async function POST(request: NextRequest) {
  try {
    const adminResult = await verifyAdmin(request);
    if (!adminResult.isAdmin) {
      return NextResponse.json(
        { error: adminResult.error || 'Admin access required' },
        { status: 403 }
      );
    }

    const stats = await syncLearningContent(prisma);

    return NextResponse.json({
      success: true,
      message: 'Learning content synced with NCERT data',
      stats,
    });
  } catch (error: any) {
    console.error('Error seeding database:', error);
    return NextResponse.json(
      { error: 'Failed to seed database', details: error.message },
      { status: 500 }
    );
  }
}

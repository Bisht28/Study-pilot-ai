import { NextRequest, NextResponse } from 'next/server';
import { requireUser } from '@/lib/auth-middleware';
import { prisma } from '@/lib/prisma-database';

// GET - Get all badges or user's badges
export async function GET(request: NextRequest) {
  try {
    const { user: authUser, response: denied } = await requireUser(request);
    if (!authUser) return denied;
    const userId = authUser.id;

    const badges = await prisma.badge.findMany({
      orderBy: { rarity: 'desc' }
    });


    // Get user's earned badges
    const userBadges = await prisma.userBadge.findMany({
      where: { userId },
      include: { badge: true }
    });

    const badgesWithStatus = badges.map(badge => {
      const userBadge = userBadges.find(ub => ub.badgeId === badge.id);
      return {
        ...badge,
        earned: !!userBadge,
        earnedAt: userBadge?.earnedAt || null
      };
    });

    return NextResponse.json({
      success: true,
      badges: badgesWithStatus,
      totalBadges: badges.length,
      earnedBadges: userBadges.length
    });

  } catch (error) {
    console.error('Error fetching badges:', error);
    return NextResponse.json(
      { error: 'Failed to fetch badges' },
      { status: 500 }
    );
  }
}

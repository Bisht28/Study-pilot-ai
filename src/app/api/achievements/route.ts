import { NextRequest, NextResponse } from 'next/server';
import { requireUser } from '@/lib/auth-middleware';
import { prisma } from '@/lib/prisma-database';
import { initializeAchievementsAndBadges } from '@/lib/achievement-system';

// GET - Get user's achievements
export async function GET(request: NextRequest) {
  try {
    const { user: authUser, response: denied } = await requireUser(request);
    if (!authUser) return denied;
    const userId = authUser.id;


    // Initialize achievements if they don't exist
    const achievementCount = await prisma.achievement.count();
    if (achievementCount === 0) {
      console.log('No achievements found, initializing...');
      await initializeAchievementsAndBadges();
    }

    // Get all achievements
    const allAchievements = await prisma.achievement.findMany({
      orderBy: { category: 'asc' }
    });

    // Get user's achievements
    const userAchievements = await prisma.userAchievement.findMany({
      where: { userId },
      include: { achievement: true }
    });

    // Get user's badges
    const userBadges = await prisma.userBadge.findMany({
      where: { userId },
      include: { badge: true }
    });

    // Calculate progress for each achievement
    const achievementsWithProgress = allAchievements.map(achievement => {
      const userAchievement = userAchievements.find(ua => ua.achievementId === achievement.id);
      return {
        ...achievement,
        isUnlocked: userAchievement?.isUnlocked || false,
        progress: userAchievement?.progress || 0,
        unlockedAt: userAchievement?.isUnlocked ? userAchievement.unlockedAt : null
      };
    });

    // Get all badges
    const allBadges = await prisma.badge.findMany({
      orderBy: { rarity: 'desc' }
    });

    const badgesWithStatus = allBadges.map(badge => {
      const userBadge = userBadges.find(ub => ub.badgeId === badge.id);
      return {
        ...badge,
        earned: !!userBadge,
        earnedAt: userBadge?.earnedAt || null
      };
    });

    return NextResponse.json({
      success: true,
      achievements: achievementsWithProgress,
      badges: badgesWithStatus,
      stats: {
        totalAchievements: allAchievements.length,
        unlockedAchievements: achievementsWithProgress.filter(a => a.isUnlocked).length,
        totalBadges: allBadges.length,
        earnedBadges: userBadges.length
      }
    });

  } catch (error) {
    console.error('Error fetching achievements:', error);
    return NextResponse.json(
      { error: 'Failed to fetch achievements' },
      { status: 500 }
    );
  }
}

import { NextRequest, NextResponse } from 'next/server';
import { prisma, PrismaDatabase } from '@/lib/prisma-database';
import { requireUser } from '@/lib/auth-middleware';
import { isAdmin } from '@/lib/admin-utils';
import { toPublicUser } from '@/lib/public-user';

/** What people may change about their own account here. */
const EDITABLE = ['firstName', 'lastName', 'email', 'phone', 'bio', 'location', 'website', 'avatar', 'preferences'] as const;

export async function PUT(request: NextRequest) {
  try {
    const { user, response } = await requireUser(request);
    if (!user) return response;

    const body = await request.json();
    const updates: Record<string, any> = {};
    for (const field of EDITABLE) {
      if (body[field] !== undefined) updates[field] = body[field];
    }

    if (updates.email === user.email) delete updates.email;
    if (updates.email !== undefined) {
      const email = String(updates.email).trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return NextResponse.json({ error: 'Please enter a valid email address' }, { status: 400 });
      }
      const taken = await prisma.user.findFirst({
        where: { email: { equals: email, mode: 'insensitive' }, NOT: { id: user.id } },
        select: { id: true },
      });
      if (taken || isAdmin({ email })) {
        return NextResponse.json({ error: 'This email address cannot be used' }, { status: 400 });
      }
      updates.email = email;
    }

    const updatedUser = await PrismaDatabase.updateUser(user.id, updates);
    if (!updatedUser) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }
    return NextResponse.json(toPublicUser(updatedUser));
  } catch (error) {
    console.error('Error updating user:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

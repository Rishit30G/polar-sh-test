'use server';

import { db } from '@/lib/prisma';
import { auth } from '@clerk/nextjs/server';

/**
 * A server action to get coffee data.
 */
export async function getCoffee() {
  const { userId } = await auth();

  if (!userId) {
    throw new Error('User not authenticated');
  }

  try {
    const coffeeData = await db.coffee.findMany({
      orderBy: {
        createdAt: 'desc'
      }
    });

    return coffeeData;
  } catch (error) {
    console.error('Error fetching coffee data:', error);
    throw new Error('Failed to fetch coffee data');
  }
}

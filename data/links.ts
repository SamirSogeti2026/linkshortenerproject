import { db } from '@/db';
import { links } from '@/db/schema';
import { eq } from 'drizzle-orm';

export async function getUserLinks(clerkUserId: string) {
  try {
    const userLinks = await db
      .select()
      .from(links)
      .where(eq(links.clerkUserId, clerkUserId))
      .orderBy(links.createdAt);

    return userLinks;
  } catch (error) {
    console.error('Error fetching user links:', error);
    throw error;
  }
}

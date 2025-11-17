import { db } from '../../../server/db.js';
import { watchlistItems } from '../../../shared/schema.ts';
import { eq } from 'drizzle-orm';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    try {
      const authUser = req.query.userId;
      
      if (!authUser) {
        return res.status(401).json({ error: 'Not authenticated' });
      }

      const items = await db
        .select()
        .from(watchlistItems)
        .where(eq(watchlistItems.userId, parseInt(authUser)));

      res.status(200).json(items);
    } catch (error) {
      console.error('Error fetching watchlist:', error);
      res.status(500).json({ error: 'Failed to fetch watchlist' });
    }
  } else if (req.method === 'POST') {
    try {
      const { userId, movieId, title, posterPath, releaseDate, rating, watched, notes } = req.body;

      if (!userId || !movieId || !title) {
        return res.status(400).json({ error: 'Missing required fields' });
      }

      const [newItem] = await db
        .insert(watchlistItems)
        .values({
          userId: parseInt(userId),
          movieId: parseInt(movieId),
          title,
          posterPath: posterPath || null,
          releaseDate: releaseDate || null,
          rating: rating || null,
          watched: watched || false,
          notes: notes || null,
        })
        .returning();

      res.status(201).json(newItem);
    } catch (error) {
      console.error('Error adding to watchlist:', error);
      res.status(500).json({ error: 'Failed to add to watchlist' });
    }
  } else {
    res.status(405).json({ error: 'Method not allowed' });
  }
}

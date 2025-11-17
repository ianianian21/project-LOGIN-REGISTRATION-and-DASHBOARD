import { db } from '../../../server/db.js';
import { watchlistItems } from '../../../shared/schema.ts';
import { eq, and } from 'drizzle-orm';
import { verifyAuth } from '../../../server/auth.js';

export default async function handler(req, res) {
  const auth = verifyAuth(req);

  if (!auth) {
    return res.status(401).json({ error: 'Not authenticated' });
  }

  if (!db) {
    return res.status(503).json({ error: 'Database not available' });
  }

  if (req.method === 'GET') {
    try {
      const items = await db
        .select()
        .from(watchlistItems)
        .where(eq(watchlistItems.userId, auth.userId));

      res.status(200).json(items);
    } catch (error) {
      console.error('Error fetching watchlist:', error);
      res.status(500).json({ error: 'Failed to fetch watchlist' });
    }
  } else if (req.method === 'POST') {
    try {
      const { movieId, title, posterPath, releaseDate, rating, watched, notes } = req.body;

      if (!movieId || !title) {
        return res.status(400).json({ error: 'Missing required fields' });
      }

      const [newItem] = await db
        .insert(watchlistItems)
        .values({
          userId: auth.userId,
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
  } else if (req.method === 'DELETE') {
    try {
      const { id } = req.query;

      if (!id || typeof id !== 'string') {
        return res.status(400).json({ error: 'Missing or invalid item ID' });
      }

      const itemId = parseInt(id, 10);
      if (isNaN(itemId)) {
        return res.status(400).json({ error: 'Item ID must be a valid number' });
      }

      const deleted = await db
        .delete(watchlistItems)
        .where(and(
          eq(watchlistItems.id, itemId),
          eq(watchlistItems.userId, auth.userId)
        ))
        .returning();

      if (deleted.length === 0) {
        return res.status(404).json({ error: 'Item not found or unauthorized' });
      }

      res.status(200).json({ message: 'Item removed successfully' });
    } catch (error) {
      console.error('Error removing from watchlist:', error);
      res.status(500).json({ error: 'Failed to remove from watchlist' });
    }
  } else {
    res.status(405).json({ error: 'Method not allowed' });
  }
}

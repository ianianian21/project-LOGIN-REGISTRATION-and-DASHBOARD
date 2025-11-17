import { sql } from 'drizzle-orm';
import { db } from '../../../server/db.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        password TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT NOW() NOT NULL
      )
    `);

    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS watchlist_items (
        id SERIAL PRIMARY KEY,
        user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        movie_id INTEGER NOT NULL,
        title TEXT NOT NULL,
        poster_path TEXT,
        release_date TEXT,
        rating INTEGER,
        watched BOOLEAN DEFAULT FALSE NOT NULL,
        notes TEXT,
        added_at TIMESTAMP DEFAULT NOW() NOT NULL
      )
    `);

    res.status(200).json({ message: 'Database tables created successfully' });
  } catch (error) {
    console.error('Error creating database tables:', error);
    res.status(500).json({ error: 'Failed to create database tables', details: error.message });
  }
}

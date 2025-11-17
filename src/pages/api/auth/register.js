import { db } from '../../../../server/db.js';
import { users } from '../../../../shared/schema.ts';
import { eq } from 'drizzle-orm';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const existingUser = await db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    if (existingUser.length > 0) {
      return res.status(409).json({ error: 'A user with that email already exists' });
    }

    const [newUser] = await db
      .insert(users)
      .values({ name, email, password })
      .returning();

    res.status(201).json({ 
      id: newUser.id, 
      name: newUser.name, 
      email: newUser.email 
    });
  } catch (error) {
    console.error('Error registering user:', error);
    res.status(500).json({ error: 'Failed to register user' });
  }
}

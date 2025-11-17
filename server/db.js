import { Pool, neonConfig } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-serverless';
import ws from "ws";
import * as schema from "../shared/schema.ts";

neonConfig.webSocketConstructor = ws;

const DATABASE_URL = process.env.DATABASE_URL || process.env.PGDATABASE_URL;

let pool = null;
let db = null;

if (!DATABASE_URL) {
  console.warn("⚠️  DATABASE_URL not set - database features will be limited");
} else {
  pool = new Pool({ connectionString: DATABASE_URL });
  db = drizzle({ client: pool, schema });
}

export { pool, db };

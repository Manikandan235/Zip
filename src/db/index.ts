import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import * as schema from "./schema";

const database_url = process.env.DATABASE_URL;

if (!database_url && process.env.NODE_ENV === 'production') {
  console.warn("WARNING: DATABASE_URL is not set. Database operations will fail.");
}

const sql = neon(database_url || '');
export const db = drizzle(sql, { schema });

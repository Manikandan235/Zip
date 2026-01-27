import { neon } from '@neondatabase/serverless';
import { config } from 'dotenv';

config();

async function check() {
    const sql = neon(process.env.DATABASE_URL!);
    try {
        const result = await sql`SELECT table_name FROM information_schema.tables WHERE table_schema = 'public'`;
        console.log("Tables:", result);
    } catch (err) {
        console.error("Error:", err);
    }
}

check();

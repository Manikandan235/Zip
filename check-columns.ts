import { neon } from '@neondatabase/serverless';
import { config } from 'dotenv';

config();

async function check() {
    const sql = neon(process.env.DATABASE_URL!);
    try {
        const result = await sql`SELECT column_name, data_type FROM information_schema.columns WHERE table_name = 'products'`;
        console.log("Columns:", result);
    } catch (err) {
        console.error("Error:", err);
    }
}

check();

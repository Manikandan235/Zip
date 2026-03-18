import { db } from "./src/db";
import { categories } from "./src/db/schema";

async function check() {
    const res = await db.select().from(categories);
    console.log("TOTAL CATEGORIES:", res.length);
    console.log("SLUGS:", res.map(c => c.slug));
    process.exit(0);
}

check();

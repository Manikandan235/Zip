import { db } from "./src/db";
import { products } from "./src/db/schema";

async function test() {
    try {
        const result = await db.select().from(products).limit(1);
        console.log("Success:", result);
    } catch (err) {
        console.error("Error:", err);
    }
}

test();

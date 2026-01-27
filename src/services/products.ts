import { db } from "@/db";
import { products, NewProduct } from "@/db/schema";
import { eq, desc } from "drizzle-orm";

export async function getProducts() {
    try {
        return await db.select().from(products).orderBy(desc(products.createdAt));
    } catch (error) {
        console.error("Error fetching products:", error);
        return [];
    }
}

export async function getProductById(id: string) {
    const result = await db.select().from(products).where(eq(products.id, id));
    return result[0] || null;
}

export async function getFeaturedProducts(limit = 4) {
    try {
        // In a real app, we'd filter by 'featured' flag, but for now we just take the latest ones
        return await db.select().from(products).where(eq(products.featured, true)).limit(limit);
    } catch (error) {
        console.error("Error fetching featured products:", error);
        return [];
    }
}

export async function createProduct(data: NewProduct) {
    return await db.insert(products).values(data).returning();
}

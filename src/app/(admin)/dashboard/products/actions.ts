'use server'

import { z } from "zod";
import { safeAction } from "@/middlewares";
import { createProduct, getProductById } from "@/services/products";
import { products } from "@/db/schema";
import { db } from "@/db";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

const ProductSchema = z.object({
    id: z.string().uuid().optional(),
    name: z.string().min(1, "Name is required"),
    description: z.string().optional(),
    price: z.string().min(1, "Price is required"),
    image: z.string().optional(),
    categoryId: z.string().uuid().optional().nullable(),
    featured: z.boolean().default(false),
    stock: z.number().int().default(0),
});

export const upsertProductAction = safeAction(ProductSchema, async (data) => {
    const { id, ...rest } = data;

    if (id) {
        // Update
        const result = await db.update(products).set(rest).where(eq(products.id, id)).returning();
        revalidatePath('/dashboard/products');
        revalidatePath(`/product/${id}`);
        return result[0];
    } else {
        // Create
        const result = await createProduct(rest);
        revalidatePath('/dashboard/products');
        return result;
    }
});

export const deleteProductAction = async (id: string) => {
    await db.delete(products).where(eq(products.id, id));
    revalidatePath('/dashboard/products');
    return { success: true };
};

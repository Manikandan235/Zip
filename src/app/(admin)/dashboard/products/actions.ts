'use server'

import fs from 'fs';
import path from 'path';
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

export const uploadImageAction = async (formData: FormData) => {
    const file = formData.get('file');
    if (!file || typeof file === 'string') return { error: "No file found" };

    try {
        const arrayBuffer = await file.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);

        const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
        if (!fs.existsSync(uploadsDir)) {
            fs.mkdirSync(uploadsDir, { recursive: true });
        }

        const ext = path.extname(file.name) || '.jpg';
        const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1e9) + ext;
        const filePath = path.join(uploadsDir, uniqueName);

        fs.writeFileSync(filePath, buffer);

        return { path: `/uploads/${uniqueName}` };
    } catch (e) {
        return { error: "Failed to upload file" };
    }
};

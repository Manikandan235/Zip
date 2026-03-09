'use server'

import { z } from "zod";
import { safeAction } from "@/middlewares";
import { createCategory } from "@/services/categories";
import { categories } from "@/db/schema";
import { db } from "@/db";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

const CategorySchema = z.object({
    id: z.string().uuid().optional(),
    name: z.string().min(1, "Name is required"),
    slug: z.string().min(1, "Slug is required"),
    description: z.string().optional(),
});

export const upsertCategoryAction = safeAction(CategorySchema, async (data) => {
    const { id, ...rest } = data;

    if (id) {
        // Update
        const result = await db.update(categories).set(rest).where(eq(categories.id, id)).returning();
        revalidatePath('/dashboard/categories');
        revalidatePath(`/category/${rest.slug}`);
        return result[0];
    } else {
        // Create
        const result = await createCategory(rest);
        revalidatePath('/dashboard/categories');
        return result;
    }
});

export const deleteCategoryAction = async (id: string) => {
    await db.delete(categories).where(eq(categories.id, id));
    revalidatePath('/dashboard/categories');
    return { success: true };
};

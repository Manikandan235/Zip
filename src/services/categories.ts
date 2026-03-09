'use server'

import { db } from "@/db";
import { categories, type NewCategory } from "@/db/schema";
import { safeActionNoInput } from "@/middlewares";
import { unstable_cache } from 'next/cache';
import { eq } from "drizzle-orm";

export const getCategories = async () =>
    await safeActionNoInput(async () => {
        return await unstable_cache(
            async () => await db.select().from(categories),
            ['all-categories'],
            { revalidate: 3600, tags: ['categories'] }
        )();
    });

export const createCategory = async (data: NewCategory) =>
    await safeActionNoInput(async () => {
        const result = await db.insert(categories).values(data).returning();
        return result[0];
    });

export const getCategoryBySlug = async (slug: string) =>
    await safeActionNoInput(async () => {
        return await unstable_cache(
            async () => {
                const result = await db.select().from(categories).where(eq(categories.slug, slug));
                return result[0] || null;
            },
            [`category-${slug}`],
            { revalidate: 3600, tags: ['categories', `category-${slug}`] }
        )();
    });
export const getCategoryById = async (id: string) =>
    await safeActionNoInput(async () => {
        return await unstable_cache(
            async () => {
                const result = await db.select().from(categories).where(eq(categories.id, id));
                return result[0] || null;
            },
            [`category-id-${id}`],
            { revalidate: 3600, tags: ['categories', `category-id-${id}`] }
        )();
    });

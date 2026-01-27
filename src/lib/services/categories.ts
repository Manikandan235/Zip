'use server'

import { db } from "@/lib/db";
import { categories } from "@/lib/db/schema";
import { safeActionNoInput } from "@/lib/middlewares";
import { unstable_cache } from 'next/cache';

export const getCategories = async () =>
    await safeActionNoInput(async () => {
        return await unstable_cache(
            async () => await db.select().from(categories),
            ['all-categories'],
            { revalidate: 3600, tags: ['categories'] }
        )();
    });

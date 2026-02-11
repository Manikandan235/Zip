'use server'

import { db } from "@/db";
import { categories } from "@/db/schema";
import { safeActionNoInput } from "@/middlewares";
import { unstable_cache } from 'next/cache';
import { eq } from "drizzle-orm";

export const getCategories = async () =>
    await safeActionNoInput(async () => {
        // Force bypass cache for now to ensure user sees the update
        return await db.select().from(categories);
    });

export const seedCategories = async () =>
    await safeActionNoInput(async () => {
        // 1. Clear ALL existing categories
        await db.delete(categories);

        const categoriesList = [
            { name: "Essential Oil", slug: "essential-oil", description: "Pure and natural essential oils from the Nilgiris." },
            { name: "Aromatherapy Oil", slug: "aromatherapy-oil", description: "Blended essential oils for aromatherapy and wellness." },
            { name: "Nilgiri Spices", slug: "nilgiri-spices", description: "Fresh and aromatic spices sourced directly from Nilgiri hills." },
            { name: "Nilgiri Tea Coffee", slug: "nilgiri-tea-coffee", description: "Premium tea and coffee grown in the high altitudes of Nilgiris." },
            { name: "Cosmetics Fragrance", slug: "cosmetics-fragrance", description: "Luxury fragrances and perfumes." },
            { name: "Herbal Spices", slug: "herbal-spices", description: "Herbal and medicinal spices for healthy living." },
            { name: "Homemade Chocolates", slug: "homemade-chocolates", description: "Delicious, rich, and creamy homemade chocolates from Ooty." },
            { name: "Cosmetics Incense sticks", slug: "cosmetics-incense-sticks", description: "Fragrant incense sticks for a peaceful environment." },
            { name: "Eucalyptus Oil", slug: "eucalyptus-oil", description: "Genuine and powerful Nilgiri Eucalyptus oil." }
        ];

        // 2. Insert fresh data
        for (const cat of categoriesList) {
            await db.insert(categories).values(cat);
        }

        return { message: "Categories seeded successfully" };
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

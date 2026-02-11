'use server'

import { db } from "@/db";
import { products, NewProduct, categories } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { safeActionNoInput } from "@/middlewares";
import { unstable_cache } from 'next/cache';

export const getProducts = async () =>
    await safeActionNoInput(async () => {
        return await unstable_cache(
            async () => await db.select().from(products).orderBy(desc(products.createdAt)),
            ['all-products'],
            { revalidate: 3600, tags: ['products'] }
        )();
    });

export const getProductById = async (id: string) =>
    await safeActionNoInput(async () => {
        return await unstable_cache(
            async () => {
                const result = await db.select().from(products).where(eq(products.id, id));
                return result[0] || null;
            },
            [`product-${id}`],
            { revalidate: 3600, tags: ['products', `product-${id}`] }
        )();
    });

export const getFeaturedProducts = async (limit = 4) =>
    await safeActionNoInput(async () => {
        return await unstable_cache(
            async () => await db.select().from(products).where(eq(products.featured, true)).limit(limit),
            [`featured-products-${limit}`],
            { revalidate: 3600, tags: ['products', 'featured'] }
        )();
    });

// Action aliases for UI consistency
export const getAllProductsAction = getProducts;
export const getProductByIdAction = getProductById;

export const createProduct = async (data: NewProduct) =>
    await safeActionNoInput(async () => {
        const result = await db.insert(products).values(data).returning();
        // In reality, we would call revalidateTag('products') here
        return result;
    });

export const getProductsByCategorySlug = async (slug: string) =>
    await safeActionNoInput(async () => {
        return await unstable_cache(
            async () => {
                const result = await db
                    .select({
                        id: products.id,
                        name: products.name,
                        description: products.description,
                        price: products.price,
                        image: products.image,
                        categoryId: products.categoryId,
                        stock: products.stock,
                        featured: products.featured,
                        createdAt: products.createdAt,
                    })
                    .from(products)
                    .innerJoin(categories, eq(products.categoryId, categories.id))
                    .where(eq(categories.slug, slug))
                    .orderBy(desc(products.createdAt));
                return result;
            },
            [`products-category-${slug}`],
            { revalidate: 3600, tags: ['products', 'categories', `products-category-${slug}`] }
        )();
    });


'use server'

import { db } from "@/db";
import { products, NewProduct, categories } from "@/db/schema";
import { eq, desc, asc, ilike, and, sql } from "drizzle-orm";
import { safeActionNoInput } from "@/middlewares";
import { unstable_cache } from 'next/cache';

export const getProducts = async (options?: { sort?: string; query?: string }) =>
    await safeActionNoInput(async () => {
        const { sort = 'newest', query = '' } = options || {};
        
        // Define base query
        let q = db.select().from(products);
        
        // Apply search if query exists
        if (query) {
            q = q.where(ilike(products.name, `%${query}%`)) as any;
        }

        // Apply sorting
        if (sort === 'price-asc') {
            q = q.orderBy(asc(products.price)) as any;
        } else if (sort === 'price-desc') {
            q = q.orderBy(desc(products.price)) as any;
        } else {
            q = q.orderBy(desc(products.createdAt)) as any;
        }

        return await q;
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

export const createProduct = async (data: NewProduct) =>
    await safeActionNoInput(async () => {
        const result = await db.insert(products).values(data).returning();
        return result[0];
    });

export const getProductsByCategorySlug = async (slug: string, options?: { sort?: string; query?: string }) =>
    await safeActionNoInput(async () => {
        const { sort = 'newest', query = '' } = options || {};

        let q = db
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
            .where(
                query 
                ? and(eq(categories.slug, slug), ilike(products.name, `%${query}%`))
                : eq(categories.slug, slug)
            );

        if (sort === 'price-asc') {
            q = q.orderBy(asc(products.price)) as any;
        } else if (sort === 'price-desc') {
            q = q.orderBy(desc(products.price)) as any;
        } else {
            q = q.orderBy(desc(products.createdAt)) as any;
        }

        return await q;
    });

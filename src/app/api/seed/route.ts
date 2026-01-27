import { db } from "@/lib/db";
import { products, categories } from "@/lib/db/schema";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        // 1. Check if categories already exist
        const existingCategories = await db.select().from(categories);
        let catIds: string[] = [];

        if (existingCategories.length === 0) {
            const createdCategories = await db.insert(categories).values([
                { name: "Timepieces", slug: "timepieces", description: "Minimalist and luxury watches" },
                { name: "Audio", slug: "audio", description: "Premium sound equipment" },
                { name: "Essentials", slug: "essentials", description: "Daily luxury items" },
            ]).returning();
            catIds = createdCategories.map(c => c.id);
        } else {
            catIds = existingCategories.map(c => c.id);
        }

        // 2. Check if products already exist
        const existingProducts = await db.select().from(products);
        if (existingProducts.length === 0) {
            await db.insert(products).values([
                {
                    name: "Heritage Chronograph",
                    description: "A timeless masterpiece with sapphire crystal.",
                    price: "599.00",
                    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80",
                    categoryId: catIds[0],
                    featured: true,
                    stock: 10
                },
                {
                    name: "Sonic One Headphones",
                    description: "Studio quality audio in a minimalist design.",
                    price: "299.00",
                    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80",
                    categoryId: catIds[1],
                    featured: true,
                    stock: 25
                },
                {
                    name: "Leather Journal",
                    description: "Italian leather bound journal for your thoughts.",
                    price: "85.00",
                    image: "https://images.unsplash.com/photo-1544816153-12ad5d71431a?auto=format&fit=crop&q=80",
                    categoryId: catIds[2],
                    featured: true,
                    stock: 50
                },
                {
                    name: "Polaroid Specter",
                    description: "Instant memories in a classic frame.",
                    price: "120.00",
                    image: "https://images.unsplash.com/photo-1526170315873-3a9d66ee7a94?auto=format&fit=crop&q=80",
                    categoryId: catIds[2],
                    featured: true,
                    stock: 15
                },
                {
                    name: "Sleek Desk Lamp",
                    description: "Minimalist lighting for your workspace.",
                    price: "145.00",
                    image: "https://images.unsplash.com/photo-1534073828943-f801091bb18c?auto=format&fit=crop&q=80",
                    categoryId: catIds[2],
                    featured: true,
                    stock: 20
                }
            ]);
        }

        return NextResponse.json({ message: "Seeded successfully!" });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

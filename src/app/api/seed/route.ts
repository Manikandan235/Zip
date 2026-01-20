import { db } from "@/db";
import { categories, products } from "@/db/schema";
import { NextResponse } from "next/server";

export async function POST() {
    try {
        // Basic seed data
        const categoryData = [
            { name: "Accessories", slug: "accessories", description: "Watches, belts, and more" },
            { name: "Electronics", slug: "electronics", description: "Gadgets and devices" },
            { name: "Bags", slug: "bags", description: "Backpacks, handbags, and luggage" },
        ];

        const insertedCategories = await db.insert(categories).values(categoryData).returning();

        const productData = [
            {
                name: "Minimalist Watch",
                price: "129.00",
                description: "A sleek and modern minimalist watch.",
                categoryId: insertedCategories.find(c => c.slug === "accessories")?.id,
                image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000&auto=format&fit=crop",
                featured: true,
                stock: 50,
            },
            {
                name: "Leather Backpack",
                price: "199.00",
                description: "Premium leather backpack for daily use.",
                categoryId: insertedCategories.find(c => c.slug === "bags")?.id,
                image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=1000&auto=format&fit=crop",
                featured: true,
                stock: 30,
            },
            {
                name: "Wireless Headphones",
                price: "249.00",
                description: "High-quality wireless headphones with noise cancellation.",
                categoryId: insertedCategories.find(c => c.slug === "electronics")?.id,
                image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000&auto=format&fit=crop",
                featured: true,
                stock: 100,
            },
        ];

        const insertedProducts = await db.insert(products).values(productData).returning();

        return NextResponse.json({
            message: "Database seeded successfully",
            categories: insertedCategories,
            products: insertedProducts
        });
    } catch (error) {
        console.error("Seeding error:", error);
        return NextResponse.json({ error: "Failed to seed database" }, { status: 500 });
    }
}

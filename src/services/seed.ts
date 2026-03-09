'use server'

import { db } from "@/db";
import { categories, products, user, account, session } from "@/db/schema";
import { safeActionNoInput } from "@/middlewares";
import { revalidatePath } from "next/cache";
import { sql, eq } from "drizzle-orm";
import { auth } from "@/db/auth";

const SEED_DATA = {
    categories: [
        {
            name: "Aromatherapy Oil",
            slug: "aromatherapy-oil",
            description: "Enchanting scents for relaxation and holistic wellness."
        },
        {
            name: "Essential Oil",
            slug: "essentail-oil",
            description: "Pure extracts from mountain herbs, distilled for potency."
        },
        {
            name: "Homemade Chocolate",
            slug: "homemade-chocolate",
            description: "Indulgent, hand-crafted chocolates made with love in Ooty."
        },
        {
            name: "Nilgiri Spice",
            slug: "nilgiri-spice",
            description: "Organic, fresh spices from high-altitude plantations."
        },
        {
            name: "Nilgiri Tea & Coffee",
            slug: "nilgiri-tea-coffee",
            description: "Premium high-grown tea and shade-grown organic coffee."
        }
    ],
    products: [
        {
            name: "Almond Oil 100 ml",
            description: "100% pure Oil extracted from best quality almonds. Sharps brain & strengthens nerves.",
            price: "160.00",
            image: "/images/essensial-oil/Almond-Oil-60-ml.jpg",
            featured: true,
            stock: 100,
            categorySlug: "essentail-oil"
        },
        {
            name: "Almond Oil 200 ml",
            description: "Pure almond oil in a 200ml bottle for healthy skin and hair.",
            price: "320.00",
            image: "/images/essensial-oil/Almond-Oil-60-ml.jpg",
            featured: false,
            stock: 50,
            categorySlug: "essentail-oil"
        },
        {
            name: "Almond Saffron Oil 100 ml",
            description: "The queen of spices and king of nuts for excellence in skincare. Powerful antioxidant.",
            price: "190.00",
            image: "/images/essensial-oil/Almond-saffron-oil-60-ml-281x300.jpg",
            featured: true,
            stock: 80,
            categorySlug: "aromatherapy-oil"
        },
        {
            name: "Camphor Oil 100 ml",
            description: "Pure camphor oil, excellent for relieving muscular pain and skin conditions.",
            price: "85.00",
            image: "/images/essensial-oil/camphor-oil.jpg",
            featured: true,
            stock: 120,
            categorySlug: "essentail-oil"
        },
        {
            name: "Green Cardamom Pods",
            description: "Highly aromatic green cardamom, perfect for gourmet cooking and baking.",
            price: "120.00",
            image: "https://images.unsplash.com/photo-1599148400049-9c16921335ee?auto=format&fit=crop&q=80",
            featured: true,
            stock: 200,
            categorySlug: "nilgiri-spice"
        },
        {
            name: "Fennel seeds (sombu) 250gms",
            description: "Aromatic fennel seeds sourced from the plantations of Nilgiris.",
            price: "100.00",
            image: "https://images.unsplash.com/photo-1599148400049-9c16921335ee?auto=format&fit=crop&q=80",
            featured: false,
            stock: 150,
            categorySlug: "nilgiri-spice"
        },
        {
            name: "Orange Pekoe Black Tea",
            description: "Premium large-leaf black tea with a delicate aroma and bright liquor.",
            price: "220.00",
            image: "https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?auto=format&fit=crop&q=80",
            featured: true,
            stock: 120,
            categorySlug: "nilgiri-tea-coffee"
        }
    ]
};

export const seedDatabase = async () =>
    await safeActionNoInput(async () => {
        const debugLogs: any[] = [];
        try {
            // 0. Debug table names
            try {
                const tables = await db.execute(sql`SELECT table_name FROM information_schema.tables WHERE table_schema = 'public'`);
                debugLogs.push({ tables });
            } catch (e) {
                debugLogs.push({ message: "Failed to list tables", error: e });
            }

            // 0. Try to clear dependent tables (if they exist)
            const dependentTables = ["order_items", "orders", "cart_items", "carts", "reviews", "account", "session", "user"];
            for (const table of dependentTables) {
                try {
                    await db.execute(sql.raw(`DELETE FROM "${table}"`));
                } catch (e) {
                    // ignore
                }
            }

            // 1. Clear existing data
            try {
                // Try TRUNCATE CASCADE first
                await db.execute(sql`TRUNCATE TABLE "products" CASCADE`);
                debugLogs.push("Truncated products");
            } catch (e: any) {
                debugLogs.push({ message: "Truncate products failed", error: e, code: e.code });
                try {
                    await db.delete(products);
                    debugLogs.push("Deleted products");
                } catch (delError: any) {
                    debugLogs.push({ message: "Delete products failed", error: delError });
                    throw new Error(`Cleanup failed: ${delError.message}`);
                }
            }

            try {
                await db.execute(sql`TRUNCATE TABLE "categories" CASCADE`);
                debugLogs.push("Truncated categories");
            } catch (e: any) {
                try {
                    await db.delete(categories);
                    debugLogs.push("Deleted categories");
                } catch (delCatError) {
                    debugLogs.push({ message: "Delete categories failed", error: delCatError });
                }
            }

            // 2. Seed Categories
            const createdCategories = await db.insert(categories).values(SEED_DATA.categories).returning();


            // Create a map for easy lookup
            const categoryMap = new Map(createdCategories.map(cat => [cat.slug, cat.id]));

            // 3. Seed Products
            // We need to type the product object for Drizzle
            const productsToInsert = SEED_DATA.products.map(p => ({
                name: p.name,
                description: p.description,
                price: p.price,
                image: p.image,
                featured: p.featured,
                stock: p.stock,
                categoryId: categoryMap.get(p.categorySlug) || null
            }));

            await db.insert(products).values(productsToInsert);

            // 4. Seed Users
            try {
                // Admin
                console.log("Seeding admin user...");
                const adminEmail = "admin@example.com";

                // Check if admin exists first to avoid duplicate email errors if cleanup failed partly
                const existingAdmin = await db.select().from(user).where(eq(user.email, adminEmail));

                if (existingAdmin.length === 0) {
                    await auth.api.signUpEmail({
                        body: {
                            email: adminEmail,
                            password: "admin123", // secure password for dev
                            name: "Admin User",
                        }
                    });

                    // Assign Admin Role manually as signUp might default to 'user'
                    // Ensure the 'role' column exists in your user table schema!
                    await db.update(user)
                        .set({ role: 'admin' })
                        .where(eq(user.email, adminEmail));

                    debugLogs.push("Admin user seeded.");
                } else {
                    debugLogs.push("Admin user already exists, skipping creation.");
                }

            } catch (error) {
                console.error("Error creating admin user:", error);
                debugLogs.push({ message: "Error creating admin user", error });
            }

            try {
                // User
                await auth.api.signUpEmail({
                    body: {
                        email: "user@example.com",
                        password: "user123",
                        name: "Demo User",
                    }
                });
            } catch (error) {
                console.error("Error creating regular user:", error);
            }

            // 4. Revalidate cache
            revalidatePath('/', 'layout');

            return { success: true, message: "Database seeded successfully with premium content.", debug: debugLogs };
        } catch (error: unknown) {
            const errorMessage = error instanceof Error ? error.message : "Unknown error during seeding";
            console.error("Seeding error:", errorMessage);
            // Include debug logs in error message if possible or structure
            throw new Error(`Failed to seed database: ${errorMessage}. Debug: ${JSON.stringify(debugLogs)}`);
        }
    });

export const clearDatabase = async () =>
    await safeActionNoInput(async () => {
        await db.delete(products);
        await db.delete(categories);

        revalidatePath('/', 'layout');

        return { success: true, message: "Database cleared successfully." };
    });

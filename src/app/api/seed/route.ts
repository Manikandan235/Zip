import { NextResponse } from 'next/server';
import { db } from '@/db';
import { products } from '@/db/schema/product';
import { categories } from '@/db/schema/category';

export async function GET() {
    try {
        // Clear existing products to ensure "only" local images
        await db.delete(products);

        // Get categories to link products
        const cats = await db.select().from(categories);
        const essentialOilCat = cats.find(c => c.slug.includes('oil')) || cats[0];

        await db.insert(products).values([
            {
                name: "Premium Almond Oil",
                description: "100% Pure Almond Oil processed from the finest Nilgiri almonds. Perfect for skin nourishment and hair health.",
                price: "18.50",
                image: "/images/essensial-oil/Almond-Oil-60-ml.jpg",
                stock: 45,
                featured: true,
                categoryId: essentialOilCat?.id
            },
            {
                name: "Almond Saffron Elixir",
                description: "A luxurious blend of Nilgiri almond oil infused with premium saffron strands for a radiant glow.",
                price: "28.00",
                image: "/images/essensial-oil/Almond-saffron-oil-60-ml-281x300.jpg",
                stock: 30,
                featured: true,
                categoryId: essentialOilCat?.id
            },
            {
                name: "Natural Camphor Oil",
                description: "Traditional camphor oil extracted using steam distillation. Ideal for aromatherapy and therapeutic massages.",
                price: "14.25",
                image: "/images/essensial-oil/camphor-oil.jpg",
                stock: 60,
                featured: true,
                categoryId: essentialOilCat?.id
            },
            {
                name: "Nilgiri Herbal Blend",
                description: "A special collection of essential oils from the heart of the Blue Mountains.",
                price: "22.00",
                image: "/images/product.jpeg", 
                stock: 25,
                featured: false,
                categoryId: essentialOilCat?.id
            }
        ]);
        
        return NextResponse.json({ 
            success: true, 
            message: "Database cleared and re-seeded with local public images only." 
        });
    } catch (e: any) {
        return NextResponse.json({ success: false, error: e.message }, { status: 500 });
    }
}

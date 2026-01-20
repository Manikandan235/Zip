import { getProducts, createProduct } from "@/services/products";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        const allProducts = await getProducts();
        return NextResponse.json(allProducts);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const newProduct = await createProduct(body);
        return NextResponse.json(newProduct);
    } catch (error) {
        return NextResponse.json({ error: "Failed to create product" }, { status: 500 });
    }
}

import { getProducts, createProduct } from "@/lib/services/products";
import { NextResponse } from "next/server";
import { withApiErrorHandling } from "@/lib/middlewares";

export const GET = withApiErrorHandling(async () => {
    const { data: allProducts, error } = await getProducts();

    if (error) {
        return NextResponse.json({ error }, { status: 500 });
    }

    return NextResponse.json(allProducts || []);
});

export const POST = withApiErrorHandling(async (request: Request) => {
    const body = await request.json();
    const { data: newProduct, error } = await createProduct(body);

    if (error) {
        return NextResponse.json({ error }, { status: 500 });
    }

    return NextResponse.json(newProduct);
});

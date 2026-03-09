import { getProducts, createProduct, getFeaturedProducts } from "@/services/products";
import { withApiErrorHandling } from "@/middlewares";
import { NextResponse } from "next/server";

export const GET = withApiErrorHandling(async (request: Request) => {
    const { searchParams } = new URL(request.url);
    const featured = searchParams.get('featured') === 'true';
    const limit = searchParams.get('limit') ? parseInt(searchParams.get('limit')!) : undefined;

    const { data, error } = featured
        ? await getFeaturedProducts(limit)
        : await getProducts();

    if (error) throw new Error(error);
    return NextResponse.json(data);
});

export const POST = withApiErrorHandling(async (request: Request) => {
    const body = await request.json();
    const { data, error } = await createProduct(body);
    if (error) throw new Error(error);
    return NextResponse.json(data, { status: 201 });
});

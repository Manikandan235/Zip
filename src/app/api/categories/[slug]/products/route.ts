import { getProductsByCategorySlug } from "@/services/products";
import { withApiErrorHandling } from "@/middlewares";
import { NextResponse } from "next/server";

export const GET = withApiErrorHandling(async (request: Request, context: { params: Promise<{ slug: string }> }) => {
    const { slug } = await context.params;
    const { data, error } = await getProductsByCategorySlug(slug);
    if (error) throw new Error(error);
    return NextResponse.json(data);
});

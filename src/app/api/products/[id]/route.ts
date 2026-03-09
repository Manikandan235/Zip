import { getProductById } from "@/services/products";
import { withApiErrorHandling } from "@/middlewares";
import { NextResponse } from "next/server";

export const GET = withApiErrorHandling(async (request: Request, context: { params: Promise<{ id: string }> }) => {
    const { id } = await context.params;
    const { data, error } = await getProductById(id);
    if (error) throw new Error(error);
    if (!data) return NextResponse.json({ error: "Product not found" }, { status: 404 });
    return NextResponse.json(data);
});

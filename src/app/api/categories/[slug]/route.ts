import { getCategoryBySlug } from "@/services/categories";
import { withApiErrorHandling } from "@/middlewares";
import { NextResponse } from "next/server";

export const GET = withApiErrorHandling(async (request: Request, context: { params: Promise<{ slug: string }> }) => {
    const { slug } = await context.params;
    const { data, error } = await getCategoryBySlug(slug);
    if (error) throw new Error(error);
    if (!data) return NextResponse.json({ error: "Category not found" }, { status: 404 });
    return NextResponse.json(data);
});

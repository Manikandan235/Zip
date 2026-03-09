import { getCategories, createCategory } from "@/services/categories";
import { withApiErrorHandling } from "@/middlewares";
import { NextResponse } from "next/server";

export const GET = withApiErrorHandling(async () => {
    const { data, error } = await getCategories();
    if (error) throw new Error(error);
    return NextResponse.json(data);
});

export const POST = withApiErrorHandling(async (request: Request) => {
    const body = await request.json();
    const { data, error } = await createCategory(body);
    if (error) throw new Error(error);
    return NextResponse.json(data, { status: 201 });
});

import { getCategories } from "@/lib/services/categories";
import { NextResponse } from "next/server";
import { withApiErrorHandling } from "@/lib/middlewares";

export const GET = withApiErrorHandling(async () => {
    const { data: allCategories, error } = await getCategories();

    if (error) {
        return NextResponse.json({ error }, { status: 500 });
    }

    return NextResponse.json(allCategories || []);
});

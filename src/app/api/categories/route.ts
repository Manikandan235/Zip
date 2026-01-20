import { getCategories } from "@/services/categories";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        const allCategories = await getCategories();
        return NextResponse.json(allCategories);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch categories" }, { status: 500 });
    }
}

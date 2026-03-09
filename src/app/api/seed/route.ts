import { seedDatabase } from "@/services/seed";
import { NextResponse } from "next/server";
import { withApiErrorHandling } from "@/middlewares";

export const GET = withApiErrorHandling(async () => {
    const { data, error } = await seedDatabase();

    if (error) {
        const errorDetails = JSON.parse(JSON.stringify(error, Object.getOwnPropertyNames(error)));
        return NextResponse.json({ error: errorDetails, message: (error as Error).message }, { status: 200 });
    }

    return NextResponse.json(data);
});

export const POST = GET;

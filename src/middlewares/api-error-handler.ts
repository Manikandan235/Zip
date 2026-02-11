import { NextResponse } from "next/server";
import { z } from "zod";

/**
 * A wrapper for API route handlers to provide consistent error catching and responses.
 */
export function withApiErrorHandling(
    handler: (request: Request, context: any) => Promise<NextResponse>
) {
    return async (request: Request, context: any) => {
        try {
            return await handler(request, context);
        } catch (error: any) {
            console.error(`API Error [${request.method}] ${request.url}:`, error);

            if (error instanceof z.ZodError) {
                return NextResponse.json(
                    {
                        error: "Validation failed",
                        details: error.flatten().fieldErrors
                    },
                    { status: 400 }
                );
            }

            // Database errors, auth errors, etc.
            const message = error.message || "Internal Server Error";
            const status = error.status || 500;

            return NextResponse.json(
                { error: message },
                { status }
            );
        }
    };
}

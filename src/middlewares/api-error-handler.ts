import { NextResponse } from "next/server";
import { z } from "zod";

/**
 * A wrapper for API route handlers to provide consistent error catching and responses.
 */
export function withApiErrorHandling<T = any>(
    handler: (request: Request, context: T) => Promise<NextResponse>
) {
    return async (request: Request, context: T) => {
        try {
            return await handler(request, context);
        } catch (error: unknown) {
            const err = error as { message?: string; status?: number };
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
            const message = err.message || "Internal Server Error";
            const status = err.status || 500;

            return NextResponse.json(
                { error: message },
                { status }
            );
        }
    };
}

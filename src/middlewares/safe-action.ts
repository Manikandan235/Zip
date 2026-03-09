import { z } from "zod";

export type ActionResponse<T> = {
    data?: T;
    error?: string;
    validationErrors?: Record<string, string[] | undefined>;
};

const DEFAULT_TIMEOUT = 20000; // 20 seconds

/**
 * A helper to wrap a promise with a timeout.
 */
async function withTimeout<T>(promise: Promise<T>, ms: number = DEFAULT_TIMEOUT): Promise<T> {
    let timeoutId: NodeJS.Timeout | undefined;
    const timeoutPromise = new Promise<T>((_, reject) => {
        timeoutId = setTimeout(() => {
            reject(new Error(`Operation timed out after ${ms}ms`));
        }, ms);
    });

    try {
        const result = await Promise.race([promise, timeoutPromise]);
        return result;
    } finally {
        clearTimeout(timeoutId);
    }
}

/**
 * A wrapper for server actions to provide consistent error handling and type-safe validation.
 */
export function safeAction<TInput, TOutput>(
    schema: z.ZodSchema<TInput>,
    action: (input: TInput) => Promise<TOutput>
) {
    return async (input: unknown): Promise<ActionResponse<TOutput>> => {
        try {
            // 1. Validate Input
            const validatedInput = schema.safeParse(input);

            if (!validatedInput.success) {
                return {
                    error: "Validation failed",
                    validationErrors: validatedInput.error.flatten().fieldErrors,
                };
            }

            // 2. Execute Action with Timeout
            const result = await withTimeout(action(validatedInput.data));

            return {
                data: result,
            };
        } catch (error: unknown) {
            // 3. Global Error Logging
            console.error("Action Error:", error);

            const errorMessage = error instanceof Error ? error.message : "An unexpected error occurred. Please try again.";

            // 4. Return Normalized Error
            return {
                error: errorMessage,
            };
        }
    };
}

/**
 * A version of safeAction for actions that don't require input validation.
 */
export async function safeActionNoInput<TOutput>(
    action: () => Promise<TOutput>
): Promise<ActionResponse<TOutput>> {
    try {
        const result = await withTimeout(action());
        return { data: result };
    } catch (error: unknown) {
        console.error("Action Error:", error);
        return {
            error: error instanceof Error ? error.message : "An unexpected error occurred. Please try again.",
        };
    }
}

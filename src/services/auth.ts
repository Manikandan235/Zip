"use server";

import { auth } from "@/db/auth";
import { db } from "@/db";
import * as schema from "@/db/schema";
import { cookies, headers } from "next/headers";
import { v4 as uuidv4 } from "uuid";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { safeAction, safeActionNoInput } from "@/middlewares";

const signUpSchema = z.object({
    name: z.string().min(2).optional(),
    email: z.string().email(),
    password: z.string().min(8),
});

const signInSchema = z.object({
    email: z.string().email(),
    password: z.string().min(8),
});

export const signUp = async (values: unknown) => {
    return safeAction(signUpSchema, async (validated: z.infer<typeof signUpSchema>) => {
        console.log("Attempting sign up for:", validated.email);

        try {
            const response = await auth.api.signUpEmail({
                body: {
                    email: validated.email,
                    password: validated.password,
                    name: validated.name ?? "",
                },
                headers: await headers(),
            });

            console.log("Sign up response:", JSON.stringify(response, null, 2));

            if (response?.token) {
                const cookieStore = await cookies();
                cookieStore.set("better-auth.session_token", response.token, {
                    httpOnly: true,
                    secure: process.env.NODE_ENV === "production",
                    sameSite: "lax",
                    path: "/",
                });
            }

            if (response?.user) {
                await handleGuestToUserMigration(response.user.id);
            }

            return response;
        } catch (e) {
            console.error("Sign up exception:", e);
            throw e;
        }
    })(values);
};

export const signIn = async (values: unknown) => {
    return safeAction(signInSchema, async (validated: z.infer<typeof signInSchema>) => {
        console.log(`[Auth Service] Attempting sign-in for: ${validated.email}`);
        const response = await auth.api.signInEmail({
            body: {
                email: validated.email,
                password: validated.password,
            },
            headers: await headers(),
        });
        console.log(`[Auth Service] Response: ${!!response}, Token: ${!!response?.token}`);

        if (response?.token) {
            const cookieStore = await cookies();
            cookieStore.set("better-auth.session_token", response.token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "lax",
                path: "/",
            });
        }

        if (response?.user) {
            await handleGuestToUserMigration(response.user.id);

            // Check if user is admin - using a direct DB check as 'user' object might not have role populated depending on auth config
            const [dbUser] = await db.select().from(schema.user).where(eq(schema.user.id, response.user.id));
            if (dbUser?.role === 'admin') {
                return { ...response, redirectUrl: "/dashboard" };
            }
        }

        return response;
    })(values);
};

export const signOut = async () => {
    return safeActionNoInput(async () => {
        await auth.api.signOut({
            headers: await headers(),
        });
        return { success: true };
    });
};

export async function guestSession() {
    const cookieStore = await cookies();
    const token = cookieStore.get("guest_session")?.value;

    if (!token) return null;

    try {
        const [guestRecord] = await db
            .select()
            .from(schema.guest)
            .where(eq(schema.guest.sessionToken, token))
            .limit(1);

        if (!guestRecord || guestRecord.expiresAt < new Date()) {
            // Clean up expired session
            if (guestRecord) {
                // We can safely delete from DB
                await db.delete(schema.guest).where(eq(schema.guest.sessionToken, token));
            }

            // Try to delete cookie - might fail if in RSC rendering phase, but that's acceptable
            try {
                cookieStore.delete("guest_session");
            } catch (err) {
                // Ignore cookie deletion error in RSC
            }

            return null;
        }

        return guestRecord;
    } catch (error) {
        console.error("Error retrieving guest session:", error);
        return null;
    }
}

export async function createGuestSession() {
    const token = uuidv4();
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days

    await db.insert(schema.guest).values({
        sessionToken: token,
        expiresAt,
    });

    const cookieStore = await cookies();
    cookieStore.set("guest_session", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        path: "/",
        expires: expiresAt,
    });

    return { token, expiresAt };
}

async function handleGuestToUserMigration(userId: string) {
    const cookieStore = await cookies();
    const guestToken = cookieStore.get("guest_session")?.value;

    if (guestToken) {
        await mergeGuestCartWithUserCart(guestToken, userId);

        // Remove guest record and cookie
        await db.delete(schema.guest).where(eq(schema.guest.sessionToken, guestToken));
        cookieStore.delete("guest_session");
    }
}

export async function mergeGuestCartWithUserCart(guestToken: string, userId: string) {
    // This is a placeholder for future implementation when cart table exists
    // Logic: Find cart associated with guestToken and reassign to userId
    console.log(`[Migration] Merging cart for guest token: ${guestToken} into user: ${userId}`);
}


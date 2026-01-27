"use server";

import { auth } from "@/lib/db/auth";
import { db } from "@/lib/db";
import { guest } from "@/lib/db/schema";
import { cookies, headers } from "next/headers";
import { v4 as uuidv4 } from "uuid";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { safeAction, safeActionNoInput } from "@/lib/middlewares";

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
    return safeAction(signUpSchema, async (validated) => {
        const response = await auth.api.signUpEmail({
            body: {
                email: validated.email,
                password: validated.password,
                name: validated.name ?? "",
            },
            headers: await headers(),
        });

        if (response?.user) {
            await handleGuestToUserMigration(response.user.id);
        }

        return response;
    })(values);
};

export const signIn = async (values: unknown) => {
    return safeAction(signInSchema, async (validated) => {
        const response = await auth.api.signInEmail({
            body: {
                email: validated.email,
                password: validated.password,
            },
            headers: await headers(),
        });

        if (response?.user) {
            await handleGuestToUserMigration(response.user.id);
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

    const [guestRecord] = await db
        .select()
        .from(guest)
        .where(eq(guest.sessionToken, token))
        .limit(1);

    if (!guestRecord || guestRecord.expiresAt < new Date()) {
        if (guestRecord) {
            await db.delete(guest).where(eq(guest.sessionToken, token));
        }
        cookieStore.delete("guest_session");
        return null;
    }

    return guestRecord;
}

export async function createGuestSession() {
    const token = uuidv4();
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days

    await db.insert(guest).values({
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
        await db.delete(guest).where(eq(guest.sessionToken, guestToken));
        cookieStore.delete("guest_session");
    }
}

export async function mergeGuestCartWithUserCart(guestToken: string, userId: string) {
    // This is a placeholder for future implementation when cart table exists
    console.log(`Merging cart for guest token: ${guestToken} into user: ${userId}`);
}

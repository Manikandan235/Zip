"use server";
import { auth } from "@/db/auth";
import { headers } from "next/headers";
import { user } from "@/db/schema";
import { db } from "@/db";
import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";

export async function checkAdmin() {
    const session = await auth.api.getSession({
        headers: await headers()
    });

    if (!session || !session.user) {
        return false;
    }

    const [dbUser] = await db.select().from(user).where(eq(user.id, session.user.id));

    return dbUser?.role === 'admin';
}

export async function requireAdmin() {
    const session = await auth.api.getSession({
        headers: await headers()
    });

    if (!session) {
        redirect("/sign-in?callbackUrl=/dashboard");
    }

    const isAdmin = await checkAdmin();
    if (!isAdmin) {
        redirect("/");
    }
}

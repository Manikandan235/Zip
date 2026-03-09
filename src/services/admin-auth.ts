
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

    // Double check from DB if needed, or rely on session user if role is included in session
    // Better Auth might not include custom fields in session user by default without config
    // So fetch user to be sure
    const [dbUser] = await db.select().from(user).where(eq(user.id, session.user.id));

    return dbUser?.role === 'admin';
}

export async function requireAdmin() {
    const isAdmin = await checkAdmin();
    if (!isAdmin) {
        redirect("/");
    }
}

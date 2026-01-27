import { getSession } from "@/lib/services/auth-server";
import { redirect } from "next/navigation";
import CheckoutClient from "./CheckoutClient";

export default async function CheckoutPage() {
    const session = await getSession();

    if (!session) {
        // Redirect to sign-in with a callback URL back to checkout
        redirect("/sign-in?callbackUrl=/checkout");
    }

    return <CheckoutClient />;
}

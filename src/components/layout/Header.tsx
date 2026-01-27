import { getCategories } from "@/lib/services/categories";
import HeaderClient from "./HeaderClient";
import { Suspense } from "react";

export default async function Header() {
    // We start fetching categories but we don't await them at the layout level
    // This allows the rest of the page (like 404 content) to start rendering
    return (
        <Suspense fallback={<HeaderClient initialCategories={[]} />}>
            <HeaderFetcher />
        </Suspense>
    );
}

async function HeaderFetcher() {
    const { data: categories = [] } = await getCategories();
    return <HeaderClient initialCategories={categories} />;
}


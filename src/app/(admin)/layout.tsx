import { requireAdmin } from "@/services/admin-auth";
import AdminLayoutClient from "@/components/admin/AdminLayoutClient";

export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    // 1. Server-side Authentication & Admin Check
    await requireAdmin();

    return (
        <AdminLayoutClient>
            {children}
        </AdminLayoutClient>
    );
}

import Sidebar from '@/components/admin/Sidebar';
import TopNav from '@/components/admin/TopNav';

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen bg-[#FDFCFB]">
            <Sidebar />
            <div className="flex-1 flex flex-col min-w-0">
                <TopNav />
                <main className="p-8 pb-12">
                    {children}
                </main>
            </div>
        </div>
    );
}

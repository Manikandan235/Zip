import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageWrapper from "@/components/layout/PageWrapper";

export default function ShopLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    // Layout is now synchronous/fast because Header handles its own Suspense
    return (
        <>
            <Header />
            <PageWrapper>
                {children}
            </PageWrapper>
            <Footer />
        </>
    );
}

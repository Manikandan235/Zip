export default function FeaturedProductsSkeleton() {
    return (
        <section className="py-24 bg-background overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="flex justify-between items-end mb-12 animate-pulse">
                    <div>
                        <div className="h-10 w-64 bg-secondary/20 rounded-lg mb-2"></div>
                        <div className="h-4 w-48 bg-secondary/10 rounded-lg"></div>
                    </div>
                    <div className="h-4 w-32 bg-secondary/10 rounded-lg"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="space-y-4 animate-pulse">
                            <div className="aspect-[4/5] bg-secondary/20 rounded-[2rem]"></div>
                            <div className="h-6 w-3/4 bg-secondary/10 rounded-lg"></div>
                            <div className="h-4 w-1/4 bg-secondary/10 rounded-lg"></div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

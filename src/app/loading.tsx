export default function Loading() {
    return (
        <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 bg-texture">
            <div className="relative w-32 h-32 mb-8">
                {/* Logo loader */}
                <div className="absolute inset-0 border-4 border-secondary/20 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-t-primary rounded-full animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center text-xs font-bold tracking-tighter italic">
                    MY<span className="text-primary">STORE</span>
                </div>
            </div>

            <div className="space-y-4 text-center">
                <div className="h-6 w-48 bg-secondary/10 rounded-full mx-auto animate-pulse"></div>
                <p className="text-[10px] uppercase font-bold tracking-[0.4em] text-accent/30">
                    Preparing Luxury Excellence
                </p>
            </div>
        </div>
    );
}

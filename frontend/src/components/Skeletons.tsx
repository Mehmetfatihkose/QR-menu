export default function Skeletons() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-white rounded-3xl overflow-hidden shadow-card">
                    {/* Image skeleton */}
                    <div className="w-full aspect-video bg-warm-beige shimmer" />

                    {/* Content skeleton */}
                    <div className="p-5">
                        <div className="h-7 bg-warm-beige shimmer rounded-lg mb-3 w-3/4" />
                        <div className="h-4 bg-warm-beige shimmer rounded-lg mb-2 w-full" />
                        <div className="h-4 bg-warm-beige shimmer rounded-lg mb-4 w-5/6" />

                        <div className="flex items-center justify-between">
                            <div className="h-10 bg-warm-beige shimmer rounded-full w-24" />
                            <div className="w-10 h-10 bg-warm-beige shimmer rounded-full" />
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}

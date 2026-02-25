import { motion } from "framer-motion";
import { useRef } from "react";
import type { Product } from "@/data/mock";
import { formatPrice } from "@/utils/format";

interface FeaturedCarouselProps {
    products: Product[];
    onProductClick: (product: Product) => void;
}

export default function FeaturedCarousel({ products, onProductClick }: FeaturedCarouselProps) {
    const constraintsRef = useRef<HTMLDivElement>(null);

    // If already filtered by parent, use products as is, or filter if mixed
    // For now assuming parent passes mixed list or we just filter for featured
    const featured = products.filter((p) => p.featured);

    if (featured.length === 0) return null;

    return (
        <div className="py-8 bg-white border-y border-warm-sand">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-2xl font-display font-bold text-text-primary mb-6">
                    Günün Önerileri
                </h2>

                <div ref={constraintsRef} className="overflow-hidden">
                    <motion.div
                        drag="x"
                        dragConstraints={constraintsRef}
                        className="flex gap-4 cursor-grab active:cursor-grabbing"
                    >
                        {featured.map((product, index) => (
                            <motion.button
                                key={product.id}
                                onClick={() => onProductClick(product)}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ y: -8, scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="group relative flex-shrink-0 w-80 h-96 rounded-3xl overflow-hidden shadow-card hover:shadow-lift transition-shadow"
                            >
                                {/* Image with warm filter */}
                                <img
                                    src={product.imageUrl}
                                    alt={product.name}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    style={{ filter: "brightness(1.05) saturate(1.15)" }}
                                />

                                {/* Gradient overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                                {/* Content */}
                                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                                    <h3 className="text-2xl font-display font-bold mb-2">
                                        {product.name}
                                    </h3>
                                    <p className="text-sm mb-4 opacity-90 line-clamp-2">
                                        {product.description}
                                    </p>
                                    <div className="inline-flex px-5 py-2.5 bg-accent rounded-full font-bold text-lg shadow-glow">
                                        {formatPrice(product.price)}
                                    </div>
                                </div>

                                {/* Badge */}
                                <div className="absolute top-4 left-4 px-4 py-2 bg-white/95 rounded-full backdrop-blur-sm">
                                    <span className="text-sm font-bold text-accent">⭐ Özel</span>
                                </div>
                            </motion.button>
                        ))}
                    </motion.div>
                </div>
            </div>
        </div>
    );
}

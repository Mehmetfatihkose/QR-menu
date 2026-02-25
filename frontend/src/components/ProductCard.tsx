import { motion } from "framer-motion";
import { useState, forwardRef } from "react";
import type { Product } from "@/data/mock";
import { formatPrice } from "@/data/mock";

interface ProductCardProps {
    product: Product;
    index: number;
    onClick: () => void;
}

const BADGE_STYLES: Record<string, string> = {
    "Şefin Önerisi": "bg-gradient-to-r from-amber-500 to-orange-500 text-white",
    "Popüler": "bg-gradient-to-r from-rose-500 to-pink-500 text-white",
    "Çok Satan": "bg-gradient-to-r from-purple-500 to-indigo-500 text-white",
    "Yeni": "bg-gradient-to-r from-emerald-500 to-teal-500 text-white",
    "Vejetaryen": "bg-gradient-to-r from-green-600 to-lime-600 text-white",
};

const ProductCard = forwardRef<HTMLButtonElement, ProductCardProps>(
    ({ product, index, onClick }, ref) => {
        const [imageLoaded, setImageLoaded] = useState(false);

        return (
            <motion.button
                ref={ref}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                    delay: index * 0.03,
                    duration: 0.3,
                    ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.98 }}
                onClick={onClick}
                className="group w-full bg-white rounded-3xl overflow-hidden shadow-card hover:shadow-lift transition-all text-left will-change-transform"
            >
                {/* 16:9 Image */}
                <div className="relative w-full aspect-video bg-warm-beige overflow-hidden">
                    {product.imageUrl ? (
                        <>
                            {!imageLoaded && <div className="absolute inset-0 shimmer" />}
                            <img
                                src={product.imageUrl}
                                alt={product.name}
                                loading="lazy"
                                onLoad={() => setImageLoaded(true)}
                                className={`w-full h-full object-cover transition-all duration-500 ${imageLoaded ? "opacity-100" : "opacity-0"
                                    } group-hover:scale-105`}
                                style={{ filter: "brightness(1.05) saturate(1.15)" }}
                            />
                        </>
                    ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gray-100">
                            <svg className="w-12 h-12 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                        </div>
                    )}

                    {/* Badges */}
                    {product.tags.length > 0 && (
                        <div className="absolute top-4 left-4 flex gap-2 flex-wrap">
                            {product.tags.map((tag) => (
                                <span
                                    key={tag}
                                    className={`px-4 py-2 rounded-full text-xs font-bold shadow-md ${BADGE_STYLES[tag] || "bg-gray-700 text-white"
                                        }`}
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                    )}

                    {/* Favorite heart (mock) */}
                    <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/95 backdrop-blur-sm flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-opacity">
                        <svg className="w-5 h-5 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                    </div>
                </div>

                {/* Content */}
                <div className="p-5">
                    <h3 className="text-xl font-display font-bold text-text-primary mb-2 line-clamp-1">
                        {product.name}
                    </h3>

                    <p className="text-sm text-text-secondary mb-4 line-clamp-2">
                        {product.description}
                    </p>

                    {/* Price */}
                    <div className="flex items-center justify-between">
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            className="px-5 py-2.5 bg-accent text-white rounded-full font-bold text-lg shadow-soft"
                        >
                            {formatPrice(product.price)}
                        </motion.div>

                        <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent group-hover:text-white text-accent transition-colors">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                            </svg>
                        </div>
                    </div>
                </div>
            </motion.button>
        );
    }
);

export default ProductCard;

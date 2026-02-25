import { motion, AnimatePresence } from "framer-motion";
import type { Product } from "@/data/mock";
import ProductCard from "./ProductCard";

interface ProductGridProps {
    products: Product[];
    onProductClick: (product: Product) => void;
}

export default function ProductGrid({ products, onProductClick }: ProductGridProps) {
    if (products.length === 0) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-20"
            >
                <div className="w-24 h-24 rounded-full bg-warm-beige flex items-center justify-center mb-6">
                    <svg className="w-12 h-12 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                </div>
                <h3 className="text-2xl font-display font-bold text-text-primary mb-2">
                    Aradığın lezzeti bulamadık
                </h3>
                <p className="text-text-secondary mb-6">
                    Farklı bir arama dene veya kategorilere göz at
                </p>
            </motion.div>
        );
    }

    return (
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
            <AnimatePresence mode="popLayout">
                {products.map((product, index) => (
                    <ProductCard
                        key={product.id}
                        product={product}
                        index={index}
                        onClick={() => onProductClick(product)}
                    />
                ))}
            </AnimatePresence>
        </motion.div>
    );
}

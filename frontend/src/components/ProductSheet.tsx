import { motion, AnimatePresence, useDragControls, useMotionValue, useTransform } from "framer-motion";
import { useEffect } from "react";
import type { Product } from "@/data/mock";
import { formatPrice } from "@/data/mock";

interface ProductSheetProps {
    product: Product | null;
    onClose: () => void;
}

const BADGE_STYLES: Record<string, string> = {
    "Şefin Önerisi": "bg-gradient-to-r from-amber-500 to-orange-500 text-white",
    "Popüler": "bg-gradient-to-r from-rose-500 to-pink-500 text-white",
    "Çok Satan": "bg-gradient-to-r from-purple-500 to-indigo-500 text-white",
    "Yeni": "bg-gradient-to-r from-emerald-500 to-teal-500 text-white",
    "Vejetaryen": "bg-gradient-to-r from-green-600 to-lime-600 text-white",
};

export default function ProductSheet({ product, onClose }: ProductSheetProps) {
    const dragControls = useDragControls();
    const y = useMotionValue(0);
    const opacity = useTransform(y, [0, 300], [1, 0]);

    useEffect(() => {
        if (product) {
            document.body.style.overflow = "hidden";

            const handleEscape = (e: KeyboardEvent) => {
                if (e.key === "Escape") onClose();
            };
            window.addEventListener("keydown", handleEscape);

            return () => {
                document.body.style.overflow = "";
                window.removeEventListener("keydown", handleEscape);
            };
        }
    }, [product, onClose]);

    const handleDragEnd = (_: any, info: any) => {
        if (info.offset.y > 150) {
            onClose();
        }
    };

    return (
        <AnimatePresence>
            {product && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
                    />

                    {/* Bottom Sheet */}
                    <motion.div
                        initial={{ y: "100%" }}
                        animate={{ y: 0 }}
                        exit={{ y: "100%" }}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        drag="y"
                        dragControls={dragControls}
                        dragConstraints={{ top: 0 }}
                        dragElastic={{ top: 0, bottom: 0.2 }}
                        onDragEnd={handleDragEnd}
                        style={{ y, opacity }}
                        className="fixed inset-x-0 bottom-0 z-50 bg-white rounded-t-[2rem] shadow-2xl max-h-[90vh] overflow-hidden"
                    >
                        {/* Drag Handle */}
                        <div className="sticky top-0 z-10 bg-white pt-4 pb-2 flex justify-center">
                            <div className="w-12 h-1.5 rounded-full bg-warm-sand" />
                        </div>

                        {/* Content */}
                        <div className="overflow-y-auto max-h-[calc(90vh-2rem)] pb-6">
                            {/* Large Image */}
                            <div className="relative w-full aspect-video bg-warm-beige">
                                <img
                                    src={product.imageUrl}
                                    alt={product.name}
                                    className="w-full h-full object-cover"
                                    style={{ filter: "brightness(1.05) saturate(1.15)" }}
                                />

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
                            </div>

                            {/* Info */}
                            <div className="px-6 pt-6">
                                <h2 className="text-3xl font-display font-bold text-text-primary mb-3">
                                    {product.name}
                                </h2>

                                <p className="text-base text-text-secondary mb-6 leading-relaxed">
                                    {product.description}
                                </p>

                                {/* Price */}
                                <div className="mb-6">
                                    <div className="text-sm text-text-muted mb-2">Fiyat</div>
                                    <div className="text-4xl font-display font-black text-accent">
                                        {formatPrice(product.price)}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}

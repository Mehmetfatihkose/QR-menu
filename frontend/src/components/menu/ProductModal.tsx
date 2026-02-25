import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Product } from "@/types";
import { formatPrice } from "@/utils/format";

const PLACEHOLDER_IMG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'%3E%3Crect fill='%231a1a24' width='400' height='300'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%23666' font-size='14' font-family='sans-serif'%3E🍽️ Görsel yok%3C/text%3E%3C/svg%3E";

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export default function ProductModal({ product, onClose }: ProductModalProps) {
  useEffect(() => {
    if (product) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [product]);

  return (
    <AnimatePresence mode="wait">
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex flex-col justify-end sm:justify-center sm:items-center sm:p-4 bg-black/70 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
        >
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{
              duration: 0.4,
              ease: [0.25, 0.46, 0.45, 0.94]
            }}
            className="w-full max-h-[90vh] sm:max-w-md sm:max-h-[85vh] sm:rounded-3xl overflow-hidden flex flex-col glass-strong border border-white/20 shadow-lift"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Image section with gradient overlay */}
            <div className="relative aspect-[4/3] bg-dark-elevated flex-shrink-0 overflow-hidden">
              <img
                src={product.image_url || PLACEHOLDER_IMG}
                alt=""
                className="w-full h-full object-cover"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/80 via-transparent to-transparent" />

              {/* Close button */}
              <motion.button
                type="button"
                onClick={onClose}
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                className="absolute top-4 right-4 w-10 h-10 rounded-xl glass border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 shadow-lg"
                aria-label="Kapat"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </motion.button>
            </div>

            {/* Content section */}
            <div className="p-6 overflow-y-auto flex-1 bg-dark-surface/50 backdrop-blur-sm">
              <motion.h2
                id="product-modal-title"
                className="text-2xl font-display font-bold text-white tracking-tight"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                {product.name}
              </motion.h2>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="mt-3"
              >
                <p className="text-2xl font-bold bg-gradient-to-r from-accent to-accent-light bg-clip-text text-transparent inline-block">
                  {formatPrice(product.price)}
                </p>
              </motion.div>

              {product.description && (
                <motion.p
                  className="text-dark-muted text-sm mt-4 leading-relaxed"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  {product.description}
                </motion.p>
              )}
            </div>

            {/* Footer with close button */}
            <div className="p-4 border-t border-white/10 bg-dark-surface/80 backdrop-blur-sm">
              <motion.button
                type="button"
                onClick={onClose}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full h-12 rounded-xl bg-gradient-to-r from-primary via-accent to-secondary text-white text-sm font-semibold shadow-glow hover:shadow-lift transition-all duration-300"
              >
                Kapat
              </motion.button>
            </div>
          </motion.div>

          {/* Backdrop click area */}
          <button
            type="button"
            onClick={onClose}
            className="absolute inset-0 -z-10"
            aria-label="Kapat"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

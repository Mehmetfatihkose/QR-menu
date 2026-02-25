import { motion } from "framer-motion";
import { useState } from "react";
import type { Product } from "@/types";
import { formatPrice, truncate } from "@/utils/format";

const PLACEHOLDER_IMG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Crect fill='%231a1a24' width='80' height='80'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%23666' font-size='9' font-family='sans-serif'%3E🍽️%3C/text%3E%3C/svg%3E";

interface ProductCardProps {
  product: Product;
  onClick: () => void;
  index?: number;
}

const cardVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: i * 0.05,
      duration: 0.4,
      ease: [0.25, 0.46, 0.45, 0.94]
    },
  }),
  exit: { opacity: 0, scale: 0.95, transition: { duration: 0.2 } },
};

export default function ProductCard({ product, onClick, index = 0 }: ProductCardProps) {
  const imgSrc = product.image_url || PLACEHOLDER_IMG;
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.button
      type="button"
      onClick={onClick}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      custom={index}
      whileHover={{ y: -4, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="group w-full flex gap-4 p-4 text-left rounded-2xl border border-white/10 glass hover:border-white/20 transition-all duration-300 min-h-[90px] relative overflow-hidden"
    >
      {/* Gradient overlay on hover */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-primary/5 via-accent/5 to-secondary/5 opacity-0"
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      />

      {/* Image container with zoom effect */}
      <div className="relative flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden bg-dark-elevated ring-1 ring-white/5">
        <motion.img
          src={imgSrc}
          alt=""
          className="w-full h-full object-cover"
          animate={{ scale: isHovered ? 1.1 : 1 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        />
        {/* Shimmer effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
          initial={{ x: "-100%" }}
          animate={{ x: isHovered ? "100%" : "-100%" }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        />
      </div>

      <div className="flex-1 min-w-0 relative z-10">
        <h3 className="text-base font-display font-bold text-white truncate leading-tight mb-1">
          {product.name}
        </h3>
        {product.description && (
          <p className="text-[13px] text-dark-muted line-clamp-1 leading-snug mb-2">
            {truncate(product.description, 50)}
          </p>
        )}
        <div className="flex items-center gap-2">
          <motion.p
            className="text-base font-bold bg-gradient-to-r from-accent to-accent-light bg-clip-text text-transparent"
            animate={{ scale: isHovered ? 1.05 : 1 }}
            transition={{ duration: 0.2 }}
          >
            {formatPrice(product.price)}
          </motion.p>
          <motion.span
            className="text-xs text-dark-muted"
            animate={{ x: isHovered ? 3 : 0 }}
            transition={{ duration: 0.2 }}
          >
            →
          </motion.span>
        </div>
      </div>

      {/* Arrow icon */}
      <motion.span
        className="flex-shrink-0 self-center text-dark-muted"
        animate={{
          x: isHovered ? 4 : 0,
          opacity: isHovered ? 1 : 0.5
        }}
        transition={{ duration: 0.2 }}
        aria-hidden
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </motion.span>
    </motion.button>
  );
}

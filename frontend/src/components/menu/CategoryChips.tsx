import { motion } from "framer-motion";
import clsx from "clsx";
import type { Category } from "@/types";

interface CategoryChipsProps {
  categories: Category[];
  selectedId: number | null;
  onSelect: (id: number) => void;
}

export default function CategoryChips({
  categories,
  selectedId,
  onSelect,
}: CategoryChipsProps) {
  return (
    <div className="sticky top-[8.5rem] z-10 px-4 py-4 glass border-b border-white/10">
      <div className="max-w-2xl mx-auto">
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-thin">
          {categories.map((cat) => {
            const isSelected = selectedId === cat.id;
            return (
              <motion.button
                key={cat.id}
                type="button"
                onClick={() => onSelect(cat.id)}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className={clsx(
                  "relative flex-shrink-0 h-10 px-5 rounded-xl text-sm font-semibold transition-all duration-300",
                  isSelected
                    ? "text-white shadow-lift"
                    : "text-dark-muted hover:text-white hover:bg-white/5"
                )}
              >
                {isSelected && (
                  <motion.span
                    layoutId="category-pill"
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary via-accent to-secondary"
                    transition={{
                      type: "spring",
                      stiffness: 400,
                      damping: 30,
                      mass: 0.8
                    }}
                  />
                )}
                {isSelected && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary via-accent to-secondary blur-md opacity-40"
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  {isSelected && (
                    <motion.span
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: "spring", stiffness: 500, damping: 25 }}
                    >
                      ✨
                    </motion.span>
                  )}
                  {cat.name}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

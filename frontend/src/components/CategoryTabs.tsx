import { motion } from "framer-motion";
import type { Category } from "@/data/mock";

interface CategoryTabsProps {
    categories: Category[];
    activeCategory: string;
    onChange: (slug: string) => void;
}

export default function CategoryTabs({ categories, activeCategory, onChange }: CategoryTabsProps) {
    return (
        <div className="sticky top-[5rem] sm:top-[5.5rem] md:top-[9.5rem] z-30 bg-background py-3 sm:py-4 border-b border-warm-sand will-change-transform">
            <div className="max-w-7xl mx-auto px-2 sm:px-4 md:px-6 lg:px-8">
                <div className="flex gap-1.5 sm:gap-2 overflow-x-auto scrollbar-hide pb-2 -mx-2 px-2">
                    {categories.map((category) => (
                        <button
                            key={category.id}
                            onClick={() => onChange(category.slug)}
                            className="relative px-4 sm:px-5 md:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors min-h-[44px] flex items-center"
                        >
                            <span
                                className={`relative z-10 transition-colors ${activeCategory === category.slug
                                    ? "text-accent"
                                    : "text-text-secondary hover:text-text-primary"
                                    }`}
                            >
                                {category.name}
                            </span>

                            {activeCategory === category.slug && (
                                <motion.div
                                    layoutId="activeTab"
                                    className="absolute inset-0 bg-white rounded-xl sm:rounded-2xl shadow-soft border border-warm-sand"
                                    initial={false}
                                    transition={{
                                        type: "spring",
                                        stiffness: 400,
                                        damping: 25,
                                    }}
                                />
                            )}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}

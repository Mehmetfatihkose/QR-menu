import { motion, useScroll, useTransform } from "framer-motion";

export default function AppHeader() {
    const { scrollY } = useScroll();

    // Faster shrink header on scroll
    const headerHeight = useTransform(scrollY, [0, 50], [80, 64]);
    const logoScale = useTransform(scrollY, [0, 50], [1, 0.9]);

    return (
        <motion.header
            style={{ height: headerHeight }}
            className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-warm-sand will-change-transform"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-center">
                {/* Logo */}
                <motion.div style={{ scale: logoScale }} className="flex items-center gap-3">
                    <img
                        src="/logo.png"
                        alt="Hayal Köşesi Logo"
                        className="h-10 w-auto object-contain"
                    />
                </motion.div>
            </div>
        </motion.header>
    );
}

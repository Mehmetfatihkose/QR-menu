import { motion } from "framer-motion";
import { BUSINESS_NAME, BUSINESS_SLOGAN } from "@/data/mock";

export default function Hero() {
    return (
        <section className="relative pt-20 sm:pt-24 pb-12 sm:pb-16 overflow-hidden">
            {/* Gradient background */}
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-warm-beige/30" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="text-center"
                >
                    {/* Business name */}
                    <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-black text-text-primary mb-3 sm:mb-4 tracking-tight px-2">
                        {BUSINESS_NAME}
                    </h1>

                    {/* Slogan */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="text-xl sm:text-2xl md:text-3xl text-accent font-medium mb-8 sm:mb-12 tracking-wide px-2"
                    >
                        {BUSINESS_SLOGAN}
                    </motion.p>

                    {/* Slogan */}
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.6 }}
                        className="text-base sm:text-lg text-text-secondary font-medium tracking-widest uppercase px-2"
                    >
                        ✦ &nbsp;Her yudumda bir hikaye, her lokmada bir anı&nbsp; ✦
                    </motion.p>
                </motion.div>
            </div>
        </section>
    );
}

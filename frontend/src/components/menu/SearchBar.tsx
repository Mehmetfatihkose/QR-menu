import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export default function SearchBar({ value, onChange }: SearchBarProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className="sticky top-16 z-10 px-4 py-4 glass border-b border-white/10">
      <div className="max-w-2xl mx-auto relative">
        <label htmlFor="menu-search" className="sr-only">
          Ürün ara
        </label>

        {/* Animated glow ring on focus */}
        <AnimatePresence>
          {isFocused && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="absolute -inset-0.5 bg-gradient-to-r from-primary via-accent to-secondary rounded-xl blur-sm opacity-30"
            />
          )}
        </AnimatePresence>

        <div className="relative">
          <motion.span
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-dark-muted"
            animate={{ scale: isFocused ? 1.1 : 1, x: isFocused ? 2 : 0 }}
            transition={{ duration: 0.2 }}
            aria-hidden
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </motion.span>

          <input
            ref={inputRef}
            id="menu-search"
            type="search"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="Ürün ara…"
            className="w-full h-12 pl-12 pr-12 rounded-xl border border-white/10 bg-dark-elevated/80 backdrop-blur-sm text-white text-sm placeholder:text-dark-muted focus:border-primary/50 focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-300"
            autoComplete="off"
          />

          <AnimatePresence>
            {value.length > 0 && (
              <motion.button
                type="button"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => {
                  onChange("");
                  inputRef.current?.focus();
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg flex items-center justify-center text-dark-muted hover:text-white hover:bg-white/10 transition-all duration-200"
                aria-label="Temizle"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

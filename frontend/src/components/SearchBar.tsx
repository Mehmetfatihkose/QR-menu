interface SearchBarProps {
    value: string;
    onChange: (value: string) => void;
}

export default function SearchBar({ value, onChange }: SearchBarProps) {
    return (
        <div className="sticky top-16 sm:top-20 z-40 bg-background/95 backdrop-blur-md py-3 sm:py-4 border-b border-warm-sand">
            <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
                <div className="relative max-w-2xl mx-auto">
                    <input
                        type="text"
                        value={value}
                        onChange={(e) => onChange(e.target.value)}
                        placeholder="Ne arıyorsun?"
                        className="w-full pl-11 sm:pl-12 pr-4 py-3 sm:py-4 bg-white rounded-xl sm:rounded-2xl shadow-soft border border-warm-sand focus:ring-2 focus:ring-accent/20 focus:border-accent outline-none transition-all text-sm sm:text-base text-text-primary placeholder:text-text-muted min-h-[48px]"
                    />
                    <svg
                        className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                        />
                    </svg>
                </div>
            </div>
        </div>
    );
}

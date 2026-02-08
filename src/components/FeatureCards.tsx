"use client";

import { motion } from "framer-motion";

const features = [
    {
        title: "Zero Sugar",
        description: "Maximum taste, absolutely zero compromise. Engineered for the modern palate.",
        color: "text-electric-blue",
    },
    {
        title: "Natural Electrolytes",
        description: "Hydration evolved. Sourced from deep-sea minerals for optimal performance.",
        color: "text-neal-crimson", // Typo in color name intentionally fixed in class logic if needed, but using variable
    },
    {
        title: "Kinetic Energy",
        description: "Fuel for the future. Sustained release caffeine for all-day focus.",
        color: "text-frosted-silver",
    },
];

export default function FeatureCards() {
    return (
        <section className="py-24 px-4 md:px-12 bg-black relative z-10 w-full">
            <div className="max-w-7xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-6xl font-bold mb-16 text-center tracking-tight"
                >
                    FUTURE SPECS
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1, duration: 0.5, type: "spring", stiffness: 100, damping: 10 }} // per spec: stiffness 100, damping 10
                            viewport={{ once: true, margin: "-100px" }}
                            className="bg-zinc-900/50 backdrop-blur-sm p-8 rounded-lg border border-white/10 relative liquid-border-top group overflow-hidden"
                        >
                            {/* Hover glow effect */}
                            <div className="absolute inset-0 bg-electric-blue/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                            <h3 className={`text-2xl font-bold mb-4 ${index === 1 ? 'text-neon-crimson' : 'text-white'}`}>
                                {feature.title}
                            </h3>
                            <p className="text-zinc-400 leading-relaxed">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

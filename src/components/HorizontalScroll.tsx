"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

// Select specific frames for the "Anatomy" breakdown
const ANATOMY_FRAMES = [
    { src: "/assets/ezgif-frame-010.jpg", title: "Impact", desc: "Initial contact with surface tension." },
    { src: "/assets/ezgif-frame-045.jpg", title: "Dispersion", desc: "Uniform liquid distribution." },
    { src: "/assets/ezgif-frame-090.jpg", title: "Expansion", desc: "Maximum volumetric reach." },
    { src: "/assets/ezgif-frame-135.jpg", title: "Cohesion", desc: "Droplets maintaining spherical integrity." },
    { src: "/assets/ezgif-frame-180.jpg", title: "Resolution", desc: "Return to equilibrium." },
];

export default function HorizontalScroll() {
    const targetRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
    });

    const x = useTransform(scrollYProgress, [0, 1], ["1%", "-95%"]);

    return (
        <section ref={targetRef} className="relative h-[300vh] bg-zinc-900">
            <div className="sticky top-0 flex h-screen items-center overflow-hidden">
                <motion.div style={{ x }} className="flex gap-20 px-20">
                    <div className="flex-shrink-0 w-[30vw] flex flex-col justify-center">
                        <h2 className="text-8xl font-black text-white mb-8">THE<br />LAB</h2>
                        <p className="text-xl text-zinc-400 max-w-md">
                            Deconstructing the perfect splash.
                            Using high-speed photography to capture the physics of refreshment.
                        </p>
                    </div>

                    {ANATOMY_FRAMES.map((item, index) => (
                        <div key={index} className="group relative h-[70vh] w-[50vh] flex-shrink-0 overflow-hidden rounded-xl border border-white/10 bg-black/50">
                            <Image
                                src={item.src}
                                alt={item.title}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-8">
                                <div className="transform translate-y-4 transition-transform duration-500 group-hover:translate-y-0">
                                    <span className="text-electric-blue text-sm tracking-widest uppercase font-mono mb-2 block">Stage 0{index + 1}</span>
                                    <h3 className="text-3xl font-bold text-white mb-2">{item.title}</h3>
                                    <p className="text-zinc-400 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                                        {item.desc}
                                    </p>
                                </div>

                                {/* Floating Callout Pointer */}
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-neon-crimson rounded-full animate-pulse opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none shadow-[0_0_20px_var(--color-neon-crimson)]" />
                            </div>
                        </div>
                    ))}

                    <div className="flex-shrink-0 w-[20vw] flex items-center justify-center">
                        <span className="text-6xl text-white/10 font-black">END</span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

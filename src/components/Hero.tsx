"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import ScrubVideo from "./ScrubVideo";
import { HERO_FRAMES } from "@/lib/assets";

export default function Hero() {
    const { scrollYProgress } = useScroll();

    // Loop video frames (duplicate frames to play twice)
    const doubledFrames = [...HERO_FRAMES, ...HERO_FRAMES];

    // Text animations aligned with extended scroll range (0 to 0.4)
    const scale = useTransform(scrollYProgress, [0, 0.4], [1, 1.5]);
    const opacity = useTransform(scrollYProgress, [0.2, 0.4], [1, 0]);
    const y = useTransform(scrollYProgress, [0, 0.4], [0, -50]);

    return (
        <section className="relative h-[500vh] w-full">
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                {/* Video Background */}
                <ScrubVideo frames={doubledFrames} scrollEnd={0.4} />

                {/* Text Overlay */}
                <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                    <motion.h1
                        style={{ scale, opacity, y }}
                        className="text-[12vw] font-black leading-none text-transparent text-stroke tracking-tighter text-center"
                    >
                        REFRESH
                        <br />
                        REIMAGINED
                    </motion.h1>
                </div>
            </div>
        </section>
    );
}

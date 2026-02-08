"use client";

import { motion } from "framer-motion";

export default function Footer() {
    return (
        <footer className="relative bg-black pt-32 pb-12 overflow-hidden border-t border-white/10">

            {/* Animated Wave */}
            <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0]">
                <svg className="relative block w-[calc(100%+1.3px)] h-[100px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
                    <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
                        className="fill-zinc-900 opacity-50 animate-pulse"></path>
                </svg>
            </div>

            <div className="container mx-auto px-8 relative z-10 flex flex-col md:flex-row justify-between items-end">
                <div>
                    <h2 className="text-[10vw] font-black text-white/10 leading-none">NEXGEN</h2>
                </div>
                <div className="text-right">
                    <p className="text-zinc-500 font-mono text-sm">
                        © 2026 NEXGEN BEV. ALL RIGHTS RESERVED.
                    </p>
                </div>
            </div>
        </footer>
    );
}

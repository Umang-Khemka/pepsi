"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const navItems = [
    { name: "Experience", href: "/" },
    { name: "The Lab", href: "/lab" },
    { name: "Flavors", href: "#" }, // Placeholder
    { name: "Sustainability", href: "#" }, // Placeholder
];

export default function Navbar() {
    return (
        <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-8 py-6 backdrop-blur-md bg-black/10 border-b border-white/5">
            <Link href="/" className="text-2xl font-black text-white tracking-tighter">
                NEXGEN<span className="text-electric-blue">.</span>
            </Link>

            <ul className="flex gap-8">
                {navItems.map((item) => (
                    <li key={item.name} className="relative group">
                        <Link href={item.href} className="relative z-10 text-sm font-medium text-white/80 hover:text-white transition-colors py-2 px-4 block">
                            {item.name}
                        </Link>

                        {/* Liquid Drop Hover Effect */}
                        <span className="absolute left-1/2 -top-2 -translate-x-1/2 w-3 h-3 bg-electric-blue rounded-full opacity-0 group-hover:opacity-100 group-hover:top-0 transition-all duration-300 ease-in-out pointer-events-none" />

                        {/* Expand Effect (optional, keeps it simple or adds complexity) */}
                        {/* Using a pseudo-element approach for "expanding into background" is complex with just tailwind classes, 
                using a motion div for the background fill on hover */}
                        <motion.div
                            layoutId="nav-hover"
                            className="absolute inset-0 bg-blue-600/20 rounded-lg -z-0 opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-300"
                            initial={false}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        />
                    </li>
                ))}
            </ul>

            <button className="hidden md:block px-6 py-2 rounded-full border border-white/20 text-white text-sm hover:bg-white hover:text-black transition-colors font-medium">
                Pre-order
            </button>
        </nav>
    );
}

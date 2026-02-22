"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { usePathname } from "next/navigation"

export function PitchDeckFAB() {
    const pathname = usePathname();

    // Hide FAB on pitch pages
    if (pathname.startsWith("/pitch")) {
        return null;
    }

    return (
        <div className="fixed bottom-8 right-8 z-[60] group pointer-events-auto">
            <Link href="/pitch">
                <motion.div
                    whileHover={{ scale: 1.05, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-primary hover:bg-primary-dark text-eco-foreground px-6 py-4 rounded-full shadow-[0_20px_40px_-10px_rgba(5,150,105,0.4)] flex items-center gap-3 font-black transition-all border-2 border-white/20 backdrop-blur-sm"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 0 0 6 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0 1 18 16.5h-2.25m-7.5 0h7.5m-7.5 0-1 3m8.5-3 1 3m0 0h.5m-1.5 0h-10.5m.5 0-1.5 0H2" />
                    </svg>
                    <span>Pitch Deck</span>
                </motion.div>
            </Link>
        </div>
    )
}

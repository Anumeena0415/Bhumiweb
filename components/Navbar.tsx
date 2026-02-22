"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { Logo } from "./Logo"
import { Button } from "./Button"
import { NAV_LINKS } from "@/constants"
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline"
import { cn } from "@/lib/utils"
import { AnimatePresence } from "framer-motion"

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20)
        }
        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    return (
        <header
            className={cn(
                "fixed top-0 w-full z-50 transition-all duration-500",
                scrolled ? "py-3" : "py-6"
            )}
        >
            <div className={cn(
                "container mx-auto px-4 md:px-6",
                scrolled ? "glass rounded-full shadow-lg max-w-6xl py-3" : ""
            )}>
                <nav className="flex items-center justify-between">
                    <Logo />

                    {/* Desktop Nav */}
                    <ul className="hidden lg:flex items-center gap-10">
                        {NAV_LINKS.map((link) => (
                            <li key={link.name}>
                                <Link
                                    href={link.href}
                                    className="text-sm font-bold text-eco-foreground/70 hover:text-primary transition-all hover:translate-y-[-2px] block relative group"
                                >
                                    {link.name}
                                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full" />
                                </Link>
                            </li>
                        ))}
                    </ul>

                    <div className="hidden lg:block">
                        <Link href="/pitch">
                            <Button size="sm" className="rounded-full flex items-center gap-2">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 0 0 6 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0 1 18 16.5h-2.25m-7.5 0h7.5m-7.5 0-1 3m8.5-3 1 3m0 0h.5m-1.5 0h-10.5m.5 0-1.5 0H2" />
                                </svg>
                                Pitch Deck
                            </Button>
                        </Link>
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        className="lg:hidden text-primary p-2 glass rounded-xl"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <XMarkIcon className="w-7 h-7" /> : <Bars3Icon className="w-7 h-7" />}
                    </button>
                </nav>
            </div>

            {/* Mobile Menu Backdrop */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsOpen(false)}
                        className="fixed inset-0 bg-eco-foreground/60 backdrop-blur-sm z-40 lg:hidden"
                    />
                )}
            </AnimatePresence>

            {/* Mobile Menu Content */}
            <div
                className={cn(
                    "lg:hidden absolute top-[calc(100%+1rem)] left-4 right-4 bg-white/95 backdrop-blur-3xl rounded-[32px] shadow-2xl transition-all duration-500 overflow-hidden z-50 border border-white/50",
                    isOpen ? "max-h-[600px] opacity-100 p-8 transform translate-y-0" : "max-h-0 opacity-0 p-0 transform -translate-y-4 pointer-events-none"
                )}
            >
                <ul className="flex flex-col gap-6">
                    {NAV_LINKS.map((link, i) => (
                        <motion.li
                            key={link.name}
                            initial={{ x: -20, opacity: 0 }}
                            animate={isOpen ? { x: 0, opacity: 1 } : {}}
                            transition={{ delay: i * 0.05 }}
                        >
                            <Link
                                href={link.href}
                                className="text-xl font-black text-eco-foreground hover:text-primary transition-colors flex items-center justify-between group"
                                onClick={() => setIsOpen(false)}
                            >
                                {link.name}
                                <div className="w-8 h-8 rounded-full bg-primary/10 group-hover:bg-primary group-hover:text-eco-foreground flex items-center justify-center transition-all">
                                    →
                                </div>
                            </Link>
                        </motion.li>
                    ))}
                    <li className="mt-6 pt-6 border-t border-primary/10">
                        <Link href="/pitch" onClick={() => setIsOpen(false)}>
                            <Button className="w-full py-5 text-xl flex items-center justify-center gap-3">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 0 0 6 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0 1 18 16.5h-2.25m-7.5 0h7.5m-7.5 0-1 3m8.5-3 1 3m0 0h.5m-1.5 0h-10.5m.5 0-1.5 0H2" />
                                </svg>
                                Pitch Deck
                            </Button>
                        </Link>
                    </li>
                </ul>
            </div>
        </header>
    )
}

import { Logo } from "./Logo"
import { NAV_LINKS, SITE_CONFIG } from "@/constants"
import Link from "next/link"

export function Footer() {
    return (
        <footer className="bg-eco-foreground text-white pt-20 pb-10">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    <div className="col-span-1 md:col-span-1 lg:col-span-1">
                        <p className="text-primary-light/70 text-sm leading-relaxed max-w-xs">
                            {SITE_CONFIG.description}
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold text-lg mb-6">Quick Links</h4>
                        <ul className="flex flex-col gap-4">
                            {NAV_LINKS.slice(0, 4).map((link) => (
                                <li key={link.name}>
                                    <Link href={link.href} className="text-primary-light/60 hover:text-white transition-colors">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-lg mb-6">Resources</h4>
                        <ul className="flex flex-col gap-4">
                            {NAV_LINKS.slice(4).map((link) => (
                                <li key={link.name}>
                                    <Link href={link.href} className="text-primary-light/60 hover:text-white transition-colors">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="flex flex-col items-start md:items-end lg:items-end">
                        <Logo className="brightness-0 invert scale-125 origin-left md:origin-right" />
                        <p className="text-primary-light/40 text-[10px] mt-4 font-bold tracking-widest uppercase">
                            Empowering Sustainable Future
                        </p>
                    </div>
                </div>

                <div className="border-t border-primary-dark pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-primary-light/40 text-xs text-center md:text-left">
                    <p>© {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.</p>

                    <div className="flex gap-6">
                        <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}

import Link from "next/link"
import { cn } from "@/lib/utils"
import Image from "next/image"

export function Logo({ className }: { className?: string }) {
    return (
        <Link href="#home" className={cn("flex items-center gap-3 group", className)}>
            <div className="relative w-10 h-10 transform group-hover:scale-110 transition-all duration-500">
                <Image
                    src="/LOGO.png"
                    alt="BHUMICRED Logo"
                    fill
                    className="object-contain"
                    priority
                />
            </div>
            <div className="flex flex-col leading-none">
                <span className="text-2xl font-black tracking-tight text-eco-foreground group-hover:text-primary transition-colors">
                    BHUMI<span className="text-primary group-hover:text-primary-dark">CRED</span>
                </span>
                <span className="text-[10px] font-bold tracking-widest text-primary-dark uppercase">
                    Climate Fintech
                </span>
            </div>
        </Link>
    )
}

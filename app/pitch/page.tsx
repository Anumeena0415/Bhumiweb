import Link from "next/link";
import { XMarkIcon } from "@heroicons/react/24/outline";

export default function PitchPage() {
    return (
        <div className="h-screen w-screen bg-white overflow-hidden relative">
            {/* Floating Back/Close Button */}
            <Link
                href="/"
                className="fixed top-6 left-6 z-[100] bg-white/90 hover:bg-white text-eco-foreground px-5 py-3 rounded-full shadow-2xl transition-all duration-300 flex items-center gap-2 font-black hover:scale-105 active:scale-95 border border-eco-foreground/10 backdrop-blur-md"
            >
                <XMarkIcon className="w-6 h-6" />
                <span className="hidden md:inline">Exit Pitch Deck</span>
            </Link>

            <iframe
                src="/pitch-deck/index.html"
                className="w-full h-full border-none shadow-none"
                title="BhumiCred Pitch Deck"
            />
        </div>
    )
}

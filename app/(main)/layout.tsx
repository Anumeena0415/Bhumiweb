import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PitchDeckFAB } from "@/components/PitchDeckFAB";

export default function MainLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <>
            {/* Global Video Background */}
            <div className="fixed inset-0 w-full h-full -z-50 overflow-hidden pointer-events-none">
                <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="absolute w-full h-full object-cover opacity-50 scale-105"
                >
                    <source src="/bg.mp4" type="video/mp4" />
                </video>
                {/* Brand-filtered overlay for readability */}
                <div className="absolute inset-0 bg-eco-background/60 backdrop-blur-[1px]" />
                <div className="absolute inset-0 bg-gradient-to-b from-eco-background/0 via-eco-background/20 to-eco-background/80" />
            </div>

            <Navbar />
            <main className="relative z-10">
                {children}
            </main>
            <PitchDeckFAB />
            <Footer />
        </>
    );
}

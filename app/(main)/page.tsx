import Hero from "@/sections/Hero";
import About from "@/sections/About";
import HowItWorks from "@/sections/HowItWorks";
import ValueProps from "@/sections/ValueProps";
import Features from "@/sections/Features";
import TokenSystem from "@/sections/TokenSystem";
import Impact from "@/sections/Impact";
import Registration from "@/sections/Registration";
import FAQ from "@/sections/FAQ";
import Contact from "@/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <HowItWorks />
      <ValueProps />
      <Features />
      <TokenSystem />
      <Impact />
      <Registration />
      <FAQ />
      <Contact />

      {/* Visual Divider / Branding */}
      <div className="py-24 bg-white text-center overflow-hidden">
        <div className="text-eco-foreground/5 font-black text-5xl md:text-9xl italic pointer-events-none select-none whitespace-nowrap animate-[marquee_20s_linear_infinite]">
          BHUMICRED • CLIMATE FINTECH • BHUMICRED • CLIMATE FINTECH • BHUMICRED • CLIMATE FINTECH
        </div>
      </div>
    </>
  );
}

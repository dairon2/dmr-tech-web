import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/sections/HeroSection";
import ServicesSection from "@/components/sections/ServicesSection";
import ProcessSection from "@/components/sections/ProcessSection";
import CasesSection from "@/components/sections/CasesSection";
import FAQSection from "@/components/sections/FAQSection";
import CTASection from "@/components/sections/CTASection";

export default function Home() {
    return (
        <>
            <Header />
            <main>
                <HeroSection />
                <ServicesSection />
                <ProcessSection />
                <CasesSection />
                <FAQSection />
                <CTASection />
            </main>
            <Footer />
        </>
    );
}

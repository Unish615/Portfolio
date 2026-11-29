import { BackgroundEffects } from "@/components/BackgroundEffects";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { EducationSection } from "@/components/EducationSection";
import { CapabilitiesSection } from "@/components/CapabilitiesSection";
import { TechStackSection } from "@/components/TechStackSection";
import { DeployedProjectsSection } from "@/components/DeployedProjectsSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-200">
      {/* Background dot grid and ambient lighting */}
      <BackgroundEffects />

      {/* Sticky navigation bar with theme toggle & CV download */}
      <Navbar />

      {/* Core sections */}
      <div className="flex flex-col gap-6 sm:gap-12">
        <HeroSection />
        <AboutSection />
        <EducationSection />
        <CapabilitiesSection />
        <TechStackSection />
        <DeployedProjectsSection />
        <ContactSection />
      </div>

      {/* Footer */}
      <Footer />
    </main>
  );
}

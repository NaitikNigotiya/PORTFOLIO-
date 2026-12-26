import { Footer } from '@/components/layout/Footer';
import { FramedShell } from '@/components/layout/FramedGrid';
import { HeaderNav } from '@/components/layout/HeaderNav';
import { MonographMotion } from '@/components/motion/MonographMotion';
import { SmoothScrollProvider } from '@/components/motion/SmoothScrollContext';
import { AboutSection } from '@/components/sections/AboutSection';
import { CapabilitiesSection } from '@/components/sections/CapabilitiesSection';
import { CertificatesSection } from '@/components/sections/CertificatesSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { HeroSection } from '@/components/sections/HeroSection';
import { ProcessSection } from '@/components/sections/ProcessSection';
import { WorksSection } from '@/components/sections/WorksSection';

export default function HomePage() {
  return (
    <SmoothScrollProvider>
      <FramedShell>
        {/* Full-bleed Santalarch Masthead directly above the sticky ruler header */}
        <div className="w-full overflow-hidden px-2 pt-1 sm:px-3">
          <div className="w-full text-center text-[clamp(4.6rem,26.2vw,25rem)] font-medium leading-[0.8] tracking-[-0.06em] uppercase select-none">
            NAITIK
          </div>
        </div>

        <HeaderNav />

        <MonographMotion>
          <main>
            <HeroSection />
            <AboutSection />
            <WorksSection />
            <CapabilitiesSection />
            <ProcessSection />
            <CertificatesSection />
            <ContactSection />
          </main>
        </MonographMotion>

        <Footer />
      </FramedShell>
    </SmoothScrollProvider>
  );
}

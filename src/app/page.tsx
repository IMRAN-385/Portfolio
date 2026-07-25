"use client";

import { useCallback, useState } from "react";
import AboutSection from "@/components/premium/AboutSection";
import BentoGrid from "@/components/premium/BentoGrid";
import Capabilities from "@/components/premium/Capabilities";
import ContactSection from "@/components/premium/ContactSection";
import CustomCursor from "@/components/premium/CustomCursor";
import Preloader from "@/components/premium/Preloader";
import PremiumFooter from "@/components/premium/PremiumFooter";
import PremiumHero from "@/components/premium/PremiumHero";
import PremiumNavbar from "@/components/premium/PremiumNavbar";
import SmoothScroll from "@/components/premium/SmoothScroll";
import WorkStack from "@/components/premium/WorkStack";

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  const handlePreloaderComplete = useCallback(() => {
    setLoaded(true);
  }, []);

  return (
    <SmoothScroll>
      <CustomCursor />

      {!loaded && <Preloader onComplete={handlePreloaderComplete} />}

      <div className={loaded ? "premium-site is-loaded" : "premium-site"}>
        <PremiumNavbar />

        <main>
          <PremiumHero />
          <BentoGrid />
          <WorkStack />
          <Capabilities />
          <AboutSection />
          <ContactSection />
        </main>

        <PremiumFooter />
      </div>
    </SmoothScroll>
  );
}
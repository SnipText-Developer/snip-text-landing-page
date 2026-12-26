import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Header from "pages/shared/header/Header";
import Footer from "pages/shared/footer/Footer";
import HeroSection from "./hero/HeroSection";
import ProblemSection from "./problem/ProblemSection";
import FeaturesSection from "./features/FeaturesSection";
import UseCasesSection from "./use-cases/UseCasesSection";
import FinalCta from "./final-cta/FinalCta";

export default function HomePage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const frame = requestAnimationFrame(() => {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    });
    return () => cancelAnimationFrame(frame);
  }, [hash]);

  return (
    <div className="App" id="home">
      <Header />
      <main>
        <HeroSection />
        <ProblemSection />
        <FeaturesSection />
        <UseCasesSection />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}

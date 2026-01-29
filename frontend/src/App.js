import React from "react";
import "@/App.css";
import ParticleBackground from "./components/ParticleBackground";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import ImpactStats from "./components/ImpactStats";
import HowItWorks from "./components/HowItWorks";
import BenefitSection from "./components/BenefitSection";
import CTASection from "./components/CTASection";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="App">
      <ParticleBackground />
      <div className="relative z-10">
        <Header />
        <HeroSection />
        <ImpactStats />
        <HowItWorks />
        <BenefitSection />
        <CTASection />
        <Footer />
      </div>
    </div>
  );
}

export default App;

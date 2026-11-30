"use client";

import { Navbar, Hero, Feature, HowItWorks, LearningMaterials, Testimonials, Faqs, CtaBanner } from "@/components";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Feature />
        <HowItWorks />
        <LearningMaterials />
        <Testimonials />
        <Faqs />
        <CtaBanner />
      </main>
    </>
  );
}

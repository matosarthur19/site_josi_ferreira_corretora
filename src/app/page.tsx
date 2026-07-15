import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import Stats from "@/components/home/Stats";
import Differentials from "@/components/home/Differentials";
import FeaturedProperties from "@/components/home/FeaturedProperties";
import About from "@/components/home/About";
import HowItWorks from "@/components/home/HowItWorks";
import Testimonials from "@/components/home/Testimonials";
import FinalCta from "@/components/home/FinalCta";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Differentials />
      <FeaturedProperties />
      <About />
      <HowItWorks />
      <Testimonials />
      <FinalCta />
    </>
  );
}

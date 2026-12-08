import { BrandIntroduction } from "@/components/sections/BrandIntroduction";
import { ContactSection } from "@/components/sections/ContactSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <BrandIntroduction />
      <ServicesSection />
      <TestimonialsSection />
      <ContactSection />
    </>
  );
}
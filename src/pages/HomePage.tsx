import { Hero } from '@/sections/Hero';
import { TwoPaths } from '@/sections/TwoPaths';
import { FeatureShowcase } from '@/sections/FeatureShowcase';
import { Subjects } from '@/sections/Subjects';
import { HowItWorks } from '@/sections/HowItWorks';
import { DashboardPreviewSection } from '@/sections/DashboardPreviewSection';
import { ClassroomSection } from '@/sections/ClassroomSection';
import { About } from '@/sections/About';
import { Testimonials } from '@/sections/Testimonials';
import { CtaBand } from '@/sections/CtaBand';

export function HomePage() {
  return (
    <>
      <Hero />
      <TwoPaths />
      <FeatureShowcase />
      <Subjects />
      <ClassroomSection />
      <HowItWorks />
      <DashboardPreviewSection />
      <About />
      <Testimonials />
      <CtaBand />
    </>
  );
}

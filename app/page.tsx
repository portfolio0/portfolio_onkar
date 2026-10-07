import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Experience } from '@/components/sections/Experience';
import { FeaturedWork } from '@/components/sections/FeaturedWork';
import { Skills } from '@/components/sections/Skills';
import { CTA } from '@/components/sections/CTA';

export default function HomePage() {
  return (
    <div className="flex flex-col w-full">
      <Hero />
      <About />
      <Experience />
      <FeaturedWork />
      <Skills />
      <CTA />
    </div>
  );
}

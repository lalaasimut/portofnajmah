import { Hero } from '@/components/landing/hero';
import { About } from '@/components/landing/about';
import { Projects } from '@/components/landing/projects';
import { Awards } from '@/components/landing/awards';
import { Contact } from '@/components/landing/contact';

export default function Home() {
  return (
    <main className="relative">
      <Hero />
      <About />
      <Projects />
      <Awards />
      <Contact />
    </main>
  );
}
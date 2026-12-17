import { useEffect } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { Hero } from '../components/hero/Hero';
import { SelectedWork } from '../components/work/SelectedWork';
import { WhyMe } from '../components/why/WhyMe';
import { Process } from '../components/sections/Process';
import { AIWorkflow } from '../components/sections/AIWorkflow';
import { Contact } from '../components/sections/Contact';
import { Footer } from '../components/layout/Footer';

export function Home() {
  const { state } = useLocation();
  const [params] = useSearchParams();
  const target = (state as { scrollTo?: string } | null)?.scrollTo ?? params.get('s');

  useEffect(() => {
    document.title = 'Fizra Yaser — UI/UX Designer & UX Researcher';
    if (!target) return;
    const t = window.setTimeout(() => {
      document.getElementById(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 900); // after the route curtain lifts
    return () => window.clearTimeout(t);
  }, [target]);

  return (
    <main id="main" tabIndex={-1}>
      <Hero />
      <WhyMe />
      <AIWorkflow />
      <SelectedWork />
      <Process />
      <Contact />
      <Footer />
    </main>
  );
}

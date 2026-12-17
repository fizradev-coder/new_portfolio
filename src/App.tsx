import { HashRouter, MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import { Ambient } from './components/layout/Ambient';
import { Nav } from './components/layout/Nav';
import { ScrollProgress } from './components/layout/ScrollProgress';
import { PageShell } from './components/layout/PageShell';
import { Home } from './pages/Home';
import { CaseStudy } from './pages/CaseStudy';
import { NotFound } from './pages/NotFound';
import { useSmoothScroll } from './hooks/useSmoothScroll';

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait" initial={false}>
      <PageShell key={location.pathname}>
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/work/:slug" element={<CaseStudy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </PageShell>
    </AnimatePresence>
  );
}

/**
 * HashRouter keeps deployment trivial (no server rewrites needed).
 * Prefer clean URLs? Swap for BrowserRouter and add an SPA fallback on your host.
 */
const Router = import.meta.env.VITE_MEMORY_ROUTER ? MemoryRouter : HashRouter;

export default function App() {
  useSmoothScroll();
  return (
    <Router>
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus(); }}>Skip to content</a>
      <Ambient />
      <ScrollProgress />
      <Nav />
      <AnimatedRoutes />
    </Router>
  );
}

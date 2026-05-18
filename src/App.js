import { Suspense, lazy } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';

const ParticleField = lazy(() => import('./components/ParticleField'));

export default function App() {
  return (
    <div className="noise relative bg-bg min-h-screen">
      <Suspense fallback={null}>
        <ParticleField />
      </Suspense>
      <div className="fixed inset-0 pointer-events-none z-0" style={{background:'radial-gradient(ellipse at 20% 50%, rgba(124,58,237,0.06) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(6,182,212,0.05) 0%, transparent 60%)'}} />
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </div>
    </div>
  );
}

import { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import ThreeCanvas from './components/ThreeCanvas';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Services from './sections/Services';
import Projects from './sections/Projects';
import Contact from './sections/Contact';
import Footer from './components/Footer';

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <ThemeProvider>
      {/* Visual Loader Overlay */}
      {loading && <Loader onComplete={() => setLoading(false)} />}

      {/* Only render background 3D WebGL and portfolio once loader finishes */}
      {!loading && (
        <div className="relative min-h-screen text-dark-text dark:text-dark-text transition-colors duration-500 selection:bg-primary/30 selection:text-white animate-fade-in">

          {/* Three.js Interactive Star Particle Background */}
          <ThreeCanvas />

          {/* Header Navigation links */}
          <Navbar />

          {/* Main Portfolio Sections */}
          <main className="relative z-10">
            <Hero />
            <About />
            <Skills />
            <Services />
            <Projects />
            <Contact />
          </main>

          {/* Footer stats and links */}
          <Footer />

          {/* Custom responsive light/dark overrides for tailwind sections */}
          <style>{`
            /* Overwrites for Light mode components */
            .light .text-dark-text {
              color: #0f172a !important;
            }
            .light .text-dark-text\\/80 {
              color: #1e293b !important;
            }
            .light .text-dark-text\\/75 {
              color: #334155 !important;
            }
            .light .text-dark-text\\/70 {
              color: #334155 !important;
            }
            .light .text-dark-text\\/60 {
              color: #475569 !important;
            }
            .light .text-dark-text\\/50 {
              color: #64748b !important;
            }
            .light .text-dark-text\\/45 {
              color: #64748b !important;
            }
            .light .text-dark-text\\/40 {
              color: #64748b !important;
            }
            .light .text-dark-text\\/30 {
              color: #94a3b8 !important;
            }
            
            .light .bg-dark-bg {
              background-color: #f8fafc !important;
            }
            .light .bg-dark-card {
              background-color: #ffffff !important;
            }
            .light .bg-dark-card\\/20 {
              background-color: rgba(255, 255, 255, 0.4) !important;
            }
            .light .bg-dark-card\\/30 {
              background-color: rgba(255, 255, 255, 0.6) !important;
            }
            .light .bg-dark-card\\/40 {
              background-color: rgba(255, 255, 255, 0.7) !important;
            }
            .light .bg-dark-bg\\/40 {
              background-color: rgba(241, 245, 249, 0.8) !important;
            }
            .light .bg-dark-bg\\/60 {
              background-color: #f1f5f9 !important;
            }
            .light .bg-dark-card\\/95 {
              background-color: rgba(255, 255, 255, 0.95) !important;
            }

            .light .border-dark-border {
              border-color: #cbd5e1 !important;
            }
            .light .border-dark-border\\/40 {
              border-color: rgba(203, 213, 225, 0.4) !important;
            }
            .light .border-dark-border\\/60 {
              border-color: rgba(203, 213, 225, 0.6) !important;
            }
            .light .border-dark-border\\/80 {
              border-color: rgba(203, 213, 225, 0.8) !important;
            }
            .light .border-dark-border\\/20 {
              border-color: rgba(203, 213, 225, 0.2) !important;
            }
            
            /* Custom cursor overrides for light mode */
            .light .border-primary\\/60 {
              border-color: rgba(14, 165, 233, 0.6) !important;
            }
          `}</style>

        </div>
      )}
    </ThemeProvider>
  );
}

export default App;

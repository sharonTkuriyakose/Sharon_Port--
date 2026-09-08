import { useState, useEffect } from 'react';
import { portfolioData } from '../data/portfolioData';

const Loader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      current += 1;
      setProgress(current);

      if (current >= 100) {
        clearInterval(interval);
        
        // Brief pause at 100% for smooth transition
        setTimeout(() => {
          setIsDone(true);
        }, 200);

        // Notify parent to unmount
        setTimeout(() => {
          if (onComplete) onComplete();
        }, 900);
      }
    }, 16); // 16ms per increment = 1.6s smooth, exact sequential count

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[100] h-[100dvh] w-screen flex flex-col justify-between bg-[#030406] text-white px-8 md:px-16 lg:px-24 py-12 transition-all duration-700 ease-[cubic-bezier(0.77,0,0.175,1)] select-none overflow-hidden ${
        isDone ? '-translate-y-full opacity-0' : 'translate-y-0 opacity-100'
      }`}
    >
      {/* Top Header: Matching Navbar branding */}
      <div className="w-full flex items-center justify-between">
        <div className="text-lg font-bold tracking-widest text-white flex items-center gap-2 font-sans">
          SHARON<span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
        </div>
        <div className="text-[11px] font-mono tracking-widest text-[#94a3b8]/70 uppercase">
          // 2025 PORTFOLIO
        </div>
      </div>

      {/* Center Hero-Matching Headline & Progress Bar */}
      <div className="w-full max-w-2xl mx-auto flex flex-col items-start justify-center my-auto">
        
        {/* Section Tag */}
        <span className="text-xs font-mono tracking-widest text-primary uppercase font-bold mb-3 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          // INITIALIZING
        </span>

        {/* Big Bold Headline matching Hero section */}
        <h1 className="text-4xl min-[400px]:text-5xl sm:text-6xl md:text-7xl font-black tracking-tight text-white uppercase leading-none mb-1">
          SHARON
        </h1>
        <h1 className="text-4xl min-[400px]:text-5xl sm:text-6xl md:text-7xl font-black tracking-tight text-white uppercase leading-none mb-3">
          KURIYAKOSE
        </h1>

        {/* Subtitle */}
        <p className="text-xs sm:text-sm font-mono tracking-widest text-primary uppercase font-bold mb-8">
          {portfolioData.personal.title}
        </p>

        {/* Progress Slider (Matching the Skills progress sliders in Skills.jsx) */}
        <div className="w-full space-y-3">
          <div className="flex justify-between items-center text-xs font-mono tracking-wider text-[#94a3b8]">
            <span className="uppercase tracking-widest text-[11px]">Loading Experience...</span>
            <span className="text-primary font-bold tabular-nums text-sm">{progress}%</span>
          </div>

          <div className="w-full h-1.5 bg-dark-border rounded-full overflow-hidden relative">
            <div
              className="h-full bg-primary rounded-full transition-all duration-75 ease-out relative shadow-[0_0_12px_rgba(56,189,248,0.8)]"
              style={{ width: `${progress}%` }}
            >
              {/* Glowing node at tip matching slider style */}
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-white shadow-[0_0_6px_#fff]" />
            </div>
          </div>
        </div>

      </div>

      {/* Bottom Footer: Matching bottom metadata across Hero & About */}
      <div className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[10px] sm:text-[11px] font-mono text-[#94a3b8]/60 uppercase tracking-widest border-t border-dark-border/40 pt-6">
        <div>
          <span>{portfolioData.personal.location}</span>
        </div>
        <div>
          <span>Batch 2023 - 2027 // Full Stack MERN</span>
        </div>
      </div>

    </div>
  );
};

export default Loader;

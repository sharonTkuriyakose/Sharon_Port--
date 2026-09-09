import { useEffect, useRef } from 'react';

const Loader = ({ onComplete }) => {
  const containerRef = useRef(null);
  const strokeRef = useRef(null);
  const fillRef = useRef(null);
  const barRef = useRef(null);
  const statusRef = useRef(null);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    let count = 0;
    const target = 100;
    let animId;
    let lastTime = performance.now();
    const interval = 12; // 12ms per number = ~1.2s total smooth uninterrupted count

    const updateCount = (now) => {
      const delta = now - lastTime;

      if (delta >= interval) {
        const steps = Math.max(1, Math.floor(delta / interval));
        count = Math.min(target, count + steps);
        lastTime = now - (delta % interval);

        // Direct DOM mutations: zero React state delays, 100% smooth 60fps/120fps
        if (strokeRef.current) {
          strokeRef.current.textContent = `${count}%`;
        }
        if (fillRef.current) {
          fillRef.current.textContent = `${count}%`;
          fillRef.current.style.clipPath = `inset(0 0 ${100 - count}% 0)`;
        }
        if (barRef.current) {
          barRef.current.style.width = `${count}%`;
        }
        if (statusRef.current) {
          if (count < 25) {
            statusRef.current.textContent = '// INITIALIZING CORE MODULES';
          } else if (count < 55) {
            statusRef.current.textContent = '// ESTABLISHING 3D SPATIAL CANVAS';
          } else if (count < 85) {
            statusRef.current.textContent = '// LOADING MERN PORTFOLIO ASSETS';
          } else if (count < 100) {
            statusRef.current.textContent = '// FINALIZING SHADERS & STYLES';
          } else {
            statusRef.current.textContent = '// EXPERIENCE READY';
          }
        }
      }

      if (count < target) {
        animId = requestAnimationFrame(updateCount);
      } else {
        // Smooth fade out
        setTimeout(() => {
          if (containerRef.current) {
            containerRef.current.style.opacity = '0';
            containerRef.current.style.transform = 'scale(0.98)';
            containerRef.current.style.pointerEvents = 'none';
          }
        }, 140);

        // Notify parent
        setTimeout(() => {
          if (onCompleteRef.current) {
            onCompleteRef.current();
          }
        }, 620);
      }
    };

    animId = requestAnimationFrame(updateCount);

    return () => {
      if (animId) cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] h-[100dvh] w-screen flex flex-col justify-between bg-[#121214] text-white px-6 sm:px-12 md:px-16 py-8 sm:py-10 select-none overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.77,0,0.175,1)] opacity-100 scale-100"
    >
      {/* Subtle Grain / Film Noise Texture Overlay matching the reference */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.22] mix-blend-overlay z-0"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }}
      />

      {/* Decorative Viewport Corner Brackets */}
      <div className="absolute top-4 left-4 sm:top-6 sm:left-6 w-3 h-3 border-t border-l border-white/25 pointer-events-none" />
      <div className="absolute top-4 right-4 sm:top-6 sm:right-6 w-3 h-3 border-t border-r border-white/25 pointer-events-none" />
      <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 w-3 h-3 border-b border-l border-white/25 pointer-events-none" />
      <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 w-3 h-3 border-b border-r border-white/25 pointer-events-none" />

      {/* Top Header: Repeated "LOADING" labels across full width */}
      <div className="relative z-10 w-full flex justify-between items-center text-[10px] sm:text-xs font-sans tracking-[0.25em] sm:tracking-[0.35em] text-white/75 uppercase font-medium">
        <span>LOADING</span>
        <span>LOADING</span>
        <span className="hidden min-[480px]:inline">LOADING</span>
        <span className="hidden md:inline">LOADING</span>
        <span>LOADING</span>
      </div>

      {/* Center: Percentage Number with Straight Font, Smooth Top-to-Bottom Color Fill & Micro Status */}
      <div className="relative z-10 my-auto flex flex-col items-center justify-center w-full">
        <div className="relative inline-block leading-none">
          
          {/* Base Layer: Outlined Stroke Text (Straight non-italic font, strictly 0-100) */}
          <span
            ref={strokeRef}
            className="block text-6xl min-[400px]:text-7xl sm:text-8xl md:text-9xl lg:text-[10rem] xl:text-[11.5rem] font-sans font-black not-italic tracking-tight text-transparent select-none tabular-nums"
            style={{
              WebkitTextStroke: '1.5px rgba(255, 255, 255, 0.75)',
            }}
          >
            0%
          </span>

          {/* Top Layer: Solid White Color Fill Animated strictly from Top to Bottom */}
          <span
            ref={fillRef}
            className="absolute inset-0 block text-6xl min-[400px]:text-7xl sm:text-8xl md:text-9xl lg:text-[10rem] xl:text-[11.5rem] font-sans font-black not-italic tracking-tight text-white select-none tabular-nums"
            style={{
              clipPath: 'inset(0 0 100% 0)',
            }}
            aria-hidden="true"
          >
            0%
          </span>

        </div>

        {/* Additional Subtle Dynamic Status Subtitle */}
        <div
          ref={statusRef}
          className="text-[10px] sm:text-[11px] font-mono tracking-[0.25em] text-white/40 uppercase mt-4 sm:mt-6 transition-colors duration-200"
        >
          // INITIALIZING CORE MODULES
        </div>
      </div>

      {/* Bottom Footer: Repeated "LOADING" labels across full width */}
      <div className="relative z-10 w-full flex justify-between items-center text-[10px] sm:text-xs font-sans tracking-[0.25em] sm:tracking-[0.35em] text-white/75 uppercase font-medium">
        <span>LOADING</span>
        <span>LOADING</span>
        <span className="hidden min-[480px]:inline">LOADING</span>
        <span className="hidden md:inline">LOADING</span>
        <span>LOADING</span>
      </div>

      {/* Additional Subtle Hairline Progress Line along the bottom edge */}
      <div className="absolute bottom-0 left-0 w-full h-[1.5px] bg-white/10 z-20 pointer-events-none">
        <div
          ref={barRef}
          className="h-full bg-white transition-none"
          style={{ width: '0%' }}
        />
      </div>

    </div>
  );
};

export default Loader;

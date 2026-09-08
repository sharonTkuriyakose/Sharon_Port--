import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Layers, Shield, Box, Database } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const Services = () => {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Gentle entrance on scroll
      gsap.fromTo(textRef.current.children,
        { x: -30, opacity: 0 },
        { x: 0, opacity: 1, stagger: 0.15, duration: 1.2, ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 75%',
          }
        }
      );
      gsap.fromTo(imageRef.current,
        { opacity: 0, scale: 1.05 },
        { opacity: 1, scale: 1, duration: 1.5, ease: 'power2.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 75%',
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const getIcon = (iconName) => {
    switch (iconName) {
      case 'Layers': return <Layers className="w-6 h-6 text-primary" />;
      case 'Shield': return <Shield className="w-6 h-6 text-primary" />;
      case 'Box': return <Box className="w-6 h-6 text-primary" />;
      case 'Database': return <Database className="w-6 h-6 text-primary" />;
      default: return <Layers className="w-6 h-6 text-primary" />;
    }
  };

  return (
    <section 
      id="services" 
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-start bg-[#030406] overflow-hidden px-8 md:px-16 lg:px-24 py-20 border-b border-dark-border/40"
    >
      
      {/* Right side: Themed Services Illustration anchor */}
      <div 
        ref={imageRef}
        className="absolute right-0 top-0 h-full w-full lg:w-[48%] bg-[url('/services_bg.png')] bg-cover bg-center z-0"
      >
        {/* Dark overlays to create the slide fade focus effect. Stronger dark overlay on mobile. */}
        <div className="absolute inset-0 bg-[#030406]/60 lg:bg-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#030406] via-[#030406]/90 lg:via-[#030406]/75 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#030406] via-transparent to-transparent z-10" />
      </div>

      {/* Left side: Content area matching the other slides */}
      <div 
        ref={textRef}
        className="relative z-20 max-w-3xl lg:max-w-4xl w-full flex flex-col justify-between py-6 text-white"
      >
        
        {/* Slide-like Header */}
        <div className="mb-8 select-none flex flex-col items-start gap-2">
          <span className="text-xs font-mono tracking-widest text-[#94a3b8]/80 uppercase">
            // EXPERTISE
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-widest uppercase text-white">
            SERVICES
          </h2>
          <span className="text-xs sm:text-sm font-mono tracking-wider text-primary font-semibold">
            WHAT_I_DELIVER
          </span>
          <div className="w-20 h-[1.5px] bg-white/30 mt-3" />
        </div>

        {/* Larger Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 w-full">
          {portfolioData.services.map((service, idx) => (
            <div 
              key={idx}
              className="relative p-7 sm:p-8 rounded-xl border border-white/15 hover:border-white/50 bg-white/[0.02] hover:bg-white/[0.05] transition-all duration-300 group flex flex-col justify-between min-h-[220px] shadow-lg"
            >
              <div>
                <div className="mb-5 inline-flex p-3 rounded-lg border border-white/15 bg-[#030406] shadow-sm">
                  {getIcon(service.icon)}
                </div>

                <h3 className="text-base sm:text-lg font-bold text-white mb-2.5 uppercase tracking-wide group-hover:text-primary transition-colors">
                  {service.title}
                </h3>

                <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-sans">
                  {service.description}
                </p>
              </div>

              <div className="flex justify-between items-center border-t border-white/10 pt-3 mt-5 text-[10px] sm:text-[11px] font-mono text-[#94a3b8]/50 group-hover:text-primary transition-colors tracking-wider">
                <span>0{idx+1} // MODULE</span>
                <span>SECURE</span>
              </div>
            </div>
          ))}
        </div>

      </div>

    </section>
  );
};

export default Services;

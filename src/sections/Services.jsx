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
      case 'Layers': return <Layers className="w-5 h-5 text-primary" />;
      case 'Shield': return <Shield className="w-5 h-5 text-primary" />;
      case 'Box': return <Box className="w-5 h-5 text-primary" />;
      case 'Database': return <Database className="w-5 h-5 text-primary" />;
      default: return <Layers className="w-5 h-5 text-primary" />;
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
        className="relative z-20 max-w-2xl w-full flex flex-col justify-between py-4 text-white"
      >
        
        {/* Slide-like Header */}
        <div className="mb-8 select-none flex flex-col items-start gap-2">
          <span className="text-[11px] font-mono tracking-widest text-[#94a3b8]/70 uppercase">
            // EXPERTISE
          </span>
          <h2 className="text-4xl md:text-5xl font-black tracking-widest uppercase text-white">
            SERVICES
          </h2>
          <span className="text-xs font-mono tracking-wider text-primary">
            WHAT_I_DELIVER
          </span>
          <div className="w-16 h-[1px] bg-white/20 mt-3" />
        </div>

        {/* Minimalist Cards Grid (staggered 2x2 grid) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
          {portfolioData.services.map((service, idx) => (
            <div 
              key={idx}
              className="relative p-6 rounded-lg border border-white/10 hover:border-white/40 bg-white/[0.01] hover:bg-white/[0.03] transition-all duration-300 group flex flex-col justify-between min-h-[190px]"
            >
              <div>
                <div className="mb-4 inline-flex p-2.5 rounded border border-white/10 bg-[#030406]">
                  {getIcon(service.icon)}
                </div>

                <h3 className="text-sm font-bold text-white mb-2 uppercase tracking-wide">
                  {service.title}
                </h3>

                <p className="text-[11px] text-[#94a3b8]/60 leading-relaxed font-sans">
                  {service.description}
                </p>
              </div>

              <div className="flex justify-between items-center border-t border-white/10 pt-3 mt-4 text-[9px] font-mono text-[#94a3b8]/30 group-hover:text-primary transition-colors">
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

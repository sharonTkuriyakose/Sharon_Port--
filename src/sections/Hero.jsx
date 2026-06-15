import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { GithubIcon, LinkedinIcon, WhatsappIcon } from '../components/BrandIcons';
import { Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const Hero = () => {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const bgImageRef = useRef(null);

  useEffect(() => {
    // Reveal animation
    const ctx = gsap.context(() => {
      gsap.fromTo(textRef.current.children, 
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.15, ease: 'power4.out', duration: 1.5 }
      );
      gsap.fromTo(bgImageRef.current,
        { opacity: 0, scale: 1.05 },
        { opacity: 1, scale: 1, ease: 'power2.out', duration: 2 }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      id="home" 
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-start bg-[#030406] overflow-hidden px-8 md:px-16 lg:px-24"
    >
      {/* Right side: Modern desk workspace background image with fade gradient */}
      <div 
        ref={bgImageRef}
        className="absolute right-0 top-0 h-full w-full lg:w-[58%] bg-[url('/hero_workspace_bg.png')] bg-cover bg-center z-0"
      >
        {/* Dark overlays to create the vignette focus effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#030406] via-[#030406]/75 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#030406] via-transparent to-transparent z-10" />
      </div>

      {/* Left side: Content area */}
      <div className="relative z-20 max-w-xl w-full flex flex-col justify-between lg:h-[80vh] gap-8 py-12">
        
        {/* Top spacer or menu link placeholder */}
        <div className="h-4" />

        {/* Headline text matching JASON MARTIN layout */}
        <div ref={textRef} className="flex flex-col items-start gap-4">
          <span className="text-[11px] font-mono tracking-widest text-[#94a3b8]/70 uppercase">
            // INTRODUCTION
          </span>
          <h1 className="text-4xl min-[400px]:text-5xl sm:text-7xl md:text-8xl font-black tracking-tight text-white uppercase leading-none select-none">
            SHARON
          </h1>
          <h1 className="text-4xl min-[400px]:text-5xl sm:text-7xl md:text-8xl font-black tracking-tight text-white uppercase leading-none -mt-1 sm:-mt-3 select-none">
            KURIYAKOSE
          </h1>
          <p className="text-sm font-mono tracking-widest text-primary uppercase font-bold mt-2">
            {portfolioData.personal.title}
          </p>

          {/* CTA Buttons */}
          <div className="flex gap-4 mt-8">
            <a 
              href={portfolioData.personal.resumeUrl} 
              download="Sharon_CV.pdf"
              className="px-8 py-3 rounded-full border border-white/60 hover:border-white hover:bg-white hover:text-black text-white text-[10px] font-mono tracking-wider uppercase font-bold transition-all duration-300"
            >
              Resume
            </a>
            <a 
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-8 py-3 rounded-full border border-white/60 hover:border-white hover:bg-white hover:text-black text-white text-[10px] font-mono tracking-wider uppercase font-bold transition-all duration-300"
            >
              Portfolio
            </a>
          </div>
        </div>

        {/* Social Link icons horizontally at bottom left */}
        <div className="flex items-center gap-6">
          <a 
            href={portfolioData.personal.github} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-[#94a3b8] hover:text-white transition-colors"
            aria-label="GitHub"
          >
            <GithubIcon className="w-4.5 h-4.5" />
          </a>
          <a 
            href={portfolioData.personal.linkedin} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-[#94a3b8] hover:text-white transition-colors"
            aria-label="LinkedIn"
          >
            <LinkedinIcon className="w-4.5 h-4.5" />
          </a>
          <a 
            href={`mailto:${portfolioData.personal.email}`}
            className="text-[#94a3b8] hover:text-white transition-colors"
            aria-label="Email"
          >
            <Mail className="w-4.5 h-4.5" />
          </a>
          <a 
            href={portfolioData.personal.whatsapp}
            target="_blank" 
            rel="noopener noreferrer"
            className="text-[#94a3b8] hover:text-white transition-colors"
            aria-label="WhatsApp"
          >
            <WhatsappIcon className="w-4.5 h-4.5" />
          </a>
        </div>

      </div>

    </section>
  );
};

export default Hero;

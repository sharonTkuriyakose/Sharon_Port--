import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { portfolioData } from '../data/portfolioData';

const About = () => {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Gentle entrance on scroll
      gsap.fromTo(textRef.current.children,
        { x: -50, opacity: 0 },
        { x: 0, opacity: 1, stagger: 0.15, duration: 1.2, ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 75%',
          }
        }
      );
      gsap.fromTo(imageRef.current,
        { opacity: 0, x: 50 },
        { opacity: 1, x: 0, duration: 1.5, ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 75%',
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      id="about" 
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-between bg-[#030406] overflow-hidden px-8 md:px-16 lg:px-24 py-16"
    >
      
      {/* Right side: Developer portrait emerge from dark shadows */}
      <div 
        ref={imageRef}
        className="absolute right-0 top-0 h-full w-full lg:w-[48%] bg-[url('/about_portrait.jpg')] bg-cover bg-top lg:bg-center z-0"
      >
        {/* Dark overlays: Vertical fade on mobile, Horizontal fade on desktop */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#030406]/60 to-[#030406] lg:bg-none z-10" />
        <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#030406] via-[#030406]/70 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#030406] via-transparent to-transparent z-10" />
      </div>

      {/* Left side: Bio Content matching slide 2 */}
      <div 
        ref={textRef}
        className="relative z-20 max-w-xl w-full flex flex-col justify-between lg:h-[85vh] gap-8 py-8 mt-[40vh] sm:mt-[50vh] lg:mt-0 lg:-mt-10 text-white"
      >
        
        {/* Section info */}
        <div className="flex flex-col items-start gap-4">
          <h2 className="text-4xl md:text-5xl font-black tracking-widest uppercase text-white">
            ABOUT
          </h2>
          
          <div className="text-dark-text/70 text-sm leading-relaxed space-y-4 max-w-lg mt-8 font-sans">
            <p>
              Passionate Full Stack Developer with a knack for building seamless, end-to-end digital solutions. My expertise lies in architecting scalable web applications using React, Node.js, and MongoDB, ensuring both high performance and an intuitive user experience.
            </p>
            <p>
              I also enjoy programming in Java, which I utilize to build efficient algorithms and data-driven systems. Driven by the challenge of turning ideas into clean, functional code, I am constantly learning and evolving to build technology that makes a meaningful impact.
            </p>
            <p>
              I have a strong foundational knowledge in Computer Networks and Operating Systems, which empowers me to understand the deeper layers of software architecture and system performance. Combined with my proficiency in building and handling APIs, I am able to construct robust, well-connected applications that communicate seamlessly across distributed networks.
            </p>
          </div>
        </div>

        {/* Location at the bottom (matching Florida, Orlando address bottom left) */}
        <div className="flex flex-col items-start text-[10px] font-mono text-[#94a3b8]/50 uppercase tracking-widest pt-6 border-t border-dark-border/40 w-full max-w-sm">
          <span>Namakkal, Tamil Nadu, India</span>
          <span className="mt-1">Batch 2023 - 2027 // Zip 637003</span>
        </div>

      </div>

    </section>
  );
};

export default About;

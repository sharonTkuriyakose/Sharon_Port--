import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { MapPin, GraduationCap, Code2 } from 'lucide-react';
import AnimatedCounter from '../components/AnimatedCounter';

const About = () => {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Smooth reveal on scroll
      if (textRef.current) {
        gsap.fromTo(
          textRef.current.children,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.12,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 80%',
            },
          }
        );
      }

      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { opacity: 0, scale: 0.95, y: 30 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 80%',
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative min-h-screen flex items-center bg-[#030406] overflow-hidden px-6 sm:px-12 md:px-16 lg:px-24 py-20 lg:py-28 border-b border-white/10"
    >
      {/* Background subtle ambient lighting */}
      <div className="absolute top-1/4 -right-20 w-[500px] h-[500px] bg-white/[0.03] rounded-full blur-[140px] pointer-events-none -z-0" />
      <div className="absolute bottom-10 -left-20 w-[400px] h-[400px] bg-white/[0.02] rounded-full blur-[120px] pointer-events-none -z-0" />

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        
        {/* Mobile-only header: Immediate section identification on small viewports */}
        <div className="lg:hidden flex flex-col items-start gap-3 mb-8 text-white">
          <span className="text-sm font-mono tracking-widest uppercase font-semibold text-white/90">
            // WHO I AM
          </span>
          <h2 className="text-5xl sm:text-6xl font-black tracking-tight uppercase text-white">
            ABOUT ME
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Bio Content */}
          <div
            ref={textRef}
            className="lg:col-span-7 flex flex-col justify-between gap-8 text-white order-2 lg:order-1"
          >
            {/* Desktop Header */}
            <div className="hidden lg:flex flex-col items-start gap-3 text-white">
              <span className="text-sm sm:text-base font-mono tracking-widest uppercase font-semibold text-white/90">
                // WHO I AM
              </span>
              <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight uppercase text-white">
                ABOUT ME
              </h2>
            </div>

            {/* Bio Paragraphs in large, comfortable, high-visibility single uniform white text */}
            <div className="text-white text-base sm:text-lg lg:text-xl leading-relaxed space-y-5 max-w-2xl font-sans font-normal text-white/95">
              <p>
                Passionate Full Stack Developer with a knack for building seamless, end-to-end digital solutions. My expertise lies in architecting scalable web applications using React, Node.js, and MongoDB, ensuring both high performance and an intuitive user experience.
              </p>
              <p>
                I also enjoy programming in Java, which I utilize to build efficient algorithms and data-driven systems. Driven by the challenge of turning ideas into clean, functional code, I am constantly learning and evolving to build technology that makes a meaningful impact.
              </p>
              <p>
                I have a strong foundational knowledge in Computer Networks and Operating Systems, empowering me to understand the deeper layers of software architecture and system performance. Combined with my proficiency in RESTful APIs, I construct robust, connected applications that perform seamlessly across distributed networks.
              </p>
            </div>

            {/* Quick Stats Highlights: Significantly larger and more visible */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6 max-w-xl py-3">
              <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.05] border border-white/15 backdrop-blur-sm flex flex-col text-white shadow-lg">
                <AnimatedCounter
                  target={8.05}
                  decimals={2}
                  duration={1.8}
                  className="text-2xl sm:text-3xl lg:text-4xl font-black font-mono text-white"
                />
                <span className="text-xs sm:text-sm font-mono mt-1 text-white/90 font-medium">B.Tech IT CGPA</span>
              </div>
              <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.05] border border-white/15 backdrop-blur-sm flex flex-col text-white shadow-lg">
                <AnimatedCounter
                  target={3}
                  suffix="+"
                  duration={1.4}
                  className="text-2xl sm:text-3xl lg:text-4xl font-black font-mono text-white"
                />
                <span className="text-xs sm:text-sm font-mono mt-1 text-white/90 font-medium">Major Projects</span>
              </div>
              <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.05] border border-white/15 backdrop-blur-sm flex flex-col text-white shadow-lg">
                <AnimatedCounter
                  target={12}
                  suffix="+"
                  duration={1.6}
                  className="text-2xl sm:text-3xl lg:text-4xl font-black font-mono text-white"
                />
                <span className="text-xs sm:text-sm font-mono mt-1 text-white/90 font-medium">Skills Mastered</span>
              </div>
            </div>

            {/* Location & Academic Details in larger, clear text */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs sm:text-sm font-mono text-white/90 uppercase tracking-wider pt-6 border-t border-white/15 w-full">
              <div className="flex items-center gap-2.5 text-white">
                <MapPin className="w-4 h-4 text-white shrink-0" />
                <span className="text-white font-medium">Namakkal, Tamil Nadu, India</span>
              </div>
              <div className="flex items-center gap-2.5 text-white">
                <GraduationCap className="w-4 h-4 text-white shrink-0" />
                <span className="text-white font-medium">Batch 2023 - 2027 // Zip 637003</span>
              </div>
            </div>

          </div>

          {/* Right Column: Responsive Portrait Photo Showcase with Larger Frame */}
          <div
            ref={imageRef}
            className="lg:col-span-5 flex justify-center lg:justify-end order-1 lg:order-2"
          >
            <div className="relative group w-full max-w-[360px] sm:max-w-[440px] lg:max-w-[480px]">
              
              {/* Outer Subtle Ambient Glow */}
              <div className="absolute -inset-1.5 bg-white/15 rounded-3xl blur-xl opacity-50 group-hover:opacity-80 transition-all duration-700 pointer-events-none" />

              {/* Card Container */}
              <div className="relative rounded-3xl p-4 sm:p-5 bg-[#0a0d14] border border-white/20 shadow-2xl overflow-hidden">
                
                {/* Photo Display */}
                <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden bg-[#05070c]">
                  <img
                    src="/sharon_about.jpg"
                    alt="Sharon Kuriyakose"
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Top Online Indicator Badge */}
                  <div className="absolute top-4 right-4 px-3.5 py-1.5 rounded-full bg-black/85 backdrop-blur-md border border-white/20 text-xs font-mono tracking-widest text-white flex items-center gap-2 shadow-lg">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-pulse" />
                    ONLINE
                  </div>

                  {/* Bottom glass info overlay card */}
                  <div className="absolute bottom-4 left-4 right-4 p-4 sm:p-5 rounded-2xl bg-black/85 backdrop-blur-md border border-white/20 flex items-center justify-between shadow-2xl text-white">
                    <div>
                      <h4 className="font-bold text-white text-base sm:text-lg tracking-wide">
                        Sharon T Kuriyakose
                      </h4>
                      <p className="text-xs sm:text-sm font-mono text-white/90 mt-1 flex items-center gap-1.5">
                        <Code2 className="w-4 h-4 inline text-white" /> Full Stack Developer
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="inline-block px-3 py-1 rounded-lg bg-white/15 border border-white/25 text-xs font-mono text-white font-bold tracking-wider">
                        B.Tech IT
                      </span>
                    </div>
                  </div>

                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;

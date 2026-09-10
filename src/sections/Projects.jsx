import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Search, ExternalLink, Sparkles, X, AlertCircle, Compass } from 'lucide-react';
import { GithubIcon } from '../components/BrandIcons';
import { portfolioData } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCaseStudy, setActiveCaseStudy] = useState(null);

  const containerRef = useRef(null);
  const textRef = useRef(null);
  const imageRef = useRef(null);

  const categories = ['All', 'Security', 'AI', 'AI & Analytics'];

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

  const filteredProjects = portfolioData.projects.filter((project) => {
    const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory;
    const matchesSearch = 
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.tech.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return matchesCategory && matchesSearch;
  });

  return (
    <section 
      id="projects" 
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-start bg-[#030406] overflow-hidden px-8 md:px-16 lg:px-24 py-20 border-b border-dark-border/40"
    >
      
      {/* Right side: Themed Projects illustration */}
      <div 
        ref={imageRef}
        className="absolute right-0 top-0 h-full w-full lg:w-[48%] bg-[url('/projects_bg.png')] bg-cover bg-center z-0"
      >
        {/* Dark overlays to create the slide fade focus effect. Stronger dark overlay on mobile. */}
        <div className="absolute inset-0 bg-[#030406]/60 lg:bg-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#030406] via-[#030406]/90 lg:via-[#030406]/75 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#030406] via-transparent to-transparent z-10" />
      </div>

      {/* Left side: Content area matching other slides */}
      <div 
        ref={textRef}
        className="relative z-20 max-w-3xl lg:max-w-4xl w-full flex flex-col justify-between py-6 text-white"
      >
        
        {/* Slide-like Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8 select-none">
          <div className="flex flex-col items-start gap-2">
            <span className="text-xs font-mono tracking-widest text-[#94a3b8]/80 uppercase">
              // WORK SHOWCASE
            </span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-widest uppercase text-white">
              PROJECTS
            </h2>
            <div className="w-20 h-[1.5px] bg-white/30 mt-3" />
          </div>

          {/* Search Inputs (clean boxes) */}
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-[#94a3b8]/60" />
            <input
              type="text"
              placeholder="SEARCH WORK..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-full border border-white/20 bg-[#030406] focus:border-white text-white text-xs sm:text-sm focus:outline-none focus:ring-0 transition-all font-mono uppercase tracking-wider"
            />
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2.5 mb-8 select-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 rounded-full text-xs font-mono tracking-widest transition-all duration-300 ${
                selectedCategory === cat
                  ? 'bg-white text-black font-bold shadow-md'
                  : 'border border-white/20 bg-white/[0.03] text-[#94a3b8]/80 hover:border-white hover:text-white'
              }`}
            >
              {cat.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Projects list/grid inside left content area with larger cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 w-full">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => setActiveCaseStudy(project)}
              className="group cursor-pointer relative rounded-xl border border-white/15 hover:border-white/50 bg-white/[0.02] hover:bg-white/[0.05] p-6 sm:p-7 flex flex-col justify-between overflow-hidden transition-all duration-300 hover:-translate-y-0.5 min-h-[200px] shadow-lg"
            >
              
              <div>
                {/* Tech tag and top links */}
                <div className="flex justify-between items-center mb-4">
                  <span className="text-[10px] sm:text-xs font-mono tracking-wider text-[#94a3b8] uppercase font-bold px-3 py-1 rounded border border-white/15 bg-[#030406]">
                    {project.category}
                  </span>
                  <div className="flex items-center gap-3.5 text-[#94a3b8]/70 z-20">
                    <a 
                      href={project.github} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      onClick={(e) => e.stopPropagation()}
                      className="hover:text-white transition-colors"
                      title="GitHub"
                    >
                      <GithubIcon className="w-4.5 h-4.5" />
                    </a>
                    <a 
                      href={project.live} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      onClick={(e) => e.stopPropagation()}
                      className="hover:text-white transition-colors"
                      title="Live Demo"
                    >
                      <ExternalLink className="w-4.5 h-4.5" />
                    </a>
                  </div>
                </div>

                <h3 className="text-base sm:text-lg md:text-xl font-bold text-white mb-2.5 uppercase tracking-wide group-hover:text-primary transition-colors">
                  {project.title}
                </h3>

                <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-sans line-clamp-3">
                  {project.description}
                </p>
              </div>

              {/* Bottom stats & details trigger */}
              <div className="flex items-center justify-between border-t border-white/10 pt-3.5 mt-5">
                <span className="text-[10px] sm:text-[11px] font-mono text-[#94a3b8]/60 group-hover:text-primary transition-colors uppercase tracking-widest font-semibold">
                  VIEW_CASE_STUDY
                </span>
                <Sparkles className="w-4 h-4 text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

            </div>
          ))}
          
          {filteredProjects.length === 0 && (
            <div className="col-span-full py-10 flex flex-col items-center justify-center border border-dashed border-white/10 rounded-lg">
              <p className="text-[#94a3b8]/40 font-mono text-[10px] uppercase tracking-widest">No matching creations found.</p>
            </div>
          )}
        </div>

      </div>

      {/* ================= CASE STUDY DETAIL MODAL ================= */}
      {activeCaseStudy && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md transition-opacity duration-300"
          onClick={() => setActiveCaseStudy(null)}
        >
          <div 
            className="w-full max-w-2xl rounded-lg border border-white/10 bg-[#030406] p-8 md:p-10 shadow-2xl relative max-h-[85vh] overflow-y-auto flex flex-col gap-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex justify-between items-start border-b border-white/10 pb-6">
              <div>
                <span className="text-[9px] font-mono tracking-widest text-[#94a3b8] uppercase font-bold block">
                  CASE STUDY // {activeCaseStudy.category}
                </span>
                <h3 className="text-2xl font-black text-white mt-1 uppercase tracking-wide">{activeCaseStudy.title}</h3>
              </div>
              <button 
                onClick={() => setActiveCaseStudy(null)}
                className="p-1 rounded border border-white/10 hover:border-white text-[#94a3b8]/60 hover:text-white transition-all"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Description */}
            <div className="space-y-6">
              <div>
                <h4 className="text-[9px] font-mono tracking-widest text-[#94a3b8]/40 uppercase mb-2">Project Overview</h4>
                <p className="text-xs text-white/80 leading-relaxed font-sans">{activeCaseStudy.longDescription}</p>
              </div>

              {/* Challenge & Impact */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-white/10">
                <div>
                  <div className="flex items-center gap-2 mb-2 text-primary">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <h5 className="text-[9px] font-mono tracking-widest uppercase">Challenge Faced</h5>
                  </div>
                  <p className="text-xs text-[#94a3b8]/60 leading-relaxed">{activeCaseStudy.challenges}</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-2 text-accent">
                    <Compass className="w-3.5 h-3.5" />
                    <h5 className="text-[9px] font-mono tracking-widest uppercase">Impact & Result</h5>
                  </div>
                  <p className="text-xs text-[#94a3b8]/60 leading-relaxed">{activeCaseStudy.impact}</p>
                </div>
              </div>

              {/* Implementations */}
              <div className="pt-4 border-t border-white/10">
                <h4 className="text-[9px] font-mono tracking-widest text-[#94a3b8]/40 uppercase mb-3">Key Implementations</h4>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-white/75 font-mono">
                  {activeCaseStudy.features.map((feat, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-primary" />
                      <span>{feat.toUpperCase()}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech stack */}
              <div className="pt-4 border-t border-white/10">
                <h4 className="text-[9px] font-mono tracking-widest text-[#94a3b8]/40 uppercase mb-3">Technology Stack</h4>
                <div className="flex flex-wrap gap-2">
                  {activeCaseStudy.tech.map((t, idx) => (
                    <span 
                      key={idx} 
                      className="px-2.5 py-1 rounded border border-white/10 bg-white/[0.02] text-[10px] font-mono text-[#94a3b8]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-4 border-t border-white/10 flex items-center justify-end gap-3">
              <a
                href={activeCaseStudy.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded border border-white/10 hover:border-white text-[10px] font-mono text-white flex items-center gap-2 transition-all"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>SOURCE_CODE</span>
              </a>
              <a
                href={activeCaseStudy.live}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded bg-white text-black hover:bg-primary font-bold text-[10px] font-mono flex items-center gap-2 transition-all"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>LIVE_DEMO</span>
              </a>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};

export default Projects;

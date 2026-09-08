import { 
  Code, 
  BookOpen, 
  Cpu, 
  Compass, 
  CheckCircle2,
  Shield,
  Zap 
} from 'lucide-react';
import { FaReact, FaNodeJs, FaJava, FaGithub, FaFigma } from 'react-icons/fa';
import { SiMongodb, SiPostman, SiTailwindcss, SiVite } from 'react-icons/si';
import { portfolioData } from '../data/portfolioData';

const Skills = () => {

  const getFocusIcon = (iconName) => {
    switch(iconName) {
      case 'Code': return <Code className="w-4 h-4 text-white" />;
      case 'Cpu': return <Cpu className="w-4 h-4 text-white" />;
      case 'Shield': return <Shield className="w-4 h-4 text-white" />;
      case 'Zap': return <Zap className="w-4 h-4 text-white" />;
      default: return <Code className="w-4 h-4 text-white" />;
    }
  };

  const getTechIcon = (iconName, colorClass) => {
    switch(iconName) {
      case 'FaReact': return <FaReact className={`w-5 h-5 ${colorClass}`} />;
      case 'FaNodeJs': return <FaNodeJs className={`w-5 h-5 ${colorClass}`} />;
      case 'SiMongodb': return <SiMongodb className={`w-5 h-5 ${colorClass}`} />;
      case 'FaJava': return <FaJava className={`w-5 h-5 ${colorClass}`} />;
      case 'SiPostman': return <SiPostman className={`w-5 h-5 ${colorClass || 'text-orange-400'}`} />;
      case 'FaGithub': return <FaGithub className={`w-5 h-5 ${colorClass || 'text-white/80'}`} />;
      case 'SiTailwindcss': return <SiTailwindcss className={`w-5 h-5 ${colorClass || 'text-cyan-400'}`} />;
      case 'SiVite': return <SiVite className={`w-5 h-5 ${colorClass || 'text-purple-400'}`} />;
      case 'FaFigma': return <FaFigma className={`w-5 h-5 ${colorClass || 'text-pink-400'}`} />;
      default: return <Code className={`w-5 h-5 ${colorClass || 'text-primary'}`} />;
    }
  };

  return (
    <section 
      id="skills" 
      className="relative min-h-screen bg-[#030406] text-white overflow-hidden px-8 md:px-16 lg:px-24 py-24 border-b border-dark-border/40"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Main Grid: 3-column layout matching slide 3 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* ================= COLUMN 1: SOFTWARE SKILLS & LANGUAGES ================= */}
          <div className="lg:col-span-4 flex flex-col gap-12">
            
            {/* Software Skills */}
            <div>
              <h3 className="text-xs font-bold tracking-widest text-[#94a3b8] uppercase mb-8 font-mono">
                // SOFTWARE SKILLS
              </h3>
              
              <div className="space-y-6">
                {portfolioData.skills.software.map((skill, idx) => {
                  return (
                    <div key={idx} className="flex items-center gap-4">
                      {/* Tech Stack Icon Badge */}
                      <div className="w-9 h-9 rounded border border-white/10 bg-white/5 flex items-center justify-center shrink-0">
                        {getTechIcon(skill.icon, skill.color)}
                      </div>

                      <div className="flex-1">
                        <div className="flex justify-between items-center mb-1 text-[10px] font-mono uppercase tracking-wider text-[#94a3b8]/70">
                          <span>{skill.name}</span>
                        </div>
                        {/* Horizontal slider line and white circle handle */}
                        <div className="relative w-full h-[1px] bg-white/20 overflow-visible">
                          <div 
                            className="absolute top-0 left-0 h-full bg-white transition-all duration-1000"
                            style={{ width: `${skill.level}%` }}
                          />
                          {/* Circle slider handle matching slide 3 */}
                          <div 
                            className="absolute w-2 h-2 rounded-full bg-white border border-white top-1/2 -translate-y-1/2 transform -translate-x-1/2 cursor-pointer hover:scale-125 transition-transform slider-handle"
                            style={{ left: `${skill.level}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Tools & Technologies */}
            <div>
              <h3 className="text-xs font-bold tracking-widest text-[#94a3b8] uppercase mb-8 font-mono">
                // TOOLS & TECHNOLOGIES
              </h3>

              <div className="grid grid-cols-2 gap-4">
                {portfolioData.skills.tools.map((tool, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-3 rounded bg-white/5 border border-white/10 hover:border-white/20 transition-colors">
                    {getTechIcon(tool.icon)}
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#94a3b8]/80">{tool.name}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* ================= COLUMN 2: EXPERIENCE & EDUCATION ================= */}
          <div className="lg:col-span-4 flex flex-col gap-12 lg:border-x lg:border-white/10 lg:px-8">
            
            {/* Experience list */}
            <div>
              <h3 className="text-xs font-bold tracking-widest text-[#94a3b8] uppercase mb-8 font-mono">
                // EXPERIENCE
              </h3>

              {/* Vertical timeline matching slide 3 */}
              <div className="relative pl-6 border-l border-white/20 space-y-8">
                {portfolioData.experience.filter(e => e.type === 'experience').map((exp, idx) => (
                  <div key={idx} className="relative">
                    {/* Circle blue node connecting timeline */}
                    <div className="absolute -left-[29px] top-1 w-3.5 h-3.5 rounded-full bg-[#030406] border border-primary flex items-center justify-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    </div>
                    
                    <span className="text-[10px] font-mono tracking-wider text-primary font-semibold block">{exp.year}</span>
                    <h4 className="text-sm font-bold text-white mt-1 uppercase tracking-wide">{exp.company}</h4>
                    <p className="text-[10px] text-[#94a3b8]/50 font-mono uppercase mt-0.5">{exp.role}</p>
                    <p className="text-xs text-[#94a3b8]/70 leading-relaxed mt-2">{exp.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Education list */}
            <div>
              <h3 className="text-xs font-bold tracking-widest text-[#94a3b8] uppercase mb-8 font-mono">
                // EDUCATION
              </h3>

              <div className="relative pl-6 border-l border-white/20 space-y-8">
                {portfolioData.experience.filter(e => e.type === 'education').map((edu, idx) => (
                  <div key={idx} className="relative">
                    <div className="absolute -left-[29px] top-1 w-3.5 h-3.5 rounded-full bg-[#030406] border border-accent flex items-center justify-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                    </div>
                    
                    <span className="text-[10px] font-mono tracking-wider text-accent font-semibold block">{edu.year}</span>
                    <h4 className="text-sm font-bold text-white mt-1 uppercase tracking-wide">{edu.company}</h4>
                    <p className="text-[10px] text-[#94a3b8]/50 font-mono uppercase mt-0.5">{edu.role}</p>
                    <p className="text-xs text-[#94a3b8]/70 leading-relaxed mt-2">{edu.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications list */}
            {portfolioData.certifications && (
              <div>
                <h3 className="text-xs font-bold tracking-widest text-[#94a3b8] uppercase mb-8 font-mono">
                  // CERTIFICATIONS
                </h3>

                <div className="relative pl-6 border-l border-white/20 space-y-6">
                  {portfolioData.certifications.map((cert, idx) => (
                    <div key={idx} className="relative">
                      <div className="absolute -left-[29px] top-1 w-3.5 h-3.5 rounded-full bg-[#030406] border border-primary flex items-center justify-center">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      </div>
                      
                      <span className="text-[10px] font-mono tracking-wider text-primary font-semibold block">{cert.year}</span>
                      <h4 className="text-sm font-bold text-white mt-0.5 tracking-wide">{cert.title}</h4>
                      <p className="text-[10px] text-[#94a3b8]/60 font-mono uppercase mt-0.5">{cert.issuer}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

          {/* ================= COLUMN 3: WHAT CAN I DO / HOBBIES ================= */}
          <div className="lg:col-span-4 flex flex-col gap-12">
            
            {/* What can I do */}
            <div>
              <h3 className="text-xs font-bold tracking-widest text-[#94a3b8] uppercase mb-6 font-mono">
                // WHAT CAN I DO?
              </h3>
              <ul className="space-y-4">
                {portfolioData.skills.whatICanDo.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-xs text-[#94a3b8]/80 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span className="uppercase tracking-wide font-mono">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Design & Technical Skills */}
            <div>
              <h3 className="text-xs font-bold tracking-widest text-[#94a3b8] uppercase mb-6 font-mono">
                // DESIGN SKILLS
              </h3>
              <div className="flex flex-wrap gap-2">
                {portfolioData.skills.designSkills.map((skill, idx) => (
                  <span 
                    key={idx} 
                    className="px-2.5 py-1 text-[10px] font-mono rounded bg-white/5 border border-white/10 text-[#94a3b8]/80 uppercase tracking-wider"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Core Focus */}
            <div>
              <h3 className="text-xs font-bold tracking-widest text-[#94a3b8] uppercase mb-6 font-mono">
                // CORE FOCUS
              </h3>
              <div className="grid grid-cols-4 gap-4">
                {portfolioData.skills.coreFocus.map((focus, idx) => (
                  <div key={idx} className="flex flex-col items-center gap-2 text-center group">
                    <div className="w-10 h-10 rounded-full border border-white/20 bg-white/5 flex items-center justify-center group-hover:border-primary/50 group-hover:bg-white/10 transition-all duration-300">
                      {getFocusIcon(focus.icon)}
                    </div>
                    <span className="text-[9px] font-mono text-[#94a3b8]/40 group-hover:text-white transition-colors uppercase tracking-wider">
                      {focus.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Skills;

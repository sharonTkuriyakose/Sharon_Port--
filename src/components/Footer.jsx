import { ArrowUp, Mail, MessageSquare } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { portfolioData } from '../data/portfolioData';

const Footer = () => {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socials = [
    { icon: <GithubIcon className="w-4 h-4" />, url: portfolioData.personal.github },
    { icon: <LinkedinIcon className="w-4 h-4" />, url: portfolioData.personal.linkedin },
    { icon: <Mail className="w-4 h-4" />, url: `https://mail.google.com/mail/?view=cm&fs=1&to=${portfolioData.personal.email}` },
    { icon: <MessageSquare className="w-4 h-4" />, url: portfolioData.personal.whatsapp },
  ];

  return (
    <footer className="relative py-12 px-6 md:px-12 lg:px-24 bg-[#030406] border-t border-white/10 select-none">

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">

        {/* Left Side: Name and details */}
        <div className="text-center md:text-left">
          <p className="text-sm font-bold text-white tracking-widest uppercase">
            {portfolioData.personal.name}
          </p>

        </div>

        {/* Middle: Social links */}
        <div className="flex gap-4">
          {socials.map((social, idx) => (
            <a
              key={idx}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full border border-white/20 bg-white/5 hover:border-primary/60 text-[#94a3b8]/60 hover:text-primary transition-all duration-300"
            >
              {social.icon}
            </a>
          ))}
        </div>

        {/* Right Side: Back to Top */}
        <div className="flex flex-col items-center md:items-end gap-2">
          <button
            onClick={handleScrollToTop}
            className="p-2.5 rounded-full border border-white/20 bg-white/5 hover:border-primary/60 text-primary hover:bg-white/10 transition-all animate-pulse-slow"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
          <span className="text-[9px] font-mono text-[#94a3b8]/40 tracking-wider">BACK TO TOP</span>
        </div>

      </div>

      <div className="max-w-7xl mx-auto border-t border-white/10 mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between text-[10px] text-[#94a3b8]/40 font-mono gap-4">
        <span>© {new Date().getFullYear()} Sharon Kuriyakose. All rights reserved.</span>
        <span>ENVIRONMENT: 2026.1_SECURE</span>
      </div>

    </footer>
  );
};

export default Footer;

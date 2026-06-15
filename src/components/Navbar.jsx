import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Simple active link detection
      const sections = ['home', 'about', 'projects', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', target: 'home' },
    { label: 'About', target: 'about' },
    { label: 'Projects', target: 'projects' },
    { label: 'Contact', target: 'contact' },
  ];

  const handleNavClick = (target) => {
    setIsOpen(false);
    const el = document.getElementById(target);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
      scrolled 
        ? 'py-4 bg-dark-bg/75 dark:bg-dark-bg/75 border-b border-dark-border/40 backdrop-blur-md shadow-lg' 
        : 'py-6 bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        
        {/* Brand/Logo */}
        <a 
          href="#home" 
          onClick={(e) => { e.preventDefault(); handleNavClick('home'); }}
          className="text-lg font-bold tracking-widest text-dark-text dark:text-dark-text hover:text-primary transition-colors flex items-center gap-2"
        >
          SHARON<span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
        </a>

        {/* Desktop Navigation Links (inspired by Jason Martin layout) */}
        <div className="hidden lg:flex items-center gap-8 font-medium">
          {navItems.map((item) => (
            <a
              key={item.target}
              href={`#${item.target}`}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.target);
              }}
              className={`relative py-1 text-sm tracking-wider uppercase transition-colors duration-300 hover:text-primary ${
                activeSection === item.target 
                  ? 'text-primary' 
                  : 'text-dark-text/70 dark:text-dark-text/70'
              }`}
            >
              {item.label}
              {activeSection === item.target && (
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-primary to-accent rounded-full" />
              )}
            </a>
          ))}
        </div>

        {/* Mobile controls */}
        <div className="flex lg:hidden items-center gap-4">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-dark-text hover:text-primary transition-colors"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

      </div>

      {/* Mobile Menu Drawer */}
      <div className={`fixed top-0 right-0 h-screen w-[280px] bg-dark-card/95 border-l border-dark-border/60 z-50 p-8 flex flex-col justify-between shadow-2xl transition-transform duration-300 ease-out transform ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div>
          <div className="flex justify-between items-center mb-12">
            <h3 className="text-sm font-bold tracking-widest text-dark-text">MENU</h3>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-dark-text/70 hover:text-primary"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="flex flex-col gap-6 font-semibold">
            {navItems.map((item) => (
              <a
                key={item.target}
                href={`#${item.target}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.target);
                }}
                className={`text-lg uppercase tracking-wider hover:text-primary transition-colors ${
                  activeSection === item.target ? 'text-primary pl-2 border-l-2 border-primary' : 'text-dark-text/70'
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-dark-border/40 pt-6">
          <p className="text-xs text-dark-text/40">© {new Date().getFullYear()} Sharon Kuriyakose</p>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

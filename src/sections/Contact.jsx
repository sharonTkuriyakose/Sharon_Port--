import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Phone, MapPin, CheckCircle2, AlertTriangle, ArrowUpRight } from 'lucide-react';
import confetti from 'canvas-confetti';
import { portfolioData } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null); // 'success', 'error', 'submitting'
  const formRef = useRef();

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

  const validate = () => {
    let tempErrors = {};
    if (!form.name.trim()) tempErrors.name = "Name is required";
    if (!form.email.trim()) {
      tempErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      tempErrors.email = "Email format is invalid";
    }
    if (!form.subject.trim()) tempErrors.subject = "Subject is required";
    if (!form.message.trim()) tempErrors.message = "Message is required";
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('submitting');

    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      if (serviceId && templateId && publicKey) {
        const emailjs = (await import('@emailjs/browser')).default;
        await emailjs.sendForm(serviceId, templateId, formRef.current, publicKey);
      } else {
        await new Promise((resolve) => setTimeout(resolve, 1500));
      }

      setStatus('success');
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      console.error('EmailJS transmission failed:', err);
      setStatus('error');
    }
  };

  return (
    <section 
      id="contact" 
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-start bg-[#030406] overflow-hidden px-8 md:px-16 lg:px-24 py-20 border-b border-dark-border/40"
    >
      
      {/* Right side: Themed Contact illustration */}
      <div 
        ref={imageRef}
        className="absolute right-0 top-0 h-full w-full lg:w-[45%] bg-[url('/contact_bg.png')] bg-cover bg-center z-0"
      >
        {/* Dark overlays to create the slide fade focus effect */}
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
        <div className="mb-8 select-none flex flex-col items-start gap-2">
          <span className="text-xs font-mono tracking-widest text-[#94a3b8]/80 uppercase">
            // INQUIRIES
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-widest uppercase text-white">
            CONTACT
          </h2>
          <span className="text-xs sm:text-sm font-mono tracking-wider text-primary font-semibold">
            ESTABLISH_CONNECTION
          </span>
          <div className="w-20 h-[1.5px] bg-white/30 mt-3" />
        </div>

        {/* Contact Info Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 w-full">
          {/* Email card */}
          <div className="p-4 sm:p-5 rounded-xl border border-white/15 bg-white/[0.02] flex items-center gap-3.5 shadow-md">
            <div className="p-2.5 rounded-lg border border-white/15 bg-[#030406] shrink-0">
              <Mail className="w-5 h-5 text-primary" />
            </div>
            <div className="min-w-0 flex-1">
              <span className="text-[10px] sm:text-xs font-mono text-[#94a3b8]/70 tracking-wider uppercase block">EMAIL</span>
              <a 
                href={`mailto:${portfolioData.personal.email}`}
                className="text-xs sm:text-sm font-bold text-white hover:text-primary transition-colors flex items-center gap-1 mt-0.5 font-mono truncate"
              >
                sharonbiju717@gmail.com
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          </div>

          {/* Phone card */}
          <div className="p-4 sm:p-5 rounded-xl border border-white/15 bg-white/[0.02] flex items-center gap-3.5 shadow-md">
            <div className="p-2.5 rounded-lg border border-white/15 bg-[#030406] shrink-0">
              <Phone className="w-5 h-5 text-primary" />
            </div>
            <div className="min-w-0 flex-1">
              <span className="text-[10px] sm:text-xs font-mono text-[#94a3b8]/70 tracking-wider uppercase block">PHONE & WA</span>
              <a 
                href={`tel:${portfolioData.personal.phone.replace(/\s+/g, '')}`}
                className="text-xs sm:text-sm font-bold text-white hover:text-primary transition-colors flex items-center gap-1 mt-0.5 font-mono truncate"
              >
                {portfolioData.personal.phone}
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          </div>

          {/* Location card */}
          <div className="p-4 sm:p-5 rounded-xl border border-white/15 bg-white/[0.02] flex items-center gap-3.5 shadow-md">
            <div className="p-2.5 rounded-lg border border-white/15 bg-[#030406] shrink-0">
              <MapPin className="w-5 h-5 text-primary" />
            </div>
            <div className="min-w-0 flex-1">
              <span className="text-[10px] sm:text-xs font-mono text-[#94a3b8]/70 tracking-wider uppercase block">LOCATION</span>
              <span className="text-xs sm:text-sm font-bold text-white block mt-0.5 font-mono truncate">
                Tamil Nadu, India
              </span>
            </div>
          </div>
        </div>

        {/* Message Routing Form */}
        <div className="p-7 sm:p-8 rounded-xl border border-white/15 bg-white/[0.02] w-full shadow-lg">
          <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Name */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs sm:text-sm font-mono tracking-wider text-white/80 uppercase font-medium">Name</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleInputChange}
                  className={`px-4 py-3 rounded-lg border ${errors.name ? 'border-red-500' : 'border-white/20'} bg-[#030406] text-white text-xs sm:text-sm focus:outline-none focus:border-white transition-all font-mono uppercase tracking-wider`}
                  placeholder="YOUR NAME"
                />
                {errors.name && <span className="text-xs font-mono text-red-400 mt-0.5">{errors.name}</span>}
              </div>

              {/* Email */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs sm:text-sm font-mono tracking-wider text-white/80 uppercase font-medium">Email</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleInputChange}
                  className={`px-4 py-3 rounded-lg border ${errors.email ? 'border-red-500' : 'border-white/20'} bg-[#030406] text-white text-xs sm:text-sm focus:outline-none focus:border-white transition-all font-mono uppercase tracking-wider`}
                  placeholder="YOUR EMAIL"
                />
                {errors.email && <span className="text-xs font-mono text-red-400 mt-0.5">{errors.email}</span>}
              </div>
            </div>

            {/* Subject */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs sm:text-sm font-mono tracking-wider text-white/80 uppercase font-medium">Subject</label>
              <input
                type="text"
                name="subject"
                value={form.subject}
                onChange={handleInputChange}
                className={`px-4 py-3 rounded-lg border ${errors.subject ? 'border-red-500' : 'border-white/20'} bg-[#030406] text-white text-xs sm:text-sm focus:outline-none focus:border-white transition-all font-mono uppercase tracking-wider`}
                placeholder="SUBJECT OF DISCUSSION"
              />
              {errors.subject && <span className="text-xs font-mono text-red-400 mt-0.5">{errors.subject}</span>}
            </div>

            {/* Message */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs sm:text-sm font-mono tracking-wider text-white/80 uppercase font-medium">Message</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleInputChange}
                rows="4"
                className={`px-4 py-3 rounded-lg border ${errors.message ? 'border-red-500' : 'border-white/20'} bg-[#030406] text-white text-xs sm:text-sm focus:outline-none focus:border-white transition-all font-mono uppercase tracking-wider resize-none`}
                placeholder="ENTER YOUR MESSAGE DETAILS..."
              />
              {errors.message && <span className="text-xs font-mono text-red-400 mt-0.5">{errors.message}</span>}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={status === 'submitting'}
              className="w-full py-4 rounded-lg bg-white text-black text-xs sm:text-sm font-mono font-bold tracking-widest uppercase hover:bg-primary hover:text-dark-bg transition-all disabled:opacity-50 select-none shadow-md mt-2"
            >
              {status === 'submitting' ? 'TRANSMITTING...' : 'SEND_MESSAGE'}
            </button>

            {/* Feedback Banners */}
            {status === 'success' && (
              <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-start gap-3 text-xs sm:text-sm text-emerald-400 font-mono">
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block">TRANSMISSION_COMPLETE</span>
                  <span className="text-xs mt-0.5 block">Your message has been secure-routed. I will contact you shortly.</span>
                </div>
              </div>
            )}

            {status === 'error' && (
              <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20 flex items-start gap-3 text-xs sm:text-sm text-red-400 font-mono">
                <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block">TRANSMISSION_ERROR</span>
                  <span className="text-xs mt-0.5 block">Failed to route message. Please email me directly at sharonbiju717@gmail.com.</span>
                </div>
              </div>
            )}

          </form>
        </div>

      </div>

    </section>
  );
};

export default Contact;

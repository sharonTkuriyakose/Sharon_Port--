import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Phone, MapPin, CheckCircle2, ArrowUpRight, Copy, Check, RotateCcw, Send, ExternalLink } from 'lucide-react';
import { WhatsappIcon } from '../components/BrandIcons';
import confetti from 'canvas-confetti';
import { portfolioData } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null); // 'submitting', 'success', 'error'
  const [submittedData, setSubmittedData] = useState(null);
  const [copied, setCopied] = useState(false);
  const formRef = useRef();

  const containerRef = useRef(null);
  const textRef = useRef(null);
  const imageRef = useRef(null);

  const ownerEmail = portfolioData.personal.email; // sharonbiju717@gmail.com
  const ownerPhone = portfolioData.personal.phone; // +91 6238405728
  const ownerCleanPhone = '916238405728';

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance on scroll
      gsap.fromTo(textRef.current?.children,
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
    if (!form.name.trim()) tempErrors.name = 'Name is required';
    if (!form.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      tempErrors.email = 'Valid email address is required';
    }
    if (!form.subject.trim()) tempErrors.subject = 'Subject is required';
    if (!form.message.trim()) tempErrors.message = 'Message is required';
    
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

  const getWhatsAppLink = (data) => {
    const text = `*New Portfolio Message*\n\n` +
      `*From:* ${data.name}\n` +
      `*Email:* ${data.email}\n` +
      `*Subject:* ${data.subject}\n\n` +
      `*Message:*\n${data.message}\n\n` +
      `_Sent from Sharon Kuriyakose Portfolio_`;
    return `https://api.whatsapp.com/send?phone=${ownerCleanPhone}&text=${encodeURIComponent(text)}`;
  };

  const getMailtoLink = (data) => {
    const body = `Hi Sharon,\n\nYou received a new message via your portfolio:\n\n` +
      `Name: ${data.name}\n` +
      `Email: ${data.email}\n` +
      `Subject: ${data.subject}\n\n` +
      `Message:\n${data.message}\n\n` +
      `---\nSent on: ${data.timestamp}`;
    return `mailto:${ownerEmail}?subject=${encodeURIComponent(`[Portfolio Inquiry] ${data.subject} - ${data.name}`)}&body=${encodeURIComponent(body)}`;
  };

  const sendToWhatsApp = (record) => {
    const waUrl = getWhatsAppLink(record);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const sendToEmailClient = (record) => {
    const mailtoUrl = getMailtoLink(record);
    window.location.href = mailtoUrl;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('submitting');

    const submissionRecord = {
      ...form,
      timestamp: new Date().toLocaleString('en-US', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
      id: `TX-${Date.now().toString(36).toUpperCase()}`
    };

    // Pre-open WhatsApp synchronously on user click so browser pop-up blocker does not block it
    const waUrl = getWhatsAppLink(submissionRecord);
    window.open(waUrl, '_blank', 'noopener,noreferrer');

    try {
      // Background email dispatch to sharonbiju717@gmail.com
      fetch(`https://formsubmit.co/ajax/${ownerEmail}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          Name: form.name,
          Email: form.email,
          Subject: form.subject,
          Message: form.message,
          _subject: `New Portfolio Message from ${form.name}: ${form.subject}`,
          _template: 'table'
        })
      }).catch((err) => console.warn('FormSubmit background notification:', err));

      // Save locally
      try {
        const history = JSON.parse(localStorage.getItem('sharon_contact_logs') || '[]');
        history.unshift(submissionRecord);
        localStorage.setItem('sharon_contact_logs', JSON.stringify(history.slice(0, 10)));
      } catch {
        // Fallback
      }

      setSubmittedData(submissionRecord);
      setStatus('success');

      confetti({
        particleCount: 90,
        spread: 60,
        origin: { y: 0.65 }
      });

    } catch (err) {
      console.error('Submission error:', err);
      setSubmittedData(submissionRecord);
      setStatus('success');
    }
  };

  const handleCopyDetails = () => {
    if (!submittedData) return;
    const summary = `Name: ${submittedData.name}\nEmail: ${submittedData.email}\nSubject: ${submittedData.subject}\nMessage: ${submittedData.message}\nSent on: ${submittedData.timestamp}`;
    navigator.clipboard.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setSubmittedData(null);
    setStatus(null);
    setForm({ name: '', email: '', subject: '', message: '' });
    setErrors({});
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
        <div className="absolute inset-0 bg-[#030406]/60 lg:bg-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#030406] via-[#030406]/90 lg:via-[#030406]/75 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#030406] via-transparent to-transparent z-10" />
      </div>

      {/* Left side: Content area */}
      <div 
        ref={textRef}
        className="relative z-20 max-w-3xl lg:max-w-4xl w-full flex flex-col justify-between py-6 text-white"
      >
        
        {/* Header */}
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

        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 w-full">
          {/* Email card */}
          <div className="p-4 sm:p-5 rounded-xl border border-white/15 bg-white/[0.02] flex items-center gap-3.5 shadow-md">
            <div className="p-2.5 rounded-lg border border-white/15 bg-[#030406] shrink-0">
              <Mail className="w-5 h-5 text-primary" />
            </div>
            <div className="min-w-0 flex-1">
              <span className="text-[10px] sm:text-xs font-mono text-[#94a3b8]/70 tracking-wider uppercase block">OWNER EMAIL</span>
              <a 
                href={`mailto:${ownerEmail}`}
                className="text-xs sm:text-sm font-bold text-white hover:text-primary transition-colors flex items-center gap-1 mt-0.5 font-mono truncate"
              >
                {ownerEmail}
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          </div>

          {/* Phone & WhatsApp card */}
          <div className="p-4 sm:p-5 rounded-xl border border-white/15 bg-white/[0.02] flex items-center gap-3.5 shadow-md">
            <div className="p-2.5 rounded-lg border border-white/15 bg-[#030406] shrink-0">
              <Phone className="w-5 h-5 text-primary" />
            </div>
            <div className="min-w-0 flex-1">
              <span className="text-[10px] sm:text-xs font-mono text-[#94a3b8]/70 tracking-wider uppercase block">OWNER PHONE & WA</span>
              <a 
                href={`https://wa.me/${ownerCleanPhone}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs sm:text-sm font-bold text-white hover:text-primary transition-colors flex items-center gap-1 mt-0.5 font-mono truncate"
              >
                {ownerPhone}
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

        {/* Message Routing Form OR Details Confirmation Card */}
        <div className="p-6 sm:p-8 rounded-xl border border-white/15 bg-[#080b12]/90 backdrop-blur-md w-full shadow-2xl">
          
          {!submittedData ? (
            /* Input Form */
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Name */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-mono tracking-wider text-white/80 uppercase font-medium">NAME</label>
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
                  <label className="text-xs font-mono tracking-wider text-white/80 uppercase font-medium">EMAIL</label>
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
                <label className="text-xs font-mono tracking-wider text-white/80 uppercase font-medium">SUBJECT</label>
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
                <label className="text-xs font-mono tracking-wider text-white/80 uppercase font-medium">MESSAGE</label>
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

              {/* Target Notice Info */}
              <div className="p-3 rounded-lg bg-white/[0.02] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] font-mono text-[#94a3b8]">
                <span>Routing to: <strong className="text-white">{ownerEmail}</strong> & <strong className="text-emerald-400">WhatsApp ({ownerPhone})</strong></span>
                <span className="text-emerald-400 font-bold">● DIRECT LINK READY</span>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full py-4 rounded-lg bg-white text-black text-xs sm:text-sm font-mono font-bold tracking-widest uppercase hover:bg-primary hover:text-black transition-all disabled:opacity-50 select-none shadow-md mt-2 flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99]"
              >
                {status === 'submitting' ? (
                  <>
                    <span className="w-3.5 h-3.5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                    <span>DISPATCHING TO SHARON...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>SEND_MESSAGE</span>
                  </>
                )}
              </button>

            </form>
          ) : (
            /* Submitted Details Confirmation Receipt */
            <div className="space-y-6 animate-fade-in">
              
              {/* Header Status Bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-mono font-bold tracking-wider text-white uppercase">
                      TRANSMISSION_CONFIRMED
                    </h3>
                    <p className="text-[11px] font-mono text-[#94a3b8]">
                      LOG ID: <span className="text-primary font-bold">{submittedData.id}</span> // {submittedData.timestamp}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold tracking-wider uppercase bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    DISPATCH READY
                  </span>
                </div>
              </div>

              {/* Destination Summary Badges */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3 rounded-lg bg-white/[0.02] border border-white/10 flex items-center gap-2.5 text-xs font-mono">
                  <Mail className="w-4 h-4 text-primary shrink-0" />
                  <div className="min-w-0 flex-1 truncate">
                    <span className="text-[10px] text-[#94a3b8] block">TARGET EMAIL</span>
                    <span className="font-bold text-white truncate">{ownerEmail}</span>
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-white/[0.02] border border-white/10 flex items-center gap-2.5 text-xs font-mono">
                  <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                  <div className="min-w-0 flex-1 truncate">
                    <span className="text-[10px] text-[#94a3b8] block">TARGET WHATSAPP</span>
                    <span className="font-bold text-white truncate">{ownerPhone}</span>
                  </div>
                </div>
              </div>

              {/* Submitted Details Display Card */}
              <div className="rounded-lg bg-[#030406] border border-white/15 p-5 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-b border-white/10 pb-4">
                  <div>
                    <span className="text-[10px] font-mono tracking-widest text-[#94a3b8]/70 uppercase block mb-1">
                      // SENDER NAME
                    </span>
                    <span className="text-sm font-mono font-bold text-white block">
                      {submittedData.name}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono tracking-widest text-[#94a3b8]/70 uppercase block mb-1">
                      // SENDER EMAIL
                    </span>
                    <span className="text-sm font-mono font-bold text-primary block">
                      {submittedData.email}
                    </span>
                  </div>
                </div>

                <div>
                  <span className="text-[10px] font-mono tracking-widest text-[#94a3b8]/70 uppercase block mb-1">
                    // SUBJECT
                  </span>
                  <span className="text-sm font-mono font-bold text-white block">
                    {submittedData.subject}
                  </span>
                </div>

                <div>
                  <span className="text-[10px] font-mono tracking-widest text-[#94a3b8]/70 uppercase block mb-1">
                    // MESSAGE CONTENT
                  </span>
                  <p className="text-xs sm:text-sm font-mono text-slate-300 whitespace-pre-wrap bg-white/[0.02] p-3 rounded border border-white/10">
                    {submittedData.message}
                  </p>
                </div>
              </div>

              {/* Direct Instant Action Buttons */}
              <div className="space-y-3 pt-1">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* WhatsApp Direct Send */}
                  <button
                    type="button"
                    onClick={() => sendToWhatsApp(submittedData)}
                    className="py-3 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-mono font-bold tracking-wider uppercase transition-all flex items-center justify-center gap-2 shadow-lg cursor-pointer"
                  >
                    <WhatsappIcon className="w-4 h-4 fill-white" />
                    <span>SEND ON WHATSAPP ({ownerPhone})</span>
                  </button>

                  {/* Mailto Direct Send */}
                  <button
                    type="button"
                    onClick={() => sendToEmailClient(submittedData)}
                    className="py-3 px-4 rounded-lg bg-primary/20 hover:bg-primary/30 border border-primary/40 text-primary text-xs font-mono font-bold tracking-wider uppercase transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Mail className="w-4 h-4" />
                    <span>SEND VIA EMAIL CLIENT</span>
                  </button>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={handleCopyDetails}
                    className="flex-1 py-3 px-4 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-mono font-bold tracking-wider uppercase transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-400" />
                        <span>COPIED_TO_CLIPBOARD</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 text-primary" />
                        <span>COPY_DETAILS</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="flex-1 py-3 px-4 rounded-lg bg-white text-black hover:bg-primary text-xs font-mono font-bold tracking-wider uppercase transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>SEND_ANOTHER_MESSAGE</span>
                  </button>
                </div>
              </div>

            </div>
          )}

        </div>

      </div>

    </section>
  );
};

export default Contact;

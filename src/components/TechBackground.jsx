import React from 'react';

/**
 * TechBackground
 * High-tech developer background featuring cyber grid, floating code tags,
 * glowing circuit nodes, and ambient developer aesthetics.
 */
export default function TechBackground() {
  const codeSnippets = [
    { text: '<React.Component />', top: '12%', left: '8%', delay: '0s', duration: '18s' },
    { text: 'const dev = "Sharon Kuriyakose";', top: '22%', right: '10%', delay: '2s', duration: '22s' },
    { text: 'Node.js & Express // RESTful APIs', top: '38%', left: '5%', delay: '4s', duration: '20s' },
    { text: 'MongoDB.connect(CLUSTER_URI)', top: '48%', right: '8%', delay: '1s', duration: '19s' },
    { text: 'Java::Spring & Algorithms', top: '62%', left: '10%', delay: '3s', duration: '24s' },
    { text: 'HTTP/2 200 OK // JWT_AUTH', top: '75%', right: '12%', delay: '5s', duration: '21s' },
    { text: 'git commit -m "production build"', top: '88%', left: '7%', delay: '2.5s', duration: '23s' },
  ];

  return (
    <div className="fixed inset-0 -z-10 w-full h-full pointer-events-none overflow-hidden select-none">
      {/* Deep Dark Base */}
      <div className="absolute inset-0 bg-[#030406]" />

      {/* Cyber Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.14] sm:opacity-[0.18]"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.08) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.08) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Radial Dot Matrix Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage: 'radial-gradient(rgba(56, 189, 248, 0.35) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      {/* Ambient Glowing Color Orbs */}
      <div className="absolute top-[5%] left-[10%] w-[500px] h-[500px] rounded-full bg-cyan-500/10 blur-[150px] animate-pulse pointer-events-none" style={{ animationDuration: '8s' }} />
      <div className="absolute top-[40%] right-[5%] w-[600px] h-[600px] rounded-full bg-emerald-500/8 blur-[160px] pointer-events-none" />
      <div className="absolute top-[70%] left-[15%] w-[550px] h-[550px] rounded-full bg-blue-600/10 blur-[150px] pointer-events-none" />

      {/* Floating Developer Code Watermarks (Subtle, sleek, developer-themed) */}
      <div className="hidden md:block absolute inset-0">
        {codeSnippets.map((snippet, idx) => (
          <div
            key={idx}
            className="absolute font-mono text-[11px] sm:text-xs text-white/[0.07] tracking-wider uppercase whitespace-nowrap"
            style={{
              top: snippet.top,
              left: snippet.left,
              right: snippet.right,
              animation: `floatDrift ${snippet.duration} ease-in-out infinite alternate`,
              animationDelay: snippet.delay,
            }}
          >
            <span className="text-primary/15 font-bold mr-1.5">{`//`}</span>
            {snippet.text}
          </div>
        ))}
      </div>

      {/* Vignette Overlay for focus on content */}
      <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#030406]/40 to-[#030406]/90 pointer-events-none" />

      {/* Keyframe animation styling */}
      <style>{`
        @keyframes floatDrift {
          0% {
            transform: translateY(0px) translateX(0px);
          }
          50% {
            transform: translateY(-15px) translateX(10px);
          }
          100% {
            transform: translateY(15px) translateX(-10px);
          }
        }
      `}</style>
    </div>
  );
}

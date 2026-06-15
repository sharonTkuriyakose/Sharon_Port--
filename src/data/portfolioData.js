export const portfolioData = {
  personal: {
    name: "Sharon T Kuriyakose",
    title: "Full Stack Developer",
    location: "Namakkal, Tamil Nadu, India",
    email: "sharonbiju717@gmail.com",
    phone: "+91 6238405728",
    whatsapp: "https://wa.me/916238405728",
    github: "https://github.com/sharonTkuriyakose",
    linkedin: "https://linkedin.com",
    resumeUrl: "/Sharon_CV.pdf",
    tagline: "Building high-performance, secure, and visually stunning Full Stack applications.",
    bio: "Passionate Full Stack Developer with a knack for building seamless, end-to-end digital solutions. My expertise lies in architecting scalable web applications using React, Node.js, and MongoDB, ensuring both high performance and an intuitive user experience. I also enjoy programming in Java, which I utilize to build efficient algorithms and data-driven systems. Driven by the challenge of turning ideas into clean, functional code, I am constantly learning and evolving to build technology that makes a meaningful impact."
  },
  stats: [
    { label: "B.Tech IT CGPA", value: "8.04" },
    { label: "Major Projects", value: "3+" },
    { label: "Skills Mastered", value: "12+" }
  ],
  skills: {
    software: [
      { name: "ReactJS", level: 90, icon: "FaReact", color: "text-cyan-400" },
      { name: "Node.js & Express", level: 85, icon: "FaNodeJs", color: "text-green-400" },
      { name: "MongoDB & SQL", level: 80, icon: "SiMongodb", color: "text-green-500" },
      { name: "Java Programming", level: 85, icon: "FaJava", color: "text-orange-500" },
      { name: "API Integration & Postman", level: 90, icon: "SiPostman", color: "text-orange-400" }
    ],
    tools: [
      { name: "Git & GitHub", icon: "FaGithub" },
      { name: "Tailwind CSS", icon: "SiTailwindcss" },
      { name: "Vite JS", icon: "SiVite" },
      { name: "Postman API", icon: "SiPostman" }
    ],
    designSkills: [
      "Responsive Layouts",
      "API Testing (Postman)",
      "Database Architecture",
      "Authentication (JWT, OAuth)",
      "AES-based Encryption",
      "State Management",
      "Three.js 3D Visuals",
      "Git & Collaborative Workflows"
    ],
    whatICanDo: [
      "End-to-End MERN Applications",
      "Secure Encrypted Data Handling",
      "AI API Integrations (Groq AI)",
      "3D Product Visualizations",
      "Database Modeling & Queries",
      "RESTful API Development"
    ],
    coreFocus: [
      { name: "Algorithms", icon: "Code" },
      { name: "Architecture", icon: "Cpu" },
      { name: "Security", icon: "Shield" },
      { name: "Optimization", icon: "Zap" }
    ]
  },
  services: [
    {
      title: "Full Stack Development",
      description: "End-to-end application development using the MERN stack. Seamless integration between responsive React frontends and scalable Node.js/Express backends.",
      icon: "Layers"
    },
    {
      title: "Secure API Development",
      description: "Designing and building secure, performant RESTful APIs. Experience with JWT validation, encryption techniques, and comprehensive testing with Postman.",
      icon: "Shield"
    },
    {
      title: "3D Visual Integrations",
      description: "Bringing web applications to life with interactive 3D elements, product configurators, and micro-interactions using Three.js and React Three Fiber.",
      icon: "Box"
    },
    {
      title: "Database Architecture",
      description: "Structuring SQL and NoSQL databases (MySQL & MongoDB) for speed, efficiency, and logical relationship mappings.",
      icon: "Database"
    }
  ],
  projects: [
    {
      id: "cybersecure-hub",
      title: "CyberSecure-Hub",
      category: "Security",
      description: "A secure browser-based cybersecurity platform for managing credentials, notes, and encrypted files.",
      longDescription: "CyberSecure-Hub is a secure vault designed for high-security credential and document management. It solves the critical challenge of client-side encryption and secure storage in browser environments.",
      tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Supabase", "AES Encryption", "JWT"],
      features: [
        "AES-256 Client-Side Encryption for secure notes",
        "JWT-based User Session Authentication",
        "Supabase storage integration for secure file management",
        "Glow-animated responsive dashboard"
      ],
      challenges: "Ensuring that file encryption and decryption happen seamlessly on the client side without putting heavy loads on the browser thread, while protecting credentials in transit.",
      impact: "Zero-knowledge encryption design: even the database administrator cannot access user passwords or file contents.",
      github: "https://github.com/sharonTkuriyakose/CyberSecure-Hub",
      live: "https://sharon-cyberhub.vercel.app/"
    },
    {
      id: "resume-analyzer",
      title: "AI Resume Analyzer",
      category: "AI",
      description: "AI-powered tool that parses resumes, calculates industry readiness scores, and generates learning roadmaps.",
      longDescription: "AI Resume Analyzer helps job seekers identify gaps in their skillset. It automatically reads resume text and returns structured development roadmaps using advanced LLM APIs.",
      tech: ["React.js", "Node.js", "Express.js", "Groq AI API", "Tailwind CSS", "Framer Motion"],
      features: [
        "AI parsing of uploaded/copied resumes",
        "Groq AI integration for instant skill-gap reports",
        "Automated roadmap generation with custom learning links",
        "Interactive score visualizer"
      ],
      challenges: "Parsing messy resume formats and constructing high-fidelity prompts for the LLM that reliably return clean, structured JSON schemas.",
      impact: "Reduced skill-gap analysis time from hours of manual search to under 5 seconds of automated scanning.",
      github: "https://github.com/sharonTkuriyakose/resume-analyzer",
      live: "https://intell-path.vercel.app/"
    },
    {
      id: "smart-commerce-hub",
      title: "Smart Commerce Hub",
      category: "3D & E-commerce",
      description: "MERN e-commerce platform combining 3D product views with real-time inventory analytics.",
      longDescription: "Smart Commerce Hub bridges high-fidelity 3D models with modern shopping portals. Users can interact with products in real-time, inspect texture details, and watch real-time order statistics updates.",
      tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Three.js", "React Three Fiber", "GSAP"],
      features: [
        "Interactive 3D model inspector (orbit, pan, scale)",
        "Real-time order and inventory analytics dashboards",
        "Dynamic cart and checkout flows",
        "Sleek glassmorphic controls"
      ],
      challenges: "Optimizing heavy 3D GLTF models so they load within a second on mobile viewports without blocking main UI render loops.",
      impact: "Increased interactive dwell time by 40% using immersive 3D mockups instead of standard static photos.",
      github: "https://github.com/sharonTkuriyakose/E_Commerce",
      live: "https://sharon-portfolio-five.vercel.app/"
    }
  ],
  experience: [
    {
      year: "2023 - 2027",
      role: "B.Tech in Information Technology",
      company: "K S Rangasamy College of Technology, Namakkal",
      description: "Currently pursuing B.Tech in IT. I am an active developer in the college tech community, focusing on building robust full-stack applications and automated tools.",
      type: "education"
    },
    {
      year: "2025",
      role: "Full Stack Developer (Projects)",
      company: "Academic & Personal Projects Portfolio",
      description: "Designed, tested, and shipped multiple production-ready web applications (MERN stack). Mastered REST API architecture, JWT verification, and Supabase integration.",
      type: "experience"
    }
  ]
};

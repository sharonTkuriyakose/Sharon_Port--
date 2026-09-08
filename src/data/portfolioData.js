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
    bio: "Passionate Full Stack Developer with knowledge in MERN Stack including MongoDB, Express.js, React.js, and Node.js. Strong understanding of computer fundamentals such as operating systems and networking. Enjoys programming in Java and building efficient solutions. Skilled in developing and integrating RESTful APIs for web applications. Gained practical experience through building multiple personal projects. Committed to developing scalable, maintainable, and high-quality software solutions."
  },
  stats: [
    { label: "B.Tech IT CGPA", value: "8.05" },
    { label: "Major Projects", value: "3+" },
    { label: "Certifications", value: "3" }
  ],
  skills: {
    software: [
      { name: "ReactJS", level: 90, icon: "FaReact", color: "text-cyan-400" },
      { name: "Node.js & Express", level: 85, icon: "FaNodeJs", color: "text-green-400" },
      { name: "MongoDB & MySQL", level: 85, icon: "SiMongodb", color: "text-green-500" },
      { name: "Java Programming", level: 85, icon: "FaJava", color: "text-orange-500" },
      { name: "RESTful APIs & Postman", level: 90, icon: "SiPostman", color: "text-orange-400" }
    ],
    tools: [
      { name: "Git & GitHub", icon: "FaGithub" },
      { name: "Postman API", icon: "SiPostman" },
      { name: "Tailwind CSS", icon: "SiTailwindcss" },
      { name: "Vite JS", icon: "SiVite" }
    ],
    designSkills: [
      "Responsive Web Design",
      "RESTful API Architecture",
      "Database Architecture (MySQL, MongoDB)",
      "Authentication (JWT)",
      "AES-256 Client Encryption",
      "State Management",
      "AI API Integrations (Gemini, Groq)",
      "Collaborative Git Workflows"
    ],
    whatICanDo: [
      "End-to-End MERN Applications",
      "AI API Integrations (Gemini AI & Groq AI)",
      "AES-256 Encrypted Security Vaults",
      "Dynamic Data Visualizations (Recharts)",
      "Cloudinary Media Pipeline Management",
      "Scalable RESTful API Services"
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
      title: "Full Stack MERN Development",
      description: "End-to-end web applications with React on the frontend and Node.js/Express with MongoDB on the backend, ensuring speed and reliability.",
      icon: "Layers"
    },
    {
      title: "RESTful API Design & Testing",
      description: "Designing, building, and thoroughly testing secure RESTful APIs using Node.js, Express, and Postman with JWT authentication.",
      icon: "Shield"
    },
    {
      title: "AI & Data Visual Integration",
      description: "Integrating modern LLM APIs (Gemini AI, Groq AI) with dynamic chart visualizations and cloud media pipelines.",
      icon: "Box"
    },
    {
      title: "Database Modeling (SQL & NoSQL)",
      description: "Structuring MySQL relational tables and MongoDB document collections for high-throughput, structured data integrity.",
      icon: "Database"
    }
  ],
  projects: [
    {
      id: "cyberhub",
      title: "Cyberhub",
      category: "Security",
      description: "A personal security vault where users can safely store passwords, encrypted files, and notes, protected using AES-256 encryption and JWT-based authentication.",
      longDescription: "Cyberhub is a personal security vault designed for secure credential and document management. It features AES-256 client-side encryption and JWT-based authentication to protect user privacy and sensitive files.",
      tech: ["Node.js", "Express.js", "React.js", "MongoDB", "Supabase Storage", "AES-256"],
      features: [
        "AES-256 client-side encryption for secure notes and credentials",
        "JWT-based user session authentication",
        "Integrated Supabase storage for encrypted file management",
        "Scalable storage architecture with MongoDB"
      ],
      challenges: "Ensuring zero-knowledge security so that file decryption only occurs on the client device without exposing unencrypted secrets over the wire.",
      impact: "Provides ironclad client-side privacy where even administrators cannot read the encrypted user notes or credentials.",
      github: "https://github.com/sharonTkuriyakose/CyberSecure-Hub",
      live: "https://sharon-cyberhub.vercel.app/"
    },
    {
      id: "resume-analyzer",
      title: "Resume Analyzer",
      category: "AI",
      description: "An AI-powered tool that reads a user's resume, compares it against real job requirements, and generates a personalized roadmap of skills to learn next.",
      longDescription: "Resume Analyzer evaluates user resumes against real-world industry requirements and dynamically generates structured career development roadmaps with custom learning resources.",
      tech: ["Node.js", "Express.js", "React.js", "Groq AI Engine", "Tailwind CSS"],
      features: [
        "AI parsing of uploaded resumes against actual job market benchmarks",
        "Integrated Groq AI engine to compute industry readiness scores",
        "Automated personalized roadmap generation with custom learning links",
        "Fast response times and interactive score breakdown"
      ],
      challenges: "Parsing varied resume layouts and engineering resilient prompts for the LLM to output consistent structured JSON schemas.",
      impact: "Drastically simplifies career preparation by giving candidates instant, actionable feedback in seconds.",
      github: "https://github.com/sharonTkuriyakose/resume-analyzer",
      live: "https://intell-path.vercel.app/"
    },
    {
      id: "football-hub",
      title: "Football Hub",
      category: "AI & Analytics",
      description: "An AI-driven sports transfer market advisor where users can analyze player statistics, evaluate transfer potential, and generate comprehensive reports.",
      longDescription: "Football Hub is an intelligent sports transfer advisor platform. Powered by Gemini AI and real-time football APIs, it enables users to analyze in-depth player statistics, evaluate transfer potentials, and generate actionable scouting reports.",
      tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Gemini AI API", "Cloudinary", "Recharts"],
      features: [
        "Gemini AI integration for intelligent scouting and transfer advisory reports",
        "Real-time football API integration for up-to-date player statistics",
        "Integrated Cloudinary for seamless media and athlete asset management",
        "Recharts integration for dynamic visual charts and transfer market analysis"
      ],
      challenges: "Combining real-time football API statistics with Gemini AI to generate accurate, context-aware scouting advice.",
      impact: "Equips sports enthusiasts and scouts with dynamic visual metrics and AI-driven transfer intelligence.",
      github: "https://github.com/sharonTkuriyakose",
      live: "https://sharon-portfolio-five.vercel.app/"
    }
  ],
  certifications: [
    {
      title: "RESTful API Design with Node, Express, and MongoDB",
      issuer: "Infosys Springboard",
      year: "2025"
    },
    {
      title: "Data Structure and Algorithm",
      issuer: "Infosys Springboard",
      year: "2025"
    },
    {
      title: "Introduction to Frontend Development",
      issuer: "Udemy",
      year: "2024"
    }
  ],
  experience: [
    {
      year: "2023 - 2027",
      role: "B.Tech in Information Technology",
      company: "K S Rangasamy College of Technology, Namakkal",
      description: "Pursuing B.Tech in IT with a 8.05 CGPA (upto 5th sem). Strong focus on MERN stack web development, Java programming, OS, and Computer Networks.",
      type: "education"
    },
    {
      year: "2024 - 2025",
      role: "Full Stack Projects & Certifications",
      company: "Personal & Academic Innovations",
      description: "Built and deployed Cyberhub, AI Resume Analyzer, and Football Hub. Completed Infosys Springboard certifications in REST APIs and DSA.",
      type: "experience"
    }
  ]
};

import { Project, ServiceItem, TimelineItem, TechItem } from './types';
import ayanPortrait from './assets/images/ayan_portrait_1786554698643.jpg';
import aziPreview from './assets/images/azi_assistant_preview_1797269946853.jpg';
import weddingPreview from './assets/images/wedding_sites_preview_1786554731522.jpg';
import growgenPreview from './assets/images/growgen_platform_preview_1786639275718.jpg';
import shadowPreview from './assets/images/shadow_ai_preview_1786808781735.jpg';
import cybershieldPreview from './assets/images/cybershield_preview_1786809891248.jpg';
import hackversePreview from './assets/images/hackverse_preview_1786810488460.jpg';
import edutrackPreview from './assets/images/edutrack_preview_1786812386582.jpg';
import aiTradeHelperPreview from './assets/images/ai_trade_helper_preview_1792477925661.jpg';
import agriOnePreview from './assets/images/agrione_platform_preview_1792477942256.jpg';
import athletixPreview from './assets/images/athletix_preview_1794893241813.jpg';
import fruitElementalShiftPreview from './assets/images/fruit_elemental_shift_preview_1794895437185.jpg';

export const PORTRAIT_IMAGE = ayanPortrait;

export const DEVELOPER_INFO = {
  name: "AYAN NAGARI",
  title: "BCA Student • Developer • AI Enthusiast",
  headline: "BUILDING IDEAS INTO REAL-WORLD DIGITAL EXPERIENCES",
  tagline: "I build AI-powered applications, modern websites, and digital experiences that turn ideas into working products.",
  bioHeader: "Hi, I'm Ayan 👋",
  bioText: "I'm a BCA student and passionate developer who enjoys turning ideas into functional, modern, and engaging digital experiences. My interests span across Artificial Intelligence, software development, web development, automation, and UI/UX. I believe the best way to learn technology is by building real projects.",
  corePhilosophy: "Learn. Build. Experiment. Repeat. I don't want to just learn technologies — I want to build with them.",
  currentlyExploring: ["AI", "Full-Stack Development", "Automation", "Modern Web Experiences"],
  socialLinks: {
    instagram: "https://www.instagram.com/ayan_nagari__110",
    instagramHandle: "ayan_nagari__110",
    linkedin: "https://www.linkedin.com/in/ayan-nagari-429162377",
    linkedinHandle: "ayan-nagari-429162377",
    discordHandle: "ayannagari_110"
  }
};

export const SERVICES: ServiceItem[] = [
  {
    id: "ai-dev",
    title: "AI DEVELOPMENT",
    icon: "Bot",
    badge: "🤖 INTELLIGENCE",
    description: "Building intelligent applications and AI assistants using modern AI technologies, APIs, voice interaction, automation, and memory systems.",
    features: [
      "Voice Interaction & TTS/STT Integrations",
      "Gemini API & LLM Agent Orchestration",
      "Persistent Context & Memory Systems",
      "System Automation & Autonomous Tasks"
    ],
    codeSnippet: `const assistant = new AZI({
  memory: true,
  ragKnowledge: '/knowledge/*.json',
  model: 'gemini-4-hydrogen'
});`
  },
  {
    id: "web-dev",
    title: "WEB DEVELOPMENT",
    icon: "Globe",
    badge: "🌐 INTERACTIVE",
    description: "Creating responsive, modern, and interactive websites with clean interfaces, smooth animations, and user-focused experiences.",
    features: [
      "React 19 & Tailwind CSS V4 Architecture",
      "GSAP & Framer Motion Dynamic Physics",
      "Full-Stack Express & REST API Backends",
      "Performance & SEO Optimization"
    ],
    codeSnippet: `<motion.div 
  whileHover={{ scale: 1.05 }}
  className="glass-panel p-6 border-[#D4FF00]"
/>`
  },
  {
    id: "software-dev",
    title: "SOFTWARE DEVELOPMENT",
    icon: "Monitor",
    badge: "🖥️ AUTOMATION",
    description: "Developing desktop applications, automation tools, and software solutions designed to make everyday tasks easier and smarter.",
    features: [
      "Python Automation & System Control Scripts",
      "Java Desktop & OOP Applications",
      "Database Modeling with SQL & NoSQL",
      "Cross-Platform Workflow Tools"
    ],
    codeSnippet: `def execute_system_task(command):
    res = system_agent.run(command)
    return res.status`
  },
  {
    id: "digital-exp",
    title: "DIGITAL EXPERIENCES",
    icon: "Palette",
    badge: "🎨 UI / UX",
    description: "Combining technology and design to create websites and applications that are both functional and visually engaging.",
    features: [
      "High-Contrast Modern Dark UI Aesthetic",
      "Micro-Interactions & Custom Cursors",
      "3D Tilt Cards & Fluid Card Stack Layouts",
      "Accessible & Responsive Design"
    ],
    codeSnippet: `const cursor = useCustomCursor({
  magnetism: true,
  accentColor: '#D4FF00'
});`
  }
];

export const TIMELINE: TimelineItem[] = [
  {
    year: "2025",
    title: "Started Coding & Web Development",
    description: "Learned programming fundamentals, HTML, CSS, JavaScript, and Java. Built first interactive web projects and responsive UI prototypes.",
    tags: ["HTML/CSS", "JavaScript", "Java", "Web Fundamentals"]
  },
  {
    year: "2026",
    title: "AI & Advanced Projects",
    description: "Expanded into AI-powered applications, personal AI assistants (Shadow AI, AZI), Gemini Live API, system automation scripts, and React frameworks.",
    tags: ["Python", "Gemini API", "AZI", "React", "Node.js"]
  },
  {
    year: "NOW",
    title: "Building & Learning",
    description: "Continuously exploring emerging technologies, multi-agent frameworks, full-stack systems, and turning real ideas into working products.",
    tags: ["Full-Stack", "Voice AI", "Automation", "Tailwind CSS"],
    isCurrent: true
  }
];

export const TECH_STACK: TechItem[] = [
  // Languages
  { name: "Python", category: "Languages", icon: "FileCode", tag: "AI / Automation" },
  { name: "Java", category: "Languages", icon: "Coffee", tag: "OOP / Software" },
  { name: "JavaScript", category: "Languages", icon: "Code2", tag: "Web ES6+" },
  { name: "HTML5", category: "Languages", icon: "Layout", tag: "Semantic UI" },
  { name: "CSS3", category: "Languages", icon: "Paintbrush", tag: "Styling & Motion" },

  // Web & Frameworks
  { name: "React", category: "Web & Frameworks", icon: "Atom", tag: "UI Engineering" },
  { name: "Tailwind CSS", category: "Web & Frameworks", icon: "Sparkles", tag: "Modern Styling" },
  { name: "Node.js", category: "Web & Frameworks", icon: "Server", tag: "Backend Runtime" },

  // AI & APIs
  { name: "REST APIs", category: "AI & APIs", icon: "Network", tag: "Express / JSON" },
  { name: "Gemini API", category: "AI & APIs", icon: "Cpu", tag: "LLMs & Multimodal" },
  { name: "OpenAI API", category: "AI & APIs", icon: "Bot", tag: "AI Integration" },

  // Databases & Tools
  { name: "PostgreSQL", category: "Databases & Tools", icon: "Database", tag: "Relational DB" },
  { name: "Supabase", category: "Databases & Tools", icon: "HardDrive", tag: "Backend & DB" },
  { name: "Git & GitHub", category: "Databases & Tools", icon: "GitBranch", tag: "Version Control" },
  { name: "VS Code", category: "Databases & Tools", icon: "Terminal", tag: "Code Editor" },
  { name: "Vercel", category: "Databases & Tools", icon: "Cloud", tag: "Deployment" }
];

export const PROJECTS: Project[] = [
  {
    id: "ai-trade-helper",
    title: "📈 AI TRADE HELPER — Market Decision Support",
    subtitle: "AI-Assisted Financial Analysis & Decision Support",
    tagline: "Intelligent Market Analysis. Structured Decision Support.",
    category: "fintech",
    overview: "AI Trade Helper is designed to help users understand market information through AI-assisted analysis, market insights, and structured decision support. It provides multi-indicator trend evaluation, dynamic candlestick charting, and objective risk-awareness summaries without fabricated claims.",
    highlights: [
      "AI-Assisted Market Analysis & Indicator Synthesis",
      "Market Trend Visualization & Interactive Candlestick Charts",
      "Trading Insights & Structured Decision-Support Summaries",
      "Technical Indicator Overlays (RSI, MACD, 20/50/200-period SMAs)",
      "Interactive Dashboard & Financial Data Presentation",
      "Risk-Awareness Scoring & Analytical Volatility Insights"
    ],
    techStack: ["Python", "React", "TypeScript", "Tailwind CSS", "Financial APIs", "Technical Indicators"],
    image: aiTradeHelperPreview,
    githubUrl: "https://github.com/ayannagari53-create/ai-trade-helper",
    liveUrl: "#",
    featured: true,
    demoType: "ai-trade-helper",
    problemStatement: "Traders and market researchers often experience information overload, disjointed technical indicators, and emotional biases during volatile trading sessions. Synthesizing disparate chart patterns into cohesive, objective risk assessments is difficult without dedicated tooling.",
    proposedSolution: "AI Trade Helper unifies technical indicator computation (RSI, MACD, Moving Averages) with an AI-assisted analysis layer. The platform transforms raw market trends into structured, transparent decision-support briefs, highlighting key support/resistance levels and explicit risk-awareness warnings.",
    roleAndContributions: "Engineered full-stack architecture, financial data ingestion pipelines, technical indicator logic (RSI, MACD, SMA), interactive canvas charts, and structured decision-support generation.",
    challengesAndImplementation: "Designing an ultra-responsive client-side charting canvas while enforcing strict analytical discipline: avoiding speculative hype or guarantee claims, and instead emphasizing transparent statistical context and risk awareness."
  },
  {
    id: "agrione",
    title: "🌾 AGRIONE — Intelligent Agriculture Platform",
    subtitle: "Intelligent Agriculture. Smarter Decisions.",
    tagline: "Intelligent Agriculture. Smarter Decisions.",
    category: "agritech",
    overview: "AgriOne is an intelligent digital agriculture platform designed to connect farmers with AI-assisted agricultural insights, crop information, weather intelligence, soil-related insights, and farm-management tools. Core philosophy: AI interprets → Rule engine validates and calculates → User receives actionable decision support.",
    highlights: [
      "AI-Assisted Crop Disease Identification from Leaf Photos",
      "Rule-Engine Validated Crop Health & Agronomic Advisory",
      "Real-Time Weather Intelligence & Precipitation Forecasts",
      "Soil Health Insights & Scientific Crop Recommendations",
      "Smart Irrigation Scheduling & Farm-Management Tools",
      "Market Price Information & Farmer-to-Market Support",
      "Multilingual Farmer Assistance (Regional Languages)",
      "Agricultural Analytics & Sustainable Crop Growth Insights"
    ],
    techStack: ["Python", "Computer Vision", "React", "TypeScript", "Tailwind CSS", "Agronomy Rule Engine", "Weather Intelligence"],
    image: agriOnePreview,
    githubUrl: "https://github.com/ayannagari53-create/agrione",
    liveUrl: "#",
    featured: true,
    demoType: "agrione",
    problemStatement: "Farmers routinely grapple with unpredictable microclimates, unexpected crop blights, soil nutrient depletion, and opaque market pricing. Conventional agricultural advisory services are frequently slow, inaccessible to rural smallholders, or lack scientific cross-validation.",
    proposedSolution: "AgriOne bridges this gap through a deterministic hybrid pipeline: computer vision neural models first analyze crop leaf anomalies, an agronomic rule engine validates and cross-checks the diagnostic hypotheses, and farmers receive clear, verified guidance for irrigation, fertilization, and organic treatment in their native language.",
    roleAndContributions: "Designed the AgriTech UI/UX design system, implemented the dual-tier AI + agronomic rule verification workflow, built the soil and weather telemetry dashboard, and integrated multilingual speech/text interfaces.",
    challengesAndImplementation: "Eliminating hallucination risks in agricultural advice by pairing probabilistic computer vision with a strict deterministic agronomy rule matrix before presenting actionable recommendations to farmers."
  },
  {
    id: "azi",
    title: "🚀 AZI — Personal AI Assistant",
    subtitle: "Advanced Zenith Intelligence • Voice, RAG & Android",
    category: "ai",
    overview: "AZI (Advanced Zenith Intelligence) is Ayan's personal AI assistant and portfolio technical representative, alongside a native Android AI assistant built with Kotlin and Jetpack Compose in Android Studio.",
    highlights: [
      "Portfolio Technical Representative (Dynamic RAG + Gemini)",
      "Native Android Architecture (Kotlin & Jetpack Compose)",
      "Tap-to-Talk Voice Interaction & Custom Splash UI",
      "Structured Personal & Project Knowledge Base",
      "Secure Server-Side AI API Integration",
      "Planned Wake-Word & Context-Aware Mobile Actions"
    ],
    techStack: ["Kotlin", "Jetpack Compose", "Gemini API", "RAG", "Android Studio"],
    image: aziPreview,
    liveUrl: "#",
    featured: true,
    demoType: "azi"
  },
  {
    id: "wedding-websites",
    title: "💍 WEDDING WEBSITES — Digital Experiences",
    subtitle: "Custom Interactive Platforms for Couples & Guests",
    category: "web",
    overview: "Custom responsive wedding platforms uniting couple stories, event schedules, maps, RSVP management, and photo galleries into interactive experiences.",
    highlights: [
      "Interactive Multi-Day Event Schedule & Timelines",
      "Integrated Live Venue Maps & Directions",
      "Instant RSVP Management & Guest Database",
      "High-Resolution Photo Gallery & Wishing Well",
      "Smooth Motion Animations & Audio Ambience",
      "100% Mobile Responsive Glassmorphism Design"
    ],
    techStack: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"],
    image: weddingPreview,
    liveUrl: "#",
    featured: true,
    demoType: "wedding"
  },
  {
    id: "growgen",
    title: "🌱 GROWGEN — DIGITAL GROWTH PLATFORM",
    subtitle: "Modern Digital Platform for Business & Tech Growth",
    category: "web",
    overview: "GrowGen is a modern digital platform concept designed around growth, innovation, and technology, combining a clean user interface with interactive sections and a strong modern web experience.",
    highlights: [
      "Modern Responsive UI",
      "Interactive User Experience",
      "Growth-Focused Platform",
      "Animated Sections",
      "Responsive Design",
      "Modern Landing Experience"
    ],
    techStack: ["HTML", "CSS", "JavaScript", "Responsive Web Design"],
    image: growgenPreview,
    liveUrl: "#",
    featured: true,
    demoType: "growgen"
  },
  {
    id: "shadow-ai",
    title: "🌑 SHADOW AI — Cross-Platform AI Assistant",
    subtitle: "A Real-Time AI Assistant That Can Hear, See, Understand & Control Your PC",
    category: "ai",
    overview: "SHADOW AI is a cross-platform personal AI assistant engineered by Ayan Nagari using the Gemini Live API. It combines real-time voice interaction, computer control, visual awareness, persistent memory, autonomous task execution, web intelligence, and proactive assistance into one desktop experience across Windows, macOS, and Linux.",
    highlights: [
      "Real-Time Voice AI powered by Gemini Live API",
      "Full Computer Control (Apps, Windows, Volume, Settings)",
      "Autonomous Multi-Step Task Execution & Agent Planning",
      "Visual Awareness via Screen Content & Webcam Input",
      "Persistent Long-Term Memory & Continuity Across Sessions",
      "Proactive Assistance, Morning Briefing & Context Check-ins",
      "Intelligent Web Search (News, Research & Price Comparisons)",
      "Developer & File Intelligence (Code Review, Debugging & Generation)",
      "Hardware Telemetry (CPU, RAM, GPU) & Remote QR Dashboard",
      "Multi-Language Spoken Interaction & Auto-Start Support"
    ],
    techStack: [
      "Python",
      "Gemini Live API",
      "PyQt6",
      "Vision AI",
      "Computer Automation",
      "Persistent Memory",
      "OS APIs"
    ],
    image: shadowPreview,
    liveUrl: "https://shadow-ai-landing-page.vercel.app/",
    featured: true,
    demoType: "shadow"
  },
  {
    id: "cybershield",
    title: "🛡️ CYBERSHIELD — Modern Cybersecurity Experience",
    subtitle: "A Modern Cybersecurity-Themed Web Experience Built with HTML, CSS, and JavaScript",
    category: "web",
    overview: "CyberShield is a modern frontend web project designed around the world of cybersecurity and digital protection. The project combines a futuristic security-focused interface with interactive UI elements, responsive layouts, and engaging frontend animations. Built entirely with HTML, CSS, and JavaScript, CyberShield focuses on creating an immersive cybersecurity experience without relying on external frontend frameworks.",
    highlights: [
      "Cybersecurity-Themed Interface — Modern security-focused visual design",
      "Modern UI/UX — Clean layouts with a futuristic digital aesthetic",
      "Interactive JavaScript Elements — Dynamic frontend interactions & user feedback",
      "Animated Experience — Smooth visual effects & cyber defense UI transitions",
      "Responsive Design — Designed to adapt across desktop, tablet, and mobile screens",
      "Pure Frontend Project — Developed using pure HTML5, CSS3, and modern JavaScript",
      "Digital Security Concept — Focused on cybersecurity awareness & digital protection"
    ],
    techStack: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Vanilla JS",
      "CSS Animations",
      "Responsive UI"
    ],
    image: cybershieldPreview,
    liveUrl: "#",
    featured: true,
    demoType: "cybershield"
  },
  {
    id: "hackverse",
    title: "🛡️ HACKVERSE ACADEMY — Cybersecurity Learning Platform",
    subtitle: "A Futuristic Frontend Experience for Learning Cybersecurity and Ethical Hacking",
    category: "web",
    overview: "HackVerse Academy is an interactive cybersecurity learning platform concept built entirely with HTML, CSS, and Vanilla JavaScript. It combines a futuristic interface with simulated terminal interactions, course cards, animations, and responsive UI components. The project serves as a static frontend prototype to demonstrate interactive learning, UI/UX craft, and web fundamentals without external frontend frameworks.",
    highlights: [
      "Interactive Terminal Simulator — Simulated commands (help, scan, analyze, report)",
      "Matrix Canvas Animation — Smooth green digital rain background effect",
      "Interactive Course UI — Course curriculum cards with simulated enrollment feedback",
      "Custom Cursor & Hover Glow — High-precision cursor interaction on interactive elements",
      "FAQ Accordion System — Keyboard-accessible expandable cybersecurity FAQ modules",
      "Simulated Client-Side Actions — Toast notifications and frontend demonstration forms",
      "Pure Frontend Engineering — Built 100% with semantic HTML5, CSS3, and Vanilla JavaScript"
    ],
    techStack: [
      "HTML5",
      "CSS3",
      "Vanilla JavaScript",
      "Canvas API",
      "CSS Animations",
      "Responsive UI"
    ],
    image: hackversePreview,
    liveUrl: "#",
    featured: true,
    demoType: "hackverse"
  },
  {
    id: "edutrack",
    title: "🎓 EDUTRACK — School/College Management Portal",
    subtitle: "A Single-Page, Accessible Frontend Demo for a Student/Teacher Academic Portal",
    category: "web",
    overview: "EduTrack is a modern school and college management system frontend demo designed with responsive UI components, accessible layouts, and seamless role-based workflows. It features an interactive student & teacher portal with dynamic attendance calculation, grade scorecard metrics, semester schedule timetable, campus notices, and teacher administration forms — completely executed with in-memory client state.",
    highlights: [
      "Role-Based Portal Switching — Toggle between Student and Teacher perspectives seamlessly",
      "Interactive Attendance Tracker — Mark daily present/absent with real-time percentage calculation",
      "Academic Results & Grade Engine — Marks breakdown, automatic GPA/grade computation & pass/fail status",
      "Weekly Timetable Schedule — Responsive calendar grid for lecture slots and classroom locations",
      "Teacher Administration Panel — Add students, enter examination marks, and publish campus notices",
      "Notice Board & System Alerts — Campus announcements with priority tags and category filters",
      "Frontend-Only Demo — Zero backend dependencies, leveraging dynamic in-memory state"
    ],
    techStack: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Font Awesome Icons",
      "Accessible ARIA"
    ],
    image: edutrackPreview,
    liveUrl: "#",
    featured: true,
    demoType: "edutrack"
  },
  {
    id: "athletix",
    title: "🏆 ATHLETIX — Multi-Sport Management Platform",
    subtitle: "Full-Stack Multi-Sport Management Platform",
    tagline: "One Platform. Every Sport. Every Athlete.",
    category: "web",
    overview: "ATHLETIX is a full-stack, multi-sport digital platform designed to connect students, athletes, and sports organizers through a unified sports management ecosystem. Featuring four role-based experiences—Student, Athlete, Organizer, and Admin—it supports Cricket, Football, Basketball, Volleyball, Badminton, Tennis, Kabaddi, Athletics, Hockey, and more.",
    highlights: [
      "4 Role-Based Dashboards (Student, Athlete, Organizer & Admin)",
      "Multi-Sport Support (Cricket, Football, Basketball, Athletics & More)",
      "Protected Routes & Supabase Row Level Security (RBAC)",
      "Live Scoreboard, Match Scheduling & Fixture Management",
      "Athlete Stats, Head-to-Head Records & Player Comparisons",
      "Light/Dark Mode, Recharts Analytics & Responsive Design"
    ],
    techStack: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Supabase Authentication",
      "Supabase PostgreSQL",
      "Supabase Storage",
      "Framer Motion",
      "Recharts"
    ],
    image: athletixPreview,
    featured: true,
    demoType: "athletix"
  },
  {
    id: "fruit-elemental-shift",
    title: "🍉 FRUIT ELEMENTAL SHIFT — Interactive Fruit Game",
    subtitle: "Interactive Fruit-Based Game by Ayan Nagari",
    category: "software",
    overview: "Fruit Elemental Shift is a fruit-based interactive game developed by Ayan Nagari. Gameplay involves fruits appearing and flying through the game environment, where players interact with them through the game's mechanics.",
    highlights: [
      "Fruits Appearing & Flying Through the Game Environment",
      "Player Interaction Through Core Game Mechanics",
      "Interactive Fruit-Based Gameplay Experience",
      "Source Code & Engine Details Not Yet Linked in Portfolio"
    ],
    techStack: ["Interactive Game", "Flying Fruit Spawns", "Player Interaction"],
    image: fruitElementalShiftPreview,
    featured: true,
    demoType: "fruit-elemental-shift"
  }
];

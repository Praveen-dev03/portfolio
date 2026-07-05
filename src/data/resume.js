export const profile = {
  name: "Praveen M",
  location: "Bangalore, India",
  email: "praveenraj04012002@gmail.com",
  phone: "+91 87782 19477",
  github: "https://github.com/Praveen-dev03",
  githubUser: "Praveen-dev03",
  linkedin: "https://www.linkedin.com/in/praveenm",
  roles: [
    "SOFTWARE ENGINEER",
    "AI / LLM ENGINEER",
    "FULL STACK DEVELOPER",
    "RAG PIPELINE BUILDER",
  ],
  summary:
    "AI-focused Software Engineer with 2 years of experience in LLM integration, RAG pipelines, and real-time distributed systems. I build scalable AI applications with FastAPI, React and modern ML frameworks — improving system efficiency and automating workflows with intelligent systems.",
};

export const experience = [
  {
    role: "Full Stack Developer Intern",
    company: "Sirpi Products and Services · Bangalore, India",
    date: "Feb 2026 – Present",
    points: [
      "Architected an AI observability platform monitoring 4+ distributed agents using React, TypeScript, and FastAPI with real-time dashboards (sub-100ms latency) — reducing mean time to detection by 35% and issue identification by 40%.",
      "Built a structured debugging interface with hierarchical drill-down and trace correlation, cutting debug cycle time by 25% across the team.",
      "Developed a multi-model OCR pipeline integrating Gemma, Qwen, and Chandra transformers via REST APIs to digitize 200+ medical documents daily with 92% extraction accuracy, reducing manual data entry by 60%.",
      "Designed a JSON transformation layer using Python regex and schema validation to structure unstructured OCR outputs into standardized medical records for downstream EHR integration.",
    ],
    tags: ["React", "TypeScript", "FastAPI", "WebSockets", "LLM / OCR", "AI Agents"],
  },
  {
    role: "Software Engineer",
    company: "JAAS Technologies · Bangalore, India",
    date: "Aug 2025 – Dec 2025",
    points: [
      "Developed a full-stack SaaS verification platform (15+ verifications) using React, TypeScript, FastAPI, and Supabase with JWT authentication, RBAC, and analytics dashboards — reducing recruiter review time by 20%.",
      "Integrated an LLM chatbot using the OpenAI API for real-time candidate assistance, deflecting 40% of support queries and reducing response time from 2 hours to under 1 minute.",
      "Optimized REST API performance through Redis caching and async handling, reducing response time by 30% (450ms → 315ms).",
    ],
    tags: ["React", "TypeScript", "FastAPI", "Supabase", "Redis", "OpenAI API"],
  },
  {
    role: "Web Development Executive",
    company: "WYN Collectives · Hosur, India",
    date: "Jun 2024 – Jul 2025",
    points: [
      "Delivered 10+ production web applications and eCommerce stores using WooCommerce, React, and Python — implementing payment gateways and shipping integrations, and achieving 95+ Lighthouse scores.",
    ],
    tags: ["WooCommerce", "React", "Python", "Payment Gateways"],
  },
];

export const projects = [
  {
    badge: "Real-time AI Observability",
    title: "Eagle AI Observability Platform",
    description:
      "Real-time distributed systems monitoring with anomaly detection and event correlation across live AI agents.",
    points: [
      "Monitors 4+ distributed AI agents with real-time dashboards streaming at sub-100ms latency over WebSockets.",
      "Structured debugging interface with hierarchical drill-down and trace correlation across agent runs.",
      "Anomaly detection and event correlation cut mean time to detection by 35%.",
    ],
    tags: ["React", "TypeScript", "FastAPI", "WebSockets", "MCPs", "AI Agents"],
    link: "https://github.com/Praveen-dev03",
  },
  {
    badge: "Document Intelligence",
    title: "MedicalOCR Intelligence System",
    description:
      "Multi-model OCR pipeline with document classification and automated PDF generation for medical records.",
    points: [
      "Integrates Gemma, Qwen, and Chandra transformers via REST APIs to digitize 200+ medical documents daily at 92% extraction accuracy.",
      "JSON transformation layer with Python regex and schema validation converts raw OCR output into standardized EHR-ready records.",
      "Automated document classification and PDF generation reduce manual data entry by 60%.",
    ],
    tags: ["Python", "LLM Models", "FastAPI", "React", "PostgreSQL"],
    link: "https://github.com/Praveen-dev03",
  },
];

export const skills = [
  {
    icon: "⌨",
    title: "Programming Languages",
    items: [
      { name: "Python", note: "My go-to for AI pipelines & backends" },
      { name: "JavaScript", note: "Core language of the web" },
      { name: "TypeScript", note: "Type-safe frontend logic" },
    ],
  },
  {
    icon: "✦",
    title: "AI / ML & LLM",
    items: [
      { name: "LangChain", note: "Orchestrating LLM-powered workflows" },
      { name: "OpenAI SDK", note: "LLM integration in production apps" },
      { name: "HuggingFace Transformers", note: "Open models — Gemma, Qwen & more" },
      { name: "RAG Pipelines", note: "Retrieval-augmented generation systems" },
      { name: "OCR", note: "Multi-model document extraction" },
    ],
  },
  {
    icon: "▣",
    title: "Front-End",
    items: [
      { name: "React.js", note: "Component-driven UIs" },
      { name: "HTML & CSS", note: "Semantic layouts & responsive design" },
      { name: "Tailwind CSS", note: "Utility-first styling" },
      { name: "Real-time Dashboards", note: "Live data over WebSockets, sub-100ms" },
    ],
  },
  {
    icon: "⛁",
    title: "Backend & Database",
    items: [
      { name: "FastAPI", note: "High-performance web APIs" },
      { name: "REST APIs", note: "Clean, well-structured interfaces" },
      { name: "PostgreSQL", note: "Relational data & constraints" },
      { name: "MongoDB", note: "Document store for flexible data" },
      { name: "Supabase", note: "Auth, storage & realtime backend" },
      { name: "Redis", note: "Caching & fast lookups" },
    ],
  },
  {
    icon: "⚒",
    title: "Tools",
    items: [
      { name: "Git & GitHub", note: "Version control & collaboration" },
      { name: "Postman", note: "API testing & debugging" },
      { name: "Docker", note: "Containerized dev & deployment" },
    ],
  },
];

export const education = [
  {
    date: "2020 – 2024",
    title: "B.E — Electronics & Communication Engineering",
    school: "Adhiyamaan College of Engineering, Hosur, India",
    score: "CGPA 7.9 / 10",
  },
  {
    date: "2019 – 2020",
    title: "HSC",
    school: "A.E.S Hr. Sec. School, Krishnagiri",
    score: "79.3%",
  },
  {
    date: "2018 – 2019",
    title: "SSLC",
    school: "Bharat Matriculation School, Krishnagiri",
    score: "89%",
  },
];

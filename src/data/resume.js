export const profile = {
  name: "Praveen M",
  location: "Bangalore, India",
  email: "praveenraj04012002@gmail.com",
  phone: "+91 87782 19477",
  github: "https://github.com/Praveen-dev03",
  githubUser: "Praveen-dev03",
  linkedin: "https://www.linkedin.com/in/praveenm",
  photo: "/profile.jpg",
  roles: [
    "AI / LLM ENGINEER",
    "BACKEND DEVELOPER",
    "FULL STACK DEVELOPER",
    "RAG PIPELINE BUILDER",
  ],
  summary:
    "AI-first Backend and Full Stack Developer with ~3 years of experience across full-time roles and internships. I build Python and FastAPI systems end to end, from RAG and LLM features with guardrails and evaluation to async workers (Celery, Redis) and secure role-based APIs on PostgreSQL, with React and TypeScript on the front end.",
};

export const experience = [
  {
    role: "Full Stack Developer",
    company: "Sirpi Products and Services · Bangalore, India",
    date: "Feb 2026 – Present",
    points: [
      "Verity: architected a deterministic engine that checks vendor datasheets against project specs (every number, unit and range), plus Verity Chat, a RAG assistant over SharePoint with hybrid BM25 + bge-m3 retrieval and numbered citations.",
      "CMP (CBR, IISc): designed multi-tenant PostgreSQL isolation (one schema per cohort) with Keycloak roles, and an async Celery + Redis bulk-import pipeline that handles 200 MB uploads with row-level error logging.",
      "MedicalOCR (CDPG, IISc): built an 11-stage consensus OCR pipeline for handwritten hospital claims (Surya, Chandra2, Qwen3-VL, ClinicalBERT) with PHI redaction and a hardened FastAPI service.",
      "Guardrail Gateway: architected a default-deny, fail-closed security layer for client AI assistants, with PII redaction, policy authorization, threat scanning and a semantic policy classifier.",
    ],
    tags: ["FastAPI", "PostgreSQL + pgvector", "RAG", "Celery", "Redis", "Keycloak", "Ollama", "OCR"],
  },
  {
    role: "Software Engineer",
    company: "JAAS Technologies · Bangalore, India",
    date: "Aug 2025 – Dec 2025",
    points: [
      "Built Get Me Verify, a background-verification SaaS (React, TypeScript, FastAPI, Supabase) behind 25+ verification requests, with role-based access for 3 user tiers and an LLM candidate chatbot.",
    ],
    tags: ["React", "TypeScript", "FastAPI", "Supabase", "RBAC", "LLM Chatbot"],
  },
  {
    role: "Web Development Executive",
    company: "WYN Collectives · Hosur, India",
    date: "Jun 2024 – Jul 2025",
    points: [
      "Delivered 10+ production websites and web apps in React, Python and WordPress.",
    ],
    tags: ["React", "Python", "WordPress"],
  },
  {
    role: "Web Development Intern",
    company: "WYN Collectives · Hosur, India",
    date: "Dec 2023 – May 2024",
    points: [],
    tags: ["Internship"],
  },
];

export const projects = [
  {
    badge: "Document Assurance · RAG",
    title: "Verity: Engineering Document Assurance Platform",
    description:
      "Rules decide, AI explains: a deterministic engine that checks vendor datasheets against project specs, with a RAG assistant on top.",
    points: [
      "Deterministic engine checks every number, unit and range in vendor datasheets against project specs; model quotes must appear verbatim in the vendor document.",
      "Verity Chat: a RAG assistant for Discipline Engineers over a linked SharePoint folder with numbered citations; added, updated or deleted files are re-embedded on the next sync.",
      "Hybrid retrieval (BM25 plus bge-m3 vectors in pgvector, optional re-ranking) with answer checks that strip invented citations, flag numbers absent from the cited passage and surface conflicting values.",
    ],
    tags: ["FastAPI", "PostgreSQL + pgvector", "bge-m3", "Ollama (Qwen3)", "SharePoint"],
    link: "https://github.com/Praveen-dev03",
  },
  {
    badge: "Multi-tenant Platform · CBR, IISc",
    title: "CMP: Cohort Management Portal",
    description:
      "Multi-tenant cohort data platform with scoped access control and an async bulk-import pipeline.",
    points: [
      "Multi-tenant isolation in PostgreSQL: a global schema plus one schema per cohort, chosen on each request.",
      "Keycloak roles scoped to organization and cohort.",
      "Async bulk-import (ETL) on Celery and Redis: 200 MB uploads return a job ID at once while workers fetch from SharePoint, validate, load rows and log row-level errors.",
    ],
    tags: ["FastAPI", "async SQLAlchemy", "Celery", "Redis", "Keycloak"],
    link: "https://github.com/Praveen-dev03",
  },
  {
    badge: "Document Intelligence · CDPG, IISc",
    title: "MedicalOCR: Consensus OCR Engine",
    description:
      "An 11-stage consensus OCR pipeline for handwritten hospital claims that spends extra compute only where models disagree.",
    points: [
      "Surya and Chandra2 (a vision-language model) are aligned line by line; each line is routed by agreement score (keep, DistilBERT tie-break, or crop and re-read with Qwen3-VL and ClinicalBERT arbitration).",
      "Every digit mismatch takes the full verification path.",
      "PHI redaction (regex, Indian-name NER, box-level with full-line fallback) behind a FastAPI service with JWT revocation and ~50 runtime thresholds, hardened against 15 failure modes.",
    ],
    tags: ["FastAPI", "Surya", "Chandra2", "Qwen3-VL", "ClinicalBERT"],
    link: "https://github.com/Praveen-dev03",
  },
  {
    badge: "LLM Security",
    title: "Guardrail Gateway: Policy-First LLM Security Layer",
    description: "A default-deny gateway that keeps client AI assistants in scope.",
    points: [
      "PII redaction, policy authorization and threat scanning before generation, answer scanning before delivery, and fail-closed authorization.",
      "Semantic policy classifier judges each request by its subject, so role-play and translation wrappers gain nothing.",
      "Tested on a 50-question finance set and every fail-closed path.",
    ],
    tags: ["FastAPI", "MongoDB", "Redis", "Ollama", "Guardrails"],
    link: "https://github.com/Praveen-dev03",
  },
];

export const skills = [
  {
    icon: "⌨",
    title: "Languages",
    items: [
      { name: "Python", note: "My go-to for AI pipelines & backends" },
      { name: "TypeScript", note: "Type-safe frontend logic" },
      { name: "JavaScript", note: "Core language of the web" },
      { name: "SQL", note: "Queries, schemas & data modelling" },
    ],
  },
  {
    icon: "⛁",
    title: "Backend",
    items: [
      { name: "FastAPI", note: "High-performance async APIs" },
      { name: "SQLAlchemy", note: "Async ORM over PostgreSQL" },
      { name: "Celery & Redis", note: "Background workers & job queues" },
      { name: "REST APIs", note: "Clean, well-structured interfaces" },
      { name: "JWT / OAuth 2.0", note: "Token auth & revocation" },
      { name: "Keycloak, Entra ID & RBAC", note: "Identity & role-based access" },
    ],
  },
  {
    icon: "✦",
    title: "AI / LLM",
    items: [
      { name: "RAG & Embeddings", note: "Retrieval-augmented generation with citations" },
      { name: "Hybrid Search & Re-ranking", note: "BM25 + vectors in pgvector" },
      { name: "Guardrails", note: "PII redaction, policy checks, fail-closed" },
      { name: "LLM Evaluation", note: "Answer checks & test sets" },
      { name: "Ollama & OpenAI", note: "Local and hosted models" },
      { name: "LangChain", note: "Orchestrating LLM workflows" },
    ],
  },
  {
    icon: "◉",
    title: "OCR & Vision",
    items: [
      { name: "Surya & Chandra2", note: "Consensus OCR on handwriting" },
      { name: "Qwen3-VL", note: "Vision-language re-reads" },
      { name: "PaddleOCR & OpenCV", note: "Text extraction & image processing" },
      { name: "NER & PHI Redaction", note: "Protecting patient data" },
    ],
  },
  {
    icon: "▤",
    title: "Data",
    items: [
      { name: "PostgreSQL (pgvector)", note: "Relational data & vector search" },
      { name: "MongoDB", note: "Document store for flexible data" },
      { name: "SQLite", note: "Lightweight embedded storage" },
      { name: "Supabase", note: "Auth, storage & realtime backend" },
      { name: "AWS S3 & SharePoint", note: "File storage & document sources" },
    ],
  },
  {
    icon: "⚒",
    title: "Web & DevOps",
    items: [
      { name: "React", note: "Component-driven UIs" },
      { name: "Tailwind CSS", note: "Utility-first styling" },
      { name: "Docker", note: "Containerized dev & deployment" },
      { name: "GitHub Actions CI/CD", note: "Automated builds & tests" },
      { name: "Git", note: "Version control & collaboration" },
      { name: "pytest", note: "Backend testing" },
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

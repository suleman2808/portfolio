export type Category = "UGC Ad" | "Brand Integration" | "AI Portraits" | "Graphic Design" | "Video Editing";

export interface CreativeWork {
  id: string;
  title: string;
  category: Category;
  description: string;
  thumbnail: string;
  videoSrc?: string;
  poster?: string;
  tags: string[];
}

export interface DevCaseStudy {
  id: string;
  title: string;
  role: string;
  techStack: string[];
  description: string;
  challenge: string;
  outcomes: string[];
  metrics: string;
}

export const creativeWork: CreativeWork[] = [
  {
    id: "ugc-skincare-ad",
    title: "Skincare UGC Ad",
    category: "UGC Ad",
    description: "Short-form skincare UGC ad built for quick product discovery and social-first viewing.",
    thumbnail: "/images/placeholders/creative-1.jpg",
    videoSrc: "/videos/ugc/ugc1.mp4",
    tags: ["UGC", "Skincare", "Video Ad"],
  },
  {
    id: "ugc-product-ad",
    title: "Product UGC Ad",
    category: "UGC Ad",
    description: "Product-focused UGC ad designed for direct response and scroll-stopping social placements.",
    thumbnail: "/images/placeholders/creative-1.jpg",
    videoSrc: "/videos/ugc/ugc2.mp4",
    tags: ["UGC", "Product", "Video Ad"],
  },
  {
    id: "ugc-skincare-ad-3",
    title: "Skincare UGC Ad",
    category: "UGC Ad",
    description: "Short-form skincare UGC ad built for quick product discovery and social-first viewing.",
    thumbnail: "/images/placeholders/creative-1.jpg",
    videoSrc: "/videos/ugc/ugc3.mp4",
    tags: ["UGC", "Skincare", "Video Ad"],
  },
  {
    id: "ugc-protein-bar-ad",
    title: "Protein Bar UGC Ad",
    category: "UGC Ad",
    description: "Short-form food UGC ad built to spotlight a protein bar with snackable, social-first product storytelling.",
    thumbnail: "/images/placeholders/creative-1.jpg",
    videoSrc: "/videos/ugc/ugc4.mp4",
    tags: ["UGC", "Food", "Protein Bar"],
  },
  {
    id: "ugc-skincare-ad-5",
    title: "Skincare UGC Ad",
    category: "UGC Ad",
    description: "Short-form skincare UGC ad built for quick product discovery and social-first viewing.",
    thumbnail: "/images/placeholders/creative-1.jpg",
    videoSrc: "/videos/ugc/ugc5.mp4",
    tags: ["UGC", "Skincare", "Video Ad"],
  },
];

export const devCaseStudies: DevCaseStudy[] = [
  {
    id: "visionary-operators-alliance",
    title: "Visionary Operators Alliance",
    role: "Full-Stack Backend Developer · Phase 1 Lead",
    techStack: ["Node.js", "Express.js", "MongoDB", "RBAC", "REST APIs"],
    description: "A structured product-building platform where members submit ideas, moderators guide execution, and admins govern the full lifecycle through sprint-based workflows.",
    challenge: "The core backend challenge was keeping admin, moderator, and member views consistent while enforcing role-specific permissions across the same idea and sprint data.",
    outcomes: [
      "Built separate admin, moderator, and member workflows on one shared backend.",
      "Designed RBAC middleware so future roles and permissions can be added without rewriting every route.",
      "Used flexible MongoDB documents to absorb client scope changes without major refactors.",
    ],
    metrics: "Phase 1 backend near completion",
  },
  {
    id: "worklighter",
    title: "WorkLighter",
    role: "Backend Developer · Core Logic & Pipeline Architecture",
    techStack: ["Node.js", "MongoDB", "LLM / AI", "PDF Parsing", "DOCX Parsing", "Confidence Scoring"],
    description: "An AI-powered receipt intelligence system for construction teams. Workers email receipts, and the backend extracts, scores, reviews, and delivers structured expense reports.",
    challenge: "Receipt quality and formats vary heavily, so the pipeline had to avoid blindly trusting AI output while still automating the reporting workflow.",
    outcomes: [
      "Built the backend foundation and AI document-processing pipeline for receipt extraction.",
      "Added confidence scoring so low-reliability fields are flagged before owner delivery.",
      "Designed a human review step that combines AI speed with financial-reporting accuracy.",
    ],
    metrics: "Manual receipt reporting reduced from days or hours to minutes",
  },
  {
    id: "nexus-ai-pos",
    title: "Nexus AI POS",
    role: "Backend Developer - Owned Backend Architecture & Core Systems",
    techStack: ["Flutter", "Next.js", "FastAPI", "PostgreSQL", "Whisper STT", "Docker", "Oracle Cloud"],
    description: "An AI-native, voice-enabled point-of-sale system for Pakistani SMEs, built around Urdu/Roman Urdu billing, offline-first reliability, and practical business intelligence.",
    challenge: "The product has to work for noisy shops, low digital literacy, unreliable internet, and local language workflows instead of copying generic POS assumptions.",
    outcomes: [
      "Designed voice-first billing so shopkeepers can create bills through natural Urdu or Roman Urdu commands.",
      "Planned an offline-first sync engine so core operations continue without internet.",
      "Built the product direction around AI-native insights, inventory support, and deep localization.",
    ],
    metrics: "Targeting 50-70% faster billing vs. manual entry",
  },
];

export const skills = [
  "Node.js",
  "PostgreSQL",
  "LangChain",
  "REST APIs",
  "AI Image Generation",
  "AI Video Generation",
  "UGC Ad Creation",
  "Graphic Design",
  "Video Editing",
  "Prompt Engineering",
];

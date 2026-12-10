import publicPulse from "@/assets/publicPulse.png";
import ecommerceAPI from "@/assets/ecommerce-tech.png";
import snapLink from "@/assets/snaplink.png";
import Lumina from "@/assets/lumina.png";
import supaMenu from "@/assets/supamenu.png";
import Cconnect from "@/assets/Cconnect.png";
import Bora from "@/assets/bora.png";
import menya from "@/assets/menya.png";

export interface ProjectItem {
  title: string;
  category: "Fullstack" | "Backend" | "Frontend";
  role: string;
  image: string;
  description: string;
  technologies: string[];
  github?: string;
  demo?: string;
  featured?: boolean;
}

export const PROJECTS: ProjectItem[] = [
  {
    title: "PublicPulse",
    category: "Fullstack",
    role: "Civic Tech Platform",
    image: publicPulse,
    description:
      "A government transparency platform that helps citizens share issues directly with public institutions for resolution.",
    technologies: ["React", "Node.js", "MongoDB", "Express"],
    github: "https://github.com/A2kmoise/PublicPusle-fullStuck",
    demo: "https://publicpulsegov.vercel.app/",
    featured: true,
  },
  {
    title: "BORA AI",
    category: "Backend",
    role: "AI Recruitment Engine",
    image: Bora,
    description:
      "AI-powered hiring platform that screens applicant CVs automatically, ranking and filtering top candidates with Gemini AI.",
    technologies: ["NestJS", "Gemini AI", "PostgreSQL", "JWT", "Redis", "TypeScript"],
    demo: "https://bora-ai-web.vercel.app/",
    featured: true,
  },
  {
    title: "Menya",
    category: "Fullstack",
    role: "Publishing Ecosystem",
    image: menya,
    description:
      "A full-stack editorial blog management platform engineered for authors and readers with secure role-based workflows.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Spring Boot", "PostgreSQL", "JWT"],
    github: "https://github.com/A2kmoise/ibihe",
    demo: "https://menyablog.vercel.app/",
    featured: true,
  },
  {
    title: "E-commerce API",
    category: "Backend",
    role: "Commerce Infrastructure",
    image: ecommerceAPI,
    description:
      "A RESTful API for a multi-vendor e-commerce marketplace serving both buyers and sellers with 17+ secured endpoints.",
    technologies: ["NestJS", "Node.js", "PostgreSQL", "JWT"],
    github: "https://github.com/A2kmoise/E-commerce",
    demo: "https://rento-api-p2bt.onrender.com",
  },
  {
    title: "Lumina",
    category: "Backend",
    role: "Agrotech Logistics API",
    image: Lumina,
    description:
      "Mobile backend connecting farmers and drivers across Rwanda to coordinate agricultural transportation and logistics.",
    technologies: ["React Native", "NestJS", "PostgreSQL"],
    github: "https://github.com/A2kmoise/Lumina-API",
    demo: "https://rento-api-p2bt.onrender.com",
  },
  {
    title: "SnapLink",
    category: "Fullstack",
    role: "Link Utility Service",
    image: snapLink,
    description:
      "A clean, fast URL shortener engineered to help teams shorten, manage, and share links effortlessly.",
    technologies: ["React", "Node.js", "MongoDB", "Express"],
    github: "https://github.com/A2kmoise/url-shortener",
  },
  {
    title: "C-connect",
    category: "Fullstack",
    role: "Campus Communications",
    image: Cconnect,
    description:
      "A web-based campus announcement hub built for structured, reliable institutional communication.",
    technologies: ["JSP", "Java", "MySQL", "Servlets"],
    github: "https://github.com/A2kmoise/C-connect",
  },
  {
    title: "SupaMenu",
    category: "Frontend",
    role: "iOS Dining App",
    image: supaMenu,
    description:
      "A native iOS mobile application for browsing nearby restaurants and placing real-time food orders.",
    technologies: ["Swift", "SwiftUI", "Vapor", "PostgreSQL"],
    github: "https://github.com/A2kmoise/swift-finApp",
  },
];

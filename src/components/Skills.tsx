import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  LayoutDashboard,
  ServerCog,
  Smartphone,
  Boxes,
  Cloud,
  ShieldCheck,
  ArrowRight,
  Brain,
  Database,
  type LucideIcon,
} from "lucide-react";
import { Button } from "./ui/button";
import { useNavigate } from "react-router-dom";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import SwipeIndicator from "@/components/SwipeIndicator";

interface TechStack {
  icon: LucideIcon;
  title: string;
  description: string;
  skills: string[];
}

const TECH_STACKS: TechStack[] = [
  {
    icon: LayoutDashboard,
    title: "Frontend Development",
    description: "Building responsive, accessible, interactive user interfaces",
    skills: ["React", "TypeScript", "Tailwind CSS", "Next.js", "Redux", "Bootstrap"],
  },
  {
    icon: ServerCog,
    title: "Backend Development",
    description: "Scalable server-side applications and API engineering",
    skills: ["Node.js", "Express.js", "RESTful APIs", "GraphQL", "WebSocket", "Django", "Laravel"],
  },
  {
    icon: Boxes,
    title: "Enterprise Frameworks",
    description: "High-throughput enterprise applications and microservices",
    skills: ["Java", "Spring Boot", "NestJS", "Microservices"],
  },
  {
    icon: Smartphone,
    title: "Mobile Development",
    description: "Cross-platform and native iOS mobile applications",
    skills: ["React Native", "Swift", "SwiftUI", "Expo"],
  },
  {
    icon: Database,
    title: "Databases & Storage",
    description: "Resilient schema design and optimized data persistence",
    skills: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "SQLite"],
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    description: "Containerization, observability, and automated delivery",
    skills: ["AWS", "Google Cloud", "Docker", "Kubernetes", "CI/CD", "Terraform", "Grafana", "Linux"],
  },
  {
    icon: ShieldCheck,
    title: "Cybersecurity",
    description: "Security-first architecture and infrastructure hardening",
    skills: ["Ethical Hacking", "Penetration Testing", "Security Audits", "OWASP Defense"],
  },
  {
    icon: Brain,
    title: "AI & Machine Learning",
    description: "Intelligent agent integration and prompt orchestration",
    skills: ["LLMs", "Gemini / OpenAI API", "TensorFlow", "PyTorch"],
  },
];

const Skills = () => {
  const navigate = useNavigate();
  const headerReveal = useScrollAnimation();
  const gridReveal = useScrollAnimation();

  return (
    <section
      id="skills"
      className="py-24 sm:py-28 bg-card/20 border-t border-primary/10 relative overflow-hidden"
    >
      <div className="container max-w-6xl mx-auto px-6 relative z-10">
        <div ref={headerReveal.ref} className="reveal text-center mb-14 sm:mb-16">
          <p className="text-primary font-medium tracking-[0.3em] uppercase text-xs mb-4">
            Expertise
          </p>
          <h2 className="text-3xl sm:text-5xl font-serif text-primary mb-5">
            Technical <span className="italic opacity-85 text-foreground">Proficiency</span>
          </h2>
          <p className="text-foreground/70 max-w-2xl mx-auto leading-relaxed font-light text-base sm:text-lg">
            A cohesive stack of languages, frameworks, and security tooling for production systems.
          </p>
        </div>

        {/* Mobile subtle scroll cue */}
        <SwipeIndicator />

        <div
          ref={gridReveal.ref}
          className="reveal flex overflow-x-auto snap-x snap-mandatory hide-scrollbar pb-6 -mx-6 px-6 md:mx-0 md:px-0 md:grid md:grid-cols-2 lg:grid-cols-4 md:pb-0 gap-5 mb-12"
        >
          {TECH_STACKS.map((stack, index) => {
            const Icon = stack.icon;
            return (
              <div
                key={stack.title}
                className="w-[82vw] sm:w-[56vw] md:w-auto flex-shrink-0 snap-center"
              >
                <Card
                  className="bg-card/70 backdrop-blur-sm border border-primary/15 rounded-none hover:border-primary/45 transition-all duration-500 group h-full shadow-none"
                  style={{ transitionDelay: `${index * 45}ms` }}
                >
                  <CardHeader className="pb-4 space-y-4">
                    <div className="w-12 h-12 flex items-center justify-center border border-primary/25 bg-background/60 group-hover:border-primary/60 group-hover:bg-primary/10 transition-colors duration-300">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div className="space-y-1.5">
                      <CardTitle className="text-xl font-serif text-foreground group-hover:text-primary transition-colors duration-300">
                        {stack.title}
                      </CardTitle>
                      <CardDescription className="text-foreground/65 leading-relaxed font-sans text-sm">
                        {stack.description}
                      </CardDescription>
                    </div>
                  </CardHeader>
                  <CardContent className="pb-6">
                    <div className="flex flex-wrap gap-1.5">
                      {stack.skills.map((skill) => (
                        <Badge
                          key={skill}
                          variant="outline"
                          className="rounded-none bg-background/40 text-foreground/80 border-primary/15 group-hover:border-primary/35 transition-colors px-2.5 py-0.5 text-[11px] tracking-wider uppercase font-medium"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <Button
            variant="outline"
            size="lg"
            className="rounded-none px-10 h-14 border-primary/35 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 tracking-[0.2em] font-medium uppercase text-xs w-full sm:w-auto"
            onClick={() => navigate("/pricing")}
          >
            Explore Services &amp; Pricing
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Skills;
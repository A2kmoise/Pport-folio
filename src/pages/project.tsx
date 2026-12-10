import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Github, ExternalLink } from "lucide-react";
import SEO from "@/components/SEO";
import { PROJECTS } from "@/data/projects";

const projectsJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Featured Software & Engineering Projects by ABAYO Moise",
  description:
    "Selected showcase of full-stack web applications, APIs, and AI integrations built by ABAYO Moise.",
  itemListElement: [
    {
      "@type": "SoftwareApplication",
      position: 1,
      name: "PublicPulse",
      applicationCategory: "Government Transparency Platform",
      operatingSystem: "Web",
      description:
        "A government transparency platform that helps citizens share their problems with the government.",
    },
    {
      "@type": "SoftwareApplication",
      position: 2,
      name: "E-commerce API",
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Web",
      description: "A RESTful API for an e-commerce platform for buyer and vendor management.",
    },
    {
      "@type": "SoftwareApplication",
      position: 3,
      name: "BORA AI",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description: "AI-powered candidate screening and recruitment workflow automation.",
    },
  ],
};

const ProjectPage = () => {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = ["All", "Frontend", "Backend", "Fullstack"];

  const filteredProjects = PROJECTS.filter(
    (project) =>
      activeFilter === "All" ||
      project.category.toLowerCase() === activeFilter.toLowerCase()
  );

  return (
    <div className="min-h-screen px-6 py-28 bg-background text-foreground relative overflow-hidden">
      <div className="absolute inset-0 bg-ambient-glow pointer-events-none" aria-hidden="true" />
      <SEO
        title="Projects & Work Showcase"
        description="Explore full-stack software development projects, REST APIs, microservices, and AI integrations engineered by ABAYO Moise."
        keywords="ABAYO Moise Projects, Full-Stack Apps, React Showcase, NestJS API, Spring Boot, Node.js, AI Projects"
        jsonLd={projectsJsonLd}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <button
          onClick={() => navigate(-1)}
          className="mb-12 text-xs tracking-[0.25em] uppercase text-primary hover:text-primary/75 font-medium transition-colors flex items-center gap-3 group"
        >
          <span className="group-hover:-translate-x-1.5 transition-transform duration-300">←</span>
          Back to Portfolio
        </button>

        <div className="text-center mb-16 animate-fade-in">
          <p className="text-primary font-medium tracking-[0.3em] uppercase text-xs mb-4">
            Curated Works
          </p>
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif text-primary mb-6 tracking-tight">
            Selected <span className="italic text-foreground">Projects</span>
          </h1>
          <div className="w-24 h-px bg-primary/30 mx-auto mb-6" />
          <p className="text-foreground/70 max-w-2xl mx-auto leading-relaxed font-light text-base sm:text-lg mb-10">
            Design and engineering converging into resilient web platforms, scalable APIs, and applied AI systems.
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-2.5 text-xs tracking-[0.2em] uppercase transition-all duration-300 border ${
                  activeFilter === filter
                    ? "border-primary bg-primary text-primary-foreground font-medium"
                    : "border-primary/20 text-foreground/70 hover:border-primary/50 hover:text-primary"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Mobile subtle scroll cue */}
        <div className="md:hidden flex items-center justify-between mb-4 text-[11px] uppercase tracking-[0.2em] text-foreground/55">
          <span>Swipe projects</span>
          <span className="text-primary">01 — 0{filteredProjects.length} →</span>
        </div>

        <div className="flex overflow-x-auto snap-x snap-mandatory pb-8 -mx-6 px-6 md:mx-0 md:px-0 md:grid md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8 hide-scrollbar md:overflow-visible">
          {filteredProjects.map((project) => (
            <article
              key={project.title}
              className="group flex flex-col min-w-[84vw] sm:min-w-[400px] md:min-w-0 snap-center bg-card/65 border border-primary/15 hover:border-primary/45 transition-all duration-500 shadow-card"
            >
              {/* Project Image Box */}
              <div className="relative overflow-hidden border-b border-primary/10 bg-secondary/30">
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                </div>
                <span className="absolute top-3 left-3 px-2.5 py-1 bg-background/85 backdrop-blur-sm border border-primary/25 text-primary text-[10px] tracking-[0.2em] uppercase font-medium">
                  {project.category}
                </span>
              </div>

              {/* Project Details */}
              <div className="flex flex-col flex-1 justify-between p-6 sm:p-7 space-y-6">
                <div className="space-y-3">
                  <div className="flex items-baseline justify-between gap-3 border-b border-primary/10 pb-3">
                    <h2 className="text-2xl font-serif text-foreground group-hover:text-primary transition-colors">
                      {project.title}
                    </h2>
                    <span className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground shrink-0">
                      {project.role}
                    </span>
                  </div>

                  <p className="text-foreground/70 leading-relaxed font-sans text-sm">
                    {project.description}
                  </p>
                </div>

                <div className="space-y-5">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] tracking-wider uppercase font-medium text-foreground/75 border border-primary/15 bg-background/50 px-2.5 py-1"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-6 pt-3 border-t border-primary/10">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-foreground/75 hover:text-primary transition-colors flex items-center gap-2 text-xs tracking-[0.18em] font-medium uppercase"
                      >
                        <Github className="w-4 h-4" />
                        Repository
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:text-primary-glow transition-colors flex items-center gap-2 text-xs tracking-[0.18em] font-medium uppercase"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Live Preview
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectPage;

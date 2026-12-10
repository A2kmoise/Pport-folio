import { ArrowRight, ExternalLink, Github } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { PROJECTS } from "@/data/projects";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const FeaturedProjects = () => {
  const headerReveal = useScrollAnimation();
  const gridReveal = useScrollAnimation();
  const featured = PROJECTS.filter((p) => p.featured).slice(0, 3);

  return (
    <section
      id="projects"
      className="py-24 sm:py-28 bg-background relative overflow-hidden border-t border-primary/10"
    >
      <div className="absolute inset-0 bg-ambient-glow pointer-events-none" aria-hidden="true" />

      <div className="container max-w-6xl mx-auto px-6 relative z-10">
        <div
          ref={headerReveal.ref}
          className="reveal flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14 sm:mb-16"
        >
          <div className="space-y-4 max-w-2xl">
            <p className="text-primary font-medium tracking-[0.3em] uppercase text-xs">
              Selected Works
            </p>
            <h2 className="text-3xl sm:text-5xl font-serif text-primary leading-tight">
              Engineered <span className="italic opacity-85 text-foreground">Systems &amp; Products</span>
            </h2>
            <p className="text-foreground/70 font-light text-base sm:text-lg leading-relaxed">
              Production web platforms, AI-assisted backends, and full-stack architecture built for reliability and scale.
            </p>
          </div>

          <Button
            variant="outline"
            size="lg"
            asChild
            className="rounded-none px-8 h-12 border-primary/35 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 tracking-widest text-xs uppercase shrink-0"
          >
            <Link to="/projects">
              Explore All {PROJECTS.length} Projects
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
        </div>

        <div
          ref={gridReveal.ref}
          className="reveal grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {featured.map((project, index) => (
            <article
              key={project.title}
              className="group flex flex-col bg-card/60 border border-primary/15 hover:border-primary/45 transition-all duration-500 shadow-card"
              style={{ transitionDelay: `${index * 90}ms` }}
            >
              {/* Clean framed preview with subtle hover zoom */}
              <div className="relative overflow-hidden border-b border-primary/10 bg-secondary/40">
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

              {/* Card Body */}
              <div className="flex flex-col flex-1 justify-between p-6 sm:p-7 space-y-6">
                <div className="space-y-3">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-2xl font-serif text-foreground group-hover:text-primary transition-colors duration-300">
                      {project.title}
                    </h3>
                    <span className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground shrink-0">
                      {project.role}
                    </span>
                  </div>

                  <p className="text-sm text-foreground/70 leading-relaxed font-sans">
                    {project.description}
                  </p>
                </div>

                <div className="space-y-5">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] tracking-wider uppercase font-medium text-foreground/75 border border-primary/15 bg-background/50 px-2.5 py-1"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-6 pt-3 border-t border-primary/10">
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:text-primary-glow transition-colors flex items-center gap-2 text-xs tracking-[0.18em] font-medium uppercase"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        Live Preview
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-foreground/70 hover:text-primary transition-colors flex items-center gap-2 text-xs tracking-[0.18em] font-medium uppercase"
                      >
                        <Github className="w-3.5 h-3.5" />
                        Source
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProjects;

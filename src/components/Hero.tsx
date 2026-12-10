import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail, ArrowRight, Download } from "lucide-react";
import heroImage from "@/assets/hero-bg.jpg";
import profileImage from "@/assets/profile.jpg";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-background overflow-hidden pt-28 pb-20 sm:pt-24">
      {/* Subtle Architectural Texture & Ambient Glow */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-[0.06] filter grayscale contrast-125"
        style={{ backgroundImage: `url(${heroImage})` }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-editorial-grid pointer-events-none" aria-hidden="true" />
      <div className="absolute inset-0 bg-ambient-glow pointer-events-none" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-transparent to-background pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 container max-w-6xl mx-auto px-6 grid md:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Profile Column */}
        <div className="md:col-span-5 order-1 flex justify-center md:justify-end">
          <div className="relative group">
            {/* Soft radial halo behind portrait */}
            <div
              className="absolute -inset-8 rounded-full bg-primary/10 blur-3xl opacity-70 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
              aria-hidden="true"
            />
            {/* Minimalist architectural frame lines */}
            <div className="absolute -inset-4 border border-primary/20 scale-95 group-hover:scale-100 transition-transform duration-700" />
            <div className="absolute -inset-2 border border-primary/40 scale-90 group-hover:scale-105 transition-transform duration-700 delay-75" />

            <div className="relative w-56 h-72 xs:w-64 xs:h-80 sm:w-72 sm:h-96 overflow-hidden border border-primary/20 bg-card">
              <img
                src={profileImage}
                alt="ABAYO Moise — Full-Stack Developer & Cybersecurity Specialist"
                className="w-full h-full object-cover filter grayscale-[35%] group-hover:grayscale-0 transition-all duration-700 ease-out scale-105 group-hover:scale-100"
              />
            </div>
          </div>
        </div>

        {/* Text Content Column */}
        <div className="md:col-span-7 order-2 text-center md:text-left space-y-7">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 border border-primary/25 bg-card/70 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-success animate-pulse" aria-hidden="true" />
              <span className="text-[11px] font-medium tracking-[0.22em] uppercase text-foreground/80">
                Available for Engineering &amp; Security Audits
              </span>
            </div>

            <h1 className="text-4xl xs:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-serif text-primary leading-[1.06] tracking-tight">
              <span className="italic font-normal">ABAYO</span>{" "}
              <span className="text-foreground">Moise</span>
            </h1>
          </div>

          <div className="space-y-5">
            <h2 className="text-lg xs:text-xl md:text-2xl font-serif italic text-foreground/90">
              Full-Stack Developer{" "}
              <span className="mx-2 not-italic text-primary/40">|</span>{" "}
              Cybersecurity Specialist
            </h2>

            <div className="space-y-3">
              <p className="text-primary font-serif italic text-lg sm:text-xl tracking-wide">
                Secure. Scalable. Battle-tested.
              </p>

              <p className="text-base sm:text-lg text-foreground/75 max-w-xl mx-auto md:mx-0 leading-relaxed font-light font-sans">
                Java &amp; Spring Boot specialist with hands-on penetration testing expertise, delivering high-performance backends and resilient React-driven digital products.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center md:justify-start gap-4 pt-2">
            <Button
              variant="default"
              size="lg"
              className="group rounded-none px-9 h-14 bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 tracking-[0.2em] text-xs font-medium uppercase w-full sm:w-auto"
              asChild
            >
              <Link to="/projects">
                View Projects
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="rounded-none px-9 h-14 border-primary/35 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 tracking-[0.2em] text-xs font-medium uppercase w-full sm:w-auto"
              asChild
            >
              <a href="/Abayo_Moise_CV.pdf" download>
                <Download className="mr-2 w-4 h-4" />
                Download CV
              </a>
            </Button>

            <Link
              to="/pricing"
              className="text-xs tracking-[0.22em] uppercase text-foreground/70 hover:text-primary transition-colors py-2 px-2 underline underline-offset-8 decoration-primary/30 hover:decoration-primary"
            >
              Services &amp; Pricing
            </Link>
          </div>

          <div className="flex justify-center md:justify-start items-center gap-7 pt-4">
            {[
              { icon: Github, label: "GitHub", href: "https://github.com/A2kmoise" },
              {
                icon: Linkedin,
                label: "LinkedIn",
                href: "https://www.linkedin.com/in/abayo-mo%C3%AFse-3568b7377/",
              },
              { icon: Mail, label: "Email", href: "mailto:abayomoise950@gmail.com" },
            ].map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                className="text-foreground/55 hover:text-primary transition-colors duration-300 flex items-center gap-2 text-xs tracking-widest uppercase"
              >
                <social.icon className="w-4 h-4" />
                <span className="hidden sm:inline">{social.label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

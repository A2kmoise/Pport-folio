import { useState, useEffect } from "react";
import { Menu, X, Moon, Sun, ArrowUpRight } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface NavbarProps {
  onOpenContact?: () => void;
}

const Navbar = ({ onOpenContact }: NavbarProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");
  const [isDark, setIsDark] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initialMode = savedTheme || (prefersDark ? "dark" : "light");

    const html = document.documentElement;
    html.classList.remove("light", "dark", "blue");
    html.classList.add(initialMode);
    setIsDark(initialMode !== "light");

    const handleThemeChange = (e: CustomEvent<{ theme: string }>) => {
      setIsDark(e.detail.theme !== "light");
    };

    window.addEventListener("theme-change", handleThemeChange as EventListener);
    return () =>
      window.removeEventListener("theme-change", handleThemeChange as EventListener);
  }, []);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const updateTheme = (dark: boolean) => {
    const html = document.documentElement;
    html.classList.remove("light", "dark", "blue");
    if (dark) {
      html.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      html.classList.add("light");
      localStorage.setItem("theme", "light");
    }
  };

  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    updateTheme(newTheme);
  };

  useEffect(() => {
    if (location.pathname !== "/") {
      if (location.pathname === "/projects") {
        setActiveSection("projects");
      } else if (location.pathname === "/certificates") {
        setActiveSection("certifications");
      } else if (location.pathname === "/pricing") {
        setActiveSection("pricing");
      } else {
        setActiveSection("");
      }
      return;
    }

    const sections = ["home", "projects", "skills", "certifications", "testimonials", "contact"];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { root: null, rootMargin: "-25% 0px -65% 0px", threshold: 0 }
    );

    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => {
      sections.forEach((id) => {
        const element = document.getElementById(id);
        if (element) observer.unobserve(element);
      });
    };
  }, [location.pathname]);

  const navLinks = [
    { label: "Home", href: "/#home", id: "home" },
    { label: "Projects", href: "/projects", id: "projects" },
    { label: "Skills", href: "/#skills", id: "skills" },
    { label: "Credentials", href: "/#certifications", id: "certifications" },
    { label: "Pricing", href: "/pricing", id: "pricing" },
    { label: "Contact", href: "/#contact", id: "contact" },
  ];

  const handleNavClick = (href: string, id: string) => {
    setActiveSection(id);
    setIsOpen(false);
    if (href.startsWith("/#")) {
      const sectionId = href.slice(2);
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 40);
    }
  };

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isOpen
          ? "bg-background"
          : isScrolled
          ? "bg-background/90 backdrop-blur-md border-b border-primary/15 shadow-sm"
          : "bg-transparent"
      )}
    >
      <div className="container max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link
            to="/"
            onClick={() => handleNavClick("/#home", "home")}
            className="text-2xl font-serif text-primary tracking-tight hover:opacity-85 transition-opacity"
          >
            <span className="italic font-normal">MOISE</span>
            <span className="text-foreground/60 text-base not-italic font-sans ml-0.5">.dev</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-7 xl:gap-9">
            {navLinks.map((link) => (
              <Link
                key={link.id}
                to={link.href}
                onClick={() => handleNavClick(link.href, link.id)}
                className={cn(
                  "py-1 transition-colors duration-300 relative group text-xs tracking-[0.18em] uppercase font-medium",
                  activeSection === link.id
                    ? "text-primary"
                    : "text-foreground/70 hover:text-primary"
                )}
              >
                {link.label}
                <span
                  className={cn(
                    "absolute -bottom-1 left-0 h-px bg-primary transition-all duration-300",
                    activeSection === link.id ? "w-full" : "w-0 group-hover:w-full"
                  )}
                />
              </Link>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className="p-2.5 text-foreground/65 hover:text-primary transition-colors border border-transparent hover:border-primary/20"
              aria-label="Toggle color theme"
            >
              {isDark ? (
                <Sun className="w-4 h-4 flex-shrink-0" />
              ) : (
                <Moon className="w-4 h-4 flex-shrink-0" />
              )}
            </button>

            {onOpenContact && (
              <Button
                variant="outline"
                size="sm"
                onClick={onOpenContact}
                className="rounded-none border-primary/40 text-primary hover:bg-primary hover:text-primary-foreground text-[11px] tracking-[0.2em] uppercase h-9 px-4"
              >
                Hire Me
                <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
              </Button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-primary focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        {isOpen && (
          <div className="lg:hidden fixed inset-0 z-50 bg-background w-screen h-screen animate-in fade-in duration-200">
            <div className="flex flex-col h-full container px-6 py-6">
              <div className="flex items-center justify-between h-16 mb-8">
                <Link
                  to="/"
                  onClick={() => {
                    setActiveSection("home");
                    setIsOpen(false);
                  }}
                  className="text-2xl font-serif text-primary tracking-tight"
                >
                  <span className="italic font-normal">MOISE</span>
                  <span className="text-foreground/60 text-base not-italic font-sans ml-0.5">.dev</span>
                </Link>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-3 -mr-3 text-primary focus:outline-none"
                  aria-label="Close menu"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex flex-col items-center justify-center flex-1 space-y-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.id}
                    to={link.href}
                    onClick={() => handleNavClick(link.href, link.id)}
                    className={cn(
                      "text-base tracking-[0.28em] uppercase py-2 transition-colors relative font-sans font-medium",
                      activeSection === link.id
                        ? "text-primary"
                        : "text-foreground/75 hover:text-primary"
                    )}
                  >
                    {link.label}
                  </Link>
                ))}

                {onOpenContact && (
                  <Button
                    variant="default"
                    size="lg"
                    onClick={() => {
                      setIsOpen(false);
                      onOpenContact();
                    }}
                    className="rounded-none px-10 h-12 bg-primary text-primary-foreground text-xs tracking-[0.2em] uppercase mt-4"
                  >
                    Start a Project
                  </Button>
                )}
              </div>

              <div className="flex justify-center mt-auto pb-10">
                <button
                  onClick={toggleTheme}
                  className="flex items-center gap-3 text-xs tracking-[0.25em] uppercase text-primary/80 hover:text-primary transition-colors font-medium"
                >
                  {isDark ? (
                    <>
                      <Sun className="w-4 h-4" />
                      Light Mode
                    </>
                  ) : (
                    <>
                      <Moon className="w-4 h-4" />
                      Dark Mode
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

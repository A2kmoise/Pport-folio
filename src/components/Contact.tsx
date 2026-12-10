import { Mail, Linkedin, Github, MapPin } from "lucide-react";
import ContactForm from "./ContactForm";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const Contact = () => {
  const headerReveal = useScrollAnimation();
  const bodyReveal = useScrollAnimation();

  const contactMethods = [
    {
      icon: Mail,
      title: "Email",
      value: "abayomoise950@gmail.com",
      href: "mailto:abayomoise950@gmail.com",
    },
    {
      icon: Linkedin,
      title: "LinkedIn",
      value: "linkedin.com/in/abayo-moise",
      href: "https://rw.linkedin.com/in/abayo-moise-3568b7377",
    },
    {
      icon: Github,
      title: "GitHub",
      value: "github.com/A2kmoise",
      href: "https://github.com/A2kmoise",
    },
    {
      icon: MapPin,
      title: "Location",
      value: "Kigali, Rwanda (UTC+2)",
      href: null,
    },
  ];

  return (
    <section
      id="contact"
      className="py-24 sm:py-28 bg-card/20 border-t border-primary/10 relative overflow-hidden"
    >
      <div className="container max-w-6xl mx-auto px-6 relative z-10">
        <div ref={headerReveal.ref} className="reveal text-center mb-14 sm:mb-16">
          <p className="text-primary font-medium tracking-[0.3em] uppercase text-xs mb-4">
            Contact
          </p>
          <h2 className="text-3xl sm:text-5xl font-serif text-primary mb-5">
            Let&apos;s Start a <span className="italic text-foreground">Conversation</span>
          </h2>
          <p className="text-foreground/70 max-w-2xl mx-auto leading-relaxed font-light text-base sm:text-lg">
            Whether for product architecture, full-stack delivery, or a security audit, reach out directly.
          </p>
        </div>

        <div ref={bodyReveal.ref} className="reveal grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left side - Contact Methods */}
          <div className="lg:col-span-5 flex flex-col justify-center gap-4">
            {contactMethods.map((method) => {
              const Icon = method.icon;
              return (
                <div
                  key={method.title}
                  className="group border border-primary/15 bg-card/60 hover:border-primary/40 transition-all duration-300"
                >
                  <div className="flex items-center gap-5 p-5 sm:p-6">
                    <div className="w-11 h-11 flex items-center justify-center border border-primary/20 bg-background/60 text-primary shrink-0 group-hover:border-primary/50 transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-xs tracking-[0.2em] font-medium text-foreground/60 uppercase mb-1">
                        {method.title}
                      </h3>
                      {method.href ? (
                        <a
                          href={method.href}
                          className="text-foreground/90 hover:text-primary transition-colors font-serif text-lg truncate block"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {method.value}
                        </a>
                      ) : (
                        <p className="text-foreground/90 font-serif text-lg">{method.value}</p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right side - Contact Form */}
          <div className="lg:col-span-7">
            <ContactForm className="w-full" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

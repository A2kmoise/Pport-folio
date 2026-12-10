import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, ExternalLink } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { CERTIFICATIONS, type CertificationItem } from "@/data/certifications";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import SwipeIndicator from "@/components/SwipeIndicator";
import CredentialDialog from "@/components/CredentialDialog";

const Certifications = () => {
  const navigate = useNavigate();
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);
  const headerReveal = useScrollAnimation();
  const gridReveal = useScrollAnimation();

  const featuredCerts = CERTIFICATIONS.filter((c) => c.featured).slice(0, 4);

  return (
    <section
      id="certifications"
      className="py-24 sm:py-28 bg-background border-t border-primary/10 relative overflow-hidden"
    >
      <div className="container max-w-6xl mx-auto px-6 relative z-10">
        <div ref={headerReveal.ref} className="reveal text-center mb-14 sm:mb-16">
          <p className="text-primary font-medium tracking-[0.3em] uppercase text-xs mb-4">
            Recognition
          </p>
          <h2 className="text-3xl sm:text-5xl font-serif text-primary mb-5">
            Cybersecurity <span className="italic opacity-85 text-foreground">Certifications</span>
          </h2>
          <p className="text-foreground/70 max-w-2xl mx-auto leading-relaxed font-light text-base sm:text-lg">
            Verified credentials across offensive security, cloud architecture, and systems hardening.
          </p>
        </div>

        <SwipeIndicator />

        <div
          ref={gridReveal.ref}
          className="reveal flex overflow-x-auto snap-x snap-mandatory hide-scrollbar pb-6 -mx-6 px-6 md:mx-0 md:px-0 md:grid md:grid-cols-2 md:pb-0 gap-6 lg:gap-8 mb-12"
        >
          {featuredCerts.map((cert) => {
            const Icon = cert.icon;
            return (
              <div key={cert.id} className="w-[84vw] sm:w-[68vw] md:w-auto flex-shrink-0 snap-center">
                <Card className="bg-card/65 backdrop-blur-sm border border-primary/15 rounded-none hover:border-primary/45 transition-all duration-500 group h-full flex flex-col justify-between shadow-none">
                  <CardHeader className="pb-4 space-y-4">
                    <div className="flex items-start justify-between">
                      <div className="w-12 h-12 flex items-center justify-center border border-primary/25 bg-background/60 group-hover:border-primary/60 group-hover:bg-primary/10 transition-colors duration-300">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                      {cert.verified && (
                        <Badge
                          variant="outline"
                          className="rounded-none border-primary/30 bg-primary/5 text-primary text-[10px] tracking-[0.2em] uppercase font-medium px-3 py-1"
                        >
                          Verified
                        </Badge>
                      )}
                    </div>
                    <div className="space-y-1.5">
                      <CardTitle className="text-2xl font-serif text-foreground group-hover:text-primary transition-colors duration-300">
                        {cert.title}
                      </CardTitle>
                      <CardDescription className="text-foreground/65 font-sans text-sm">
                        <span className="text-primary font-medium">{cert.issuer}</span> · {cert.date}
                      </CardDescription>
                    </div>
                  </CardHeader>

                  <CardContent className="pb-7 space-y-6">
                    <p className="text-foreground/70 leading-relaxed font-sans text-sm">
                      {cert.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {cert.skills.map((skill) => (
                        <Badge
                          key={skill}
                          variant="outline"
                          className="rounded-none bg-background/40 text-foreground/80 border-primary/15 group-hover:border-primary/35 transition-colors px-2.5 py-0.5 text-[11px] tracking-wider uppercase font-medium"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>

                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedCert(cert)}
                      className="w-full rounded-none border border-primary/20 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 tracking-[0.2em] text-[11px] h-11 uppercase"
                    >
                      <ExternalLink className="w-3.5 h-3.5 mr-2" />
                      Inspect Credential
                    </Button>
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
            onClick={() => navigate("/certificates")}
          >
            All {CERTIFICATIONS.length} Credentials
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>
      </div>

      <CredentialDialog cert={selectedCert} onClose={() => setSelectedCert(null)} />
    </section>
  );
};

export default Certifications;
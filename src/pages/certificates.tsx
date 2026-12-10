import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Award, ExternalLink } from "lucide-react";
import SEO from "@/components/SEO";
import { CERTIFICATIONS, type CertificationItem } from "@/data/certifications";
import { Badge } from "@/components/ui/badge";
import CredentialDialog from "@/components/CredentialDialog";

const certsJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Cybersecurity & Engineering Certifications of ABAYO Moise",
  itemListElement: CERTIFICATIONS.map((cert, idx) => ({
    "@type": "EducationalOccupationalCredential",
    position: idx + 1,
    name: cert.title,
    credentialCategory: "Certification",
    recognizedBy: {
      "@type": "Organization",
      name: cert.issuer,
    },
    description: cert.description,
  })),
};

const CertificatePage = () => {
  const navigate = useNavigate();
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);

  return (
    <div className="min-h-screen px-6 py-28 bg-background text-foreground relative overflow-hidden">
      <div className="absolute inset-0 bg-ambient-glow pointer-events-none" aria-hidden="true" />
      <SEO
        title="Cybersecurity Certifications & Credentials"
        description="Verified cybersecurity credentials and technical certifications earned by ABAYO Moise, including Cisco Introduction to Cybersecurity."
        keywords="ABAYO Moise Certifications, Cisco Cybersecurity, Ethical Hacking, Web Security Certification, Security Credentials"
        jsonLd={certsJsonLd}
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
            Credentials
          </p>
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif text-primary mb-6 tracking-tight">
            Cybersecurity <span className="italic text-foreground">Certifications</span>
          </h1>
          <div className="w-24 h-px bg-primary/30 mx-auto mb-6" />
          <p className="text-foreground/70 max-w-2xl mx-auto leading-relaxed font-light text-base sm:text-lg">
            Verified credentials reflecting a continuous commitment to offensive security and resilient cloud engineering.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CERTIFICATIONS.map((cert) => {
            const Icon = cert.icon;
            return (
              <article
                key={cert.id}
                className="group flex flex-col justify-between bg-card/65 border border-primary/15 hover:border-primary/45 transition-all duration-500 shadow-card"
              >
                <div>
                  {/* Certificate Visual Header */}
                  {cert.image ? (
                    <div
                      onClick={() => setSelectedCert(cert)}
                      className="relative overflow-hidden border-b border-primary/10 cursor-pointer bg-secondary/30"
                    >
                      <div className="aspect-[16/10] overflow-hidden">
                        <img
                          src={cert.image}
                          alt={cert.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="p-6 border-b border-primary/10 bg-background/50 flex items-center justify-between">
                      <div className="w-12 h-12 flex items-center justify-center border border-primary/25 bg-card">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                      <span className="text-[11px] tracking-[0.2em] uppercase font-medium text-foreground/60">
                        {cert.date}
                      </span>
                    </div>
                  )}

                  {/* Certificate Details */}
                  <div className="p-6 sm:p-7 space-y-4">
                    <div className="space-y-1.5">
                      <h2 className="text-2xl font-serif text-foreground group-hover:text-primary transition-colors leading-snug">
                        {cert.title}
                      </h2>
                      <p className="text-xs tracking-[0.18em] uppercase font-medium text-primary/85">
                        {cert.issuer} · {cert.date}
                      </p>
                    </div>

                    <p className="text-foreground/70 leading-relaxed font-sans text-sm">
                      {cert.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {cert.skills.map((skill) => (
                        <Badge
                          key={skill}
                          variant="outline"
                          className="rounded-none bg-background/40 text-foreground/80 border-primary/15 px-2.5 py-0.5 text-[11px] tracking-wider uppercase font-medium"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-6 sm:px-7 py-4 border-t border-primary/10 flex items-center justify-between">
                  <span className="text-[11px] tracking-[0.2em] uppercase font-semibold text-success flex items-center gap-2">
                    <Award className="w-4 h-4" />
                    Verified
                  </span>

                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="text-[11px] tracking-[0.2em] uppercase font-semibold text-primary hover:text-primary-glow transition-colors flex items-center gap-1.5"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Inspect
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <CredentialDialog cert={selectedCert} onClose={() => setSelectedCert(null)} />
    </div>
  );
};

export default CertificatePage;

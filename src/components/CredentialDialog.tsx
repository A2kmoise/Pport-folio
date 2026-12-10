import { Award, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { type CertificationItem } from "@/data/certifications";

interface CredentialDialogProps {
  cert: CertificationItem | null;
  onClose: () => void;
}

const CredentialDialog = ({ cert, onClose }: CredentialDialogProps) => {
  return (
    <Dialog open={!!cert} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="rounded-none border-primary/30 bg-card text-foreground max-w-xl">
        {cert && (
          <>
            <DialogHeader className="space-y-2 text-left">
              <div className="flex items-center gap-2 text-primary text-xs tracking-[0.2em] uppercase font-medium">
                <ShieldCheck className="w-4 h-4" />
                Verified Credential
              </div>
              <DialogTitle className="text-2xl font-serif text-foreground">
                {cert.title}
              </DialogTitle>
              <DialogDescription className="text-foreground/70 text-sm">
                Issued by <span className="text-primary font-medium">{cert.issuer}</span> · {cert.date}
              </DialogDescription>
            </DialogHeader>

            {cert.image ? (
              <div className="border border-primary/20 overflow-hidden bg-background">
                <img
                  src={cert.image}
                  alt={`${cert.title} certificate`}
                  className="w-full h-auto object-contain max-h-[380px]"
                />
              </div>
            ) : (
              <div className="p-6 border border-primary/20 bg-background/60 flex items-center gap-4">
                <Award className="w-10 h-10 text-primary shrink-0" />
                <p className="text-sm text-foreground/75 leading-relaxed">{cert.description}</p>
              </div>
            )}

            <div className="flex flex-wrap gap-2 pt-1">
              {cert.skills.map((skill) => (
                <Badge
                  key={skill}
                  variant="outline"
                  className="rounded-none border-primary/25 text-foreground/80 text-[11px] uppercase tracking-wider"
                >
                  {skill}
                </Badge>
              ))}
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default CredentialDialog;

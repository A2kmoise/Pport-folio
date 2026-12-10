import React, { useEffect, useRef, useState } from "react";
import { Send, X } from "lucide-react";
import { toast } from "sonner";
import emailjs from "emailjs-com";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const formRef = useRef<HTMLFormElement | null>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    const normalizeEnv = (value: string | undefined) =>
      value?.trim().replace(/^['"]|['"]$/g, "");

    const serviceId = normalizeEnv(import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined);
    const templateId = normalizeEnv(import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined);
    const publicKey = normalizeEnv(import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined);

    if (!serviceId || !templateId || !publicKey) {
      setStatus("error");
      toast.error("Email service is not configured.");
      return;
    }

    setStatus("sending");
    emailjs
      .sendForm(serviceId, templateId, formRef.current, publicKey)
      .then(() => {
        setStatus("sent");
        toast.success("Thank you! Your message has been sent successfully.");
        formRef.current?.reset();
        onClose();
      })
      .catch((err: unknown) => {
        setStatus("error");
        console.error("EmailJS sendForm failed:", err);
        const message =
          err instanceof Error ? err.message : "Failed to send message. Please try again.";
        toast.error(message);
      });
  };

  return (
    <div
      className="fixed inset-0 bg-black/70 backdrop-blur-sm flex justify-center items-center z-50 p-4 animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
    >
      <div
        className="bg-card border border-primary/25 text-foreground p-7 sm:p-9 rounded-none w-full max-w-md relative shadow-card"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 text-foreground/60 hover:text-primary transition-colors p-2"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <p className="text-primary text-[11px] tracking-[0.25em] uppercase font-medium mb-2">
          Direct Inquiry
        </p>
        <h2 id="contact-modal-title" className="text-2xl sm:text-3xl font-serif text-foreground mb-2">
          Start a <span className="italic text-primary">Project</span>
        </h2>
        <p className="text-foreground/65 text-sm font-light mb-7">
          Share your scope or technical goals and I will respond within 24 hours.
        </p>

        <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
          <input type="hidden" name="title" value="New contact request" />

          <div className="space-y-2">
            <label
              htmlFor="modal-name"
              className="block text-xs tracking-[0.2em] font-medium text-foreground/65 uppercase"
            >
              Your Name
            </label>
            <input
              id="modal-name"
              name="name"
              type="text"
              placeholder="John Doe"
              autoComplete="name"
              required
              className="w-full h-11 px-0 bg-transparent border-b border-primary/25 rounded-none focus:outline-none focus:border-primary transition-colors text-sm text-foreground placeholder:text-foreground/35"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="modal-email"
              className="block text-xs tracking-[0.2em] font-medium text-foreground/65 uppercase"
            >
              Your Email
            </label>
            <input
              id="modal-email"
              name="email"
              type="email"
              placeholder="john@example.com"
              autoComplete="email"
              required
              className="w-full h-11 px-0 bg-transparent border-b border-primary/25 rounded-none focus:outline-none focus:border-primary transition-colors text-sm text-foreground placeholder:text-foreground/35"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="modal-message"
              className="block text-xs tracking-[0.2em] font-medium text-foreground/65 uppercase"
            >
              Project Brief
            </label>
            <textarea
              id="modal-message"
              name="message"
              rows={4}
              placeholder="Tell me about your product, stack, or security audit..."
              required
              className="w-full py-2.5 bg-transparent border-b border-primary/25 rounded-none focus:outline-none focus:border-primary transition-colors text-sm text-foreground resize-none placeholder:text-foreground/35"
            />
          </div>

          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full h-12 bg-primary text-primary-foreground rounded-none hover:bg-primary/90 disabled:opacity-60 transition-all duration-300 tracking-[0.2em] font-medium text-xs uppercase flex items-center justify-center gap-2.5"
          >
            <Send className="w-3.5 h-3.5" />
            <span>{status === "sending" ? "Sending..." : "Send Message"}</span>
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactModal;

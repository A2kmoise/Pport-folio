import React, { useRef, useState } from "react";
import { toast } from "sonner";
import emailjs from "emailjs-com";
import { Send } from "lucide-react";

interface ContactFormProps {
  className?: string;
}

const ContactForm: React.FC<ContactFormProps> = ({ className = "" }) => {
  const formRef = useRef<HTMLFormElement | null>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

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
        toast.success("Message sent successfully! I'll get back to you soon.", {
          description: "Thanks for reaching out!",
          duration: 5000,
        });
        formRef.current?.reset();
        setFormData({ name: "", email: "", message: "" });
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
    <div className={className}>
      <div className="bg-card/70 border border-primary/15 rounded-none p-7 sm:p-10 relative">
        <div className="relative z-10">
          <h3 className="text-2xl font-serif text-primary mb-2">Send a Message</h3>
          <p className="text-foreground/65 text-sm mb-8 font-light font-sans">
            Ready to initiate a new project? Share your goals and timeline below.
          </p>

          <form ref={formRef} onSubmit={handleSubmit} className="space-y-7">
            <input
              type="hidden"
              name="title"
              value={formData.name ? `New message from ${formData.name}` : "New contact request"}
            />

            <div className="space-y-2">
              <label
                htmlFor="contact-name"
                className="block text-xs tracking-[0.2em] font-medium text-foreground/65 uppercase"
              >
                Full Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                placeholder="John Doe"
                autoComplete="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full h-12 px-0 bg-transparent border-b border-primary/25 rounded-none focus:outline-none focus:border-primary transition-colors duration-300 text-sm text-foreground placeholder:text-foreground/35"
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="contact-email"
                className="block text-xs tracking-[0.2em] font-medium text-foreground/65 uppercase"
              >
                Email Address
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                placeholder="john@example.com"
                autoComplete="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full h-12 px-0 bg-transparent border-b border-primary/25 rounded-none focus:outline-none focus:border-primary transition-colors duration-300 text-sm text-foreground placeholder:text-foreground/35"
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="contact-message"
                className="block text-xs tracking-[0.2em] font-medium text-foreground/65 uppercase"
              >
                Your Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                placeholder="Tell me about your architecture, timeline, or audit scope..."
                required
                value={formData.message}
                onChange={handleChange}
                className="w-full py-3 bg-transparent border-b border-primary/25 rounded-none focus:outline-none focus:border-primary transition-colors duration-300 text-sm text-foreground resize-none placeholder:text-foreground/35"
              />
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full h-14 px-8 bg-primary text-primary-foreground rounded-none hover:bg-primary/90 disabled:opacity-60 transition-all duration-300 tracking-[0.2em] font-medium text-xs uppercase flex items-center justify-center gap-3 select-none cursor-pointer"
            >
              <Send className="w-4 h-4 shrink-0" />
              <span>{status === "sending" ? "Sending..." : "Dispatch Message"}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;

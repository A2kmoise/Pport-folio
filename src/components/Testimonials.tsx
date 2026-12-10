import { useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import samPhoto from "@/assets/testimonials/sam.png";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

interface TestimonialItem {
  name: string;
  role: string;
  content: string;
  avatar?: string;
  initials: string;
}

const testimonials: TestimonialItem[] = [
  {
    name: "Dr. Elena Vance",
    role: "Lead Cybersecurity Architect",
    content:
      "Moise's attention to security detail is unparalleled. He doesn't just build features; he builds fortresses. His Spring Boot implementations are clean, efficient, and robust.",
    initials: "EV",
  },
  {
    name: "Byiringiro Samuel",
    role: "Co-Founder, BlinkTech",
    content:
      "Working with him was a great experience. He's creative, skilled, and always pays attention to detail when building projects. His work is clean, modern, and user friendly.",
    avatar: samPhoto,
    initials: "BS",
  },
  {
    name: "Iradukunda Joyeuse",
    role: "Full-Stack Developer",
    content:
      "The penetration testing Moise performed on our systems uncovered critical vulnerabilities we hadn't considered. His report was thorough, actionable, and vital to our security.",
    initials: "IJ",
  },
];

const Testimonials = () => {
  const reveal = useScrollAnimation();
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
    skipSnaps: false,
  });

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  return (
    <div className="py-24 sm:py-28 bg-background relative overflow-hidden">
      <div ref={reveal.ref} className="reveal container max-w-6xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-8">
          <div className="space-y-4 max-w-2xl">
            <p className="text-primary font-medium tracking-[0.3em] uppercase text-xs">
              Voices of Collaboration
            </p>
            <h2 className="text-3xl sm:text-5xl font-serif text-primary leading-tight">
              Testimonials{" "}
              <span className="italic opacity-85 text-foreground">That Define Craft</span>
            </h2>
          </div>

          <div className="flex gap-3">
            <Button
              variant="outline"
              size="icon"
              onClick={scrollPrev}
              aria-label="Previous testimonial"
              className="rounded-none border-primary/25 hover:border-primary hover:bg-primary hover:text-primary-foreground text-primary bg-transparent w-11 h-11 transition-all duration-300"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={scrollNext}
              aria-label="Next testimonial"
              className="rounded-none border-primary/25 hover:border-primary hover:bg-primary hover:text-primary-foreground text-primary bg-transparent w-11 h-11 transition-all duration-300"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex -ml-6">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.name}
                className="flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_33.333%] min-w-0 pl-6"
              >
                <div className="h-full group relative">
                  <div className="border border-primary/15 bg-card/65 p-8 h-full flex flex-col justify-between transition-all duration-300 group-hover:border-primary/40">
                    <div className="space-y-6">
                      <Quote className="w-8 h-8 text-primary/30 group-hover:text-primary/60 transition-colors duration-300" />

                      <p className="text-base sm:text-lg text-foreground/85 leading-relaxed font-serif italic">
                        "{testimonial.content}"
                      </p>
                    </div>

                    <div className="mt-10 pt-6 border-t border-primary/10 flex items-center gap-4">
                      {testimonial.avatar ? (
                        <div className="relative w-12 h-12 shrink-0 overflow-hidden border border-primary/25">
                          <img
                            src={testimonial.avatar}
                            alt={testimonial.name}
                            className="w-full h-full object-cover object-center grayscale-[25%] group-hover:grayscale-0 transition-all duration-500"
                          />
                        </div>
                      ) : (
                        <div
                          aria-hidden="true"
                          className="w-12 h-12 shrink-0 flex items-center justify-center border border-primary/30 bg-primary/10 text-primary font-serif italic text-base"
                        >
                          {testimonial.initials}
                        </div>
                      )}
                      <div>
                        <h3 className="font-serif text-foreground group-hover:text-primary transition-colors text-lg">
                          {testimonial.name}
                        </h3>
                        <p className="text-xs uppercase tracking-wider text-muted-foreground mt-0.5">
                          {testimonial.role}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;

import { useEffect, useRef, useState } from "react";
import { Code2, Zap, Award } from "lucide-react";
import { CERTIFICATIONS } from "@/data/certifications";
import { PROJECTS } from "@/data/projects";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

interface StatItemProps {
  icon: React.ReactNode;
  value: number;
  suffix: string;
  label: string;
}

const AnimatedCounter = ({ target, suffix }: { target: number; suffix: string }) => {
  const [count, setCount] = useState(0);
  const countRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = countRef.current;
    if (!node) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      setCount(target);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const duration = 1400;
          const startTime = performance.now();

          const animate = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            setCount(Math.floor(easeOutQuart * target));

            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              setCount(target);
            }
          };

          requestAnimationFrame(animate);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(node);

    return () => observer.unobserve(node);
  }, [target]);

  return (
    <span ref={countRef} className="font-serif italic text-5xl sm:text-6xl text-primary tabular-nums">
      {count}
      <span className="text-3xl sm:text-4xl ml-1 not-italic text-foreground/60 font-sans">
        {suffix}
      </span>
    </span>
  );
};

const StatItem = ({ icon, value, suffix, label }: StatItemProps) => {
  return (
    <div className="flex flex-col items-center group py-10 px-6 hover:bg-primary/[0.03] transition-colors duration-300">
      <div className="text-primary/60 mb-5 group-hover:text-primary transition-colors duration-300">
        {icon}
      </div>
      <AnimatedCounter target={value} suffix={suffix} />
      <p className="text-foreground/65 text-xs tracking-[0.26em] uppercase mt-5 font-medium text-center">
        {label}
      </p>
    </div>
  );
};

const Stats = () => {
  const reveal = useScrollAnimation();

  const stats = [
    {
      icon: <Zap className="w-5 h-5" />,
      value: 2,
      suffix: "+",
      label: "Years Engineering",
    },
    {
      icon: <Code2 className="w-5 h-5" />,
      value: PROJECTS.length,
      suffix: "+",
      label: "Systems Delivered",
    },
    {
      icon: <Award className="w-5 h-5" />,
      value: CERTIFICATIONS.length,
      suffix: "",
      label: "Verified Credentials",
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-card/30 border-y border-primary/15 relative overflow-hidden">
      <div ref={reveal.ref} className="reveal container max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 border border-primary/15 bg-background/60 divide-y sm:divide-y-0 sm:divide-x divide-primary/15">
          {stats.map((stat) => (
            <StatItem
              key={stat.label}
              icon={stat.icon}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;

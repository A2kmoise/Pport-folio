
import { Hand, ChevronsLeft } from "lucide-react";

const SwipeIndicator = () => {
  return (
    <div className="flex items-center justify-end mb-3 text-[11px] uppercase tracking-[0.2em] text-foreground/55 md:hidden">
      <ChevronsLeft className="w-5 h-5 text-primary animate-pulse" />
      <span className="ml-2">SWIPE</span>
    </div>
  );
};

export default SwipeIndicator;
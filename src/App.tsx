import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider, Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import ProjectPage from "./pages/project";
import CertificatePage from "./pages/certificates";
import PricingPage from "./pages/pricing";
import ScrollToTop from "./components/ScrollToTop";
import Terminal from "@/components/Terminal";
import { Terminal as TerminalIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import MatrixRain from "./components/MatrixRain";
import Loader from "./components/Loader";
import ContactModal from "./components/ContactModal";
import "./App.css";

const queryClient = new QueryClient();

const App = () => {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        {isLoading && <Loader onFinished={() => setIsLoading(false)} />}
        <Toaster />
        <Sonner />
        <MatrixRain />
        <BrowserRouter
          future={{
            v7_startTransition: true,
            v7_relativeSplatPath: true,
          }}
        >
          <ScrollToTop />
          <Navbar onOpenContact={() => setIsContactModalOpen(true)} />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/projects" element={<ProjectPage />} />
              <Route path="/certificates" element={<CertificatePage />} />
              <Route path="/pricing" element={<PricingPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </BrowserRouter>

        {/* Global Contact Modal triggered from Navbar */}
        <ContactModal
          isOpen={isContactModalOpen}
          onClose={() => setIsContactModalOpen(false)}
        />

        {/* Global Terminal Toggle Button */}
        {!isTerminalOpen && (
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                onClick={() => setIsTerminalOpen(true)}
                variant="outline"
                aria-label="Open interactive terminal"
                className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 w-12 h-12 rounded-none border-primary/35 text-primary bg-background/85 backdrop-blur-md shadow-card hover:scale-105 hover:border-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                size="icon"
              >
                <TerminalIcon className="w-5 h-5 stroke-[1.5]" />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="left" className="rounded-none border-primary/20 bg-card text-foreground text-xs tracking-wider">
              Interactive Terminal
            </TooltipContent>
          </Tooltip>
        )}

        {/* Global Terminal Component */}
        <Terminal
          isOpen={isTerminalOpen}
          onClose={() => setIsTerminalOpen(false)}
        />
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;

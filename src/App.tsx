import { Toaster } from "./components/ui/toaster";
import { Toaster as Sonner } from "./components/ui/sonner";
import { TooltipProvider } from "./components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navigation from "./components/Navigation";
import AnimatedBackground from "./components/AnimatedBackground";
import Landing from "./pages/Landing";
import Services from "./pages/Services";
import Troubleshoot from "./pages/Troubleshoot";
import Contact from "./pages/Contact";
import Ticket from "./pages/Ticket";
import NotFound from "./pages/NotFound";
// Prakriti is Coding
const queryClient = new QueryClient();
// Prajwal is hERE

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <div className="relative min-h-screen">
          <AnimatedBackground />
          <Navigation />
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/services" element={<Services />} />
            <Route path="/troubleshoot" element={<Troubleshoot />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/ticket" element={<Ticket />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppProvider } from "@/context/AppContext";
import Layout from "@/components/Layout";
import Index from "./pages/Index";
import Agencies from "./pages/Agencies";
import Materials from "./pages/Materials";
import Budget from "./pages/Budget";
import ProjectProgress from "./pages/Progress";
import Gallery from "./pages/Gallery";
import Blueprints from "./pages/Blueprints";
import Collections from "./pages/Collections";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AppProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Index />} />
              <Route path="/agencies" element={<Agencies />} />
              <Route path="/materials" element={<Materials />} />
              <Route path="/budget" element={<Budget />} />
              <Route path="/progress" element={<ProjectProgress />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/blueprints" element={<Blueprints />} />
              <Route path="/collections" element={<Collections />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AppProvider>
  </QueryClientProvider>
);

export default App;

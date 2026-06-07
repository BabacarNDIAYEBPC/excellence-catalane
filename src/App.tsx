import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import HomePage from "@/pages/Home";
import AboutPage from "@/pages/About";
import TarifsPage from "@/pages/Tarifs";
import ContactPage from "@/pages/Contact";
import BlogPage from "@/pages/Blog";
import BlogPostPage from "@/pages/BlogPost";
import MatierePage from "@/pages/Matiere";
import ServicesPage from "@/pages/Services";
import ServiceDetailPage from "@/pages/ServiceDetail";
import MentionsPage from "@/pages/Mentions";
import ConfidentialitePage from "@/pages/Confidentialite";
import MathsLocalPage from "@/pages/MathsLocal";
import NationalResourcePage from "@/pages/NationalResource";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/a-propos" component={AboutPage} />
      <Route path="/tarifs" component={TarifsPage} />
      <Route path="/contact" component={ContactPage} />
      <Route path="/blog" component={BlogPage} />
      <Route path="/blog/:slug" component={BlogPostPage} />
      <Route path="/matieres/:slug" component={MatierePage} />
      <Route path="/services" component={ServicesPage} />
      <Route path="/services/:slug" component={ServiceDetailPage} />
      <Route path="/cours-maths/:slug" component={MathsLocalPage} />
      <Route path="/ressources/:slug" component={NationalResourcePage} />
      <Route path="/mentions-legales" component={MentionsPage} />
      <Route path="/politique-confidentialite" component={ConfidentialitePage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

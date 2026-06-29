import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppLayout } from "@/components/layout/AppLayout";
import Landing from "@/pages/landing";
import Dashboard from "@/pages/dashboard";
import Content from "@/pages/content";
import Analytics from "@/pages/analytics";
import CRM from "@/pages/crm";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

// Placeholder components for unbuilt pages
function Placeholder({ title }: { title: string }) {
  return (
    <div className="p-8 flex items-center justify-center h-full">
      <div className="text-center space-y-4">
        <h1 className="text-2xl font-serif font-bold text-foreground">{title}</h1>
        <p className="text-muted-foreground">This page is under construction.</p>
      </div>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Switch>
            <Route path="/" component={Landing} />
            <Route path="/dashboard">
              <AppLayout><Dashboard /></AppLayout>
            </Route>
            <Route path="/content">
              <AppLayout><Content /></AppLayout>
            </Route>
            <Route path="/analytics">
              <AppLayout><Analytics /></AppLayout>
            </Route>
            <Route path="/crm">
              <AppLayout><CRM /></AppLayout>
            </Route>
            
            {/* Placeholders for remaining routes */}
            <Route path="/research"><AppLayout><Placeholder title="Research" /></AppLayout></Route>
            <Route path="/competitors"><AppLayout><Placeholder title="Competitors" /></AppLayout></Route>
            <Route path="/audience"><AppLayout><Placeholder title="Audience" /></AppLayout></Route>
            <Route path="/strategy"><AppLayout><Placeholder title="Strategy" /></AppLayout></Route>
            <Route path="/brand-dna"><AppLayout><Placeholder title="Brand DNA" /></AppLayout></Route>
            <Route path="/images"><AppLayout><Placeholder title="Image Generator" /></AppLayout></Route>
            <Route path="/videos"><AppLayout><Placeholder title="Video Generator" /></AppLayout></Route>
            <Route path="/emails"><AppLayout><Placeholder title="Email Campaigns" /></AppLayout></Route>
            <Route path="/templates"><AppLayout><Placeholder title="Templates" /></AppLayout></Route>
            <Route path="/library"><AppLayout><Placeholder title="Asset Library" /></AppLayout></Route>
            <Route path="/calendar"><AppLayout><Placeholder title="Content Calendar" /></AppLayout></Route>
            <Route path="/social-accounts"><AppLayout><Placeholder title="Social Accounts" /></AppLayout></Route>

            <Route>
              <AppLayout><NotFound /></AppLayout>
            </Route>
          </Switch>
        </WouterRouter>
        <Toaster position="bottom-right" theme="dark" />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

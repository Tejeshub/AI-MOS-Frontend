import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppLayout } from "@/components/layout/AppLayout";
import Landing from "@/pages/landing";
import SignIn from "@/pages/signin";
import SignUp from "@/pages/signup";
import Workspaces from "@/pages/workspaces";
import Onboarding from "@/pages/onboarding";
import Dashboard from "@/pages/dashboard";
import Content from "@/pages/content";
import Analytics from "@/pages/analytics";
import CRM from "@/pages/crm";
import BrandDNA from "@/pages/brand-dna";
import Research from "@/pages/research";
import Competitors from "@/pages/competitors";
import CalendarPage from "@/pages/calendar";
import SocialAccounts from "@/pages/social-accounts";
import Images from "@/pages/images";
import Videos from "@/pages/videos";
import Emails from "@/pages/emails";
import Templates from "@/pages/templates";
import Library from "@/pages/library";
import Notifications from "@/pages/notifications";
import Settings from "@/pages/settings";
import Billing from "@/pages/billing";
import Team from "@/pages/team";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

function Placeholder({ title, desc }: { title: string; desc?: string }) {
  return (
    <div className="p-8 flex items-center justify-center h-full">
      <div className="text-center space-y-3 max-w-sm">
        <h1 className="text-2xl font-serif font-bold text-foreground">{title}</h1>
        <p className="text-muted-foreground text-sm">{desc || "This section is coming soon."}</p>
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
            {/* Public pages — no sidebar */}
            <Route path="/" component={Landing} />
            <Route path="/signin" component={SignIn} />
            <Route path="/signup" component={SignUp} />
            <Route path="/workspaces" component={Workspaces} />
            <Route path="/onboarding" component={Onboarding} />

            {/* App pages with sidebar */}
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
            <Route path="/brand-dna">
              <AppLayout><BrandDNA /></AppLayout>
            </Route>
            <Route path="/research">
              <AppLayout><Research /></AppLayout>
            </Route>
            <Route path="/competitors">
              <AppLayout><Competitors /></AppLayout>
            </Route>
            <Route path="/calendar">
              <AppLayout><CalendarPage /></AppLayout>
            </Route>
            <Route path="/social-accounts">
              <AppLayout><SocialAccounts /></AppLayout>
            </Route>
            <Route path="/images">
              <AppLayout><Images /></AppLayout>
            </Route>
            <Route path="/videos">
              <AppLayout><Videos /></AppLayout>
            </Route>
            <Route path="/emails">
              <AppLayout><Emails /></AppLayout>
            </Route>
            <Route path="/templates">
              <AppLayout><Templates /></AppLayout>
            </Route>
            <Route path="/library">
              <AppLayout><Library /></AppLayout>
            </Route>
            <Route path="/notifications">
              <AppLayout><Notifications /></AppLayout>
            </Route>
            <Route path="/settings">
              <AppLayout><Settings /></AppLayout>
            </Route>
            <Route path="/billing">
              <AppLayout><Billing /></AppLayout>
            </Route>
            <Route path="/team">
              <AppLayout><Team /></AppLayout>
            </Route>

            {/* Lightweight placeholders */}
            <Route path="/audience">
              <AppLayout><Placeholder title="Audience Intelligence" desc="AI-powered audience segmentation and persona modeling coming soon." /></AppLayout>
            </Route>
            <Route path="/strategy">
              <AppLayout><Placeholder title="Strategy Planner" desc="Your full marketing strategy, campaigns, and OKRs in one view." /></AppLayout>
            </Route>
            <Route path="/ai-memory">
              <AppLayout><Placeholder title="AI Memory" desc="Everything AIMOS has learned about your brand, voice, and audience." /></AppLayout>
            </Route>
            <Route path="/help">
              <AppLayout><Placeholder title="Help & Support" desc="Guides, tutorials, and direct support from the AIMOS team." /></AppLayout>
            </Route>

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

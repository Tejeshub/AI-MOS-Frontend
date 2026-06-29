import { Link, useLocation } from "wouter";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard,
  Search,
  Target,
  Users,
  Compass,
  Fingerprint,
  PenTool,
  Image as ImageIcon,
  Video,
  Mail,
  FileBox,
  LayoutTemplate,
  CalendarDays,
  Send,
  Share2,
  LineChart,
  Users2,
  Zap,
  MessageSquare,
  Settings,
  Puzzle,
  Brain,
  CreditCard,
  Building,
} from "lucide-react";
import { currentWorkspace, currentUser } from "@/lib/mock-data";

const navGroups = [
  {
    label: "Dashboard",
    items: [{ name: "Overview", icon: LayoutDashboard, href: "/dashboard" }],
  },
  {
    label: "Plan",
    items: [
      { name: "Research", icon: Search, href: "/research" },
      { name: "Competitors", icon: Target, href: "/competitors" },
      { name: "Audience", icon: Users, href: "/audience" },
      { name: "Strategy", icon: Compass, href: "/strategy" },
      { name: "Brand DNA", icon: Fingerprint, href: "/brand-dna" },
    ],
  },
  {
    label: "Create",
    items: [
      { name: "Content", icon: PenTool, href: "/content" },
      { name: "Images", icon: ImageIcon, href: "/images" },
      { name: "Videos", icon: Video, href: "/videos" },
      { name: "Emails", icon: Mail, href: "/emails" },
      { name: "Templates", icon: LayoutTemplate, href: "/templates" },
      { name: "Asset Library", icon: FileBox, href: "/library" },
    ],
  },
  {
    label: "Publish",
    items: [
      { name: "Calendar", icon: CalendarDays, href: "/calendar" },
      { name: "Social Accounts", icon: Share2, href: "/social-accounts" },
    ],
  },
  {
    label: "Grow",
    items: [
      { name: "Analytics", icon: LineChart, href: "/analytics" },
      { name: "CRM", icon: Users2, href: "/crm" },
    ],
  },
];

export function AppSidebar() {
  const [location] = useLocation();

  return (
    <Sidebar variant="inset" collapsible="icon" className="border-r border-border bg-card">
      <SidebarHeader className="h-16 flex items-center px-4 border-b border-border/50">
        <Link href="/dashboard" className="flex items-center gap-3 w-full">
          <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center text-primary-foreground font-serif font-bold text-xl shrink-0">
            A
          </div>
          <span className="font-serif font-semibold text-lg tracking-tight truncate">AIMOS</span>
        </Link>
      </SidebarHeader>

      <SidebarContent className="py-4 space-y-6">
        {navGroups.map((group, i) => (
          <SidebarGroup key={i}>
            {group.label !== "Dashboard" && (
              <SidebarGroupLabel className="text-xs uppercase tracking-wider text-muted-foreground/70 font-semibold font-sans mb-2 px-4">
                {group.label}
              </SidebarGroupLabel>
            )}
            <SidebarMenu>
              {group.items.map((item) => (
                <SidebarMenuItem key={item.name}>
                  <SidebarMenuButton
                    asChild
                    isActive={location === item.href}
                    className="font-medium h-9 px-4 hover:bg-secondary/50 data-[active=true]:bg-primary/10 data-[active=true]:text-primary"
                  >
                    <Link href={item.href}>
                      <item.icon className="w-4 h-4 mr-3 opacity-70" />
                      <span>{item.name}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarFooter className="p-4 border-t border-border/50 flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-xs font-medium text-foreground shrink-0 border border-border">
          {currentUser.avatar}
        </div>
        <div className="flex flex-col flex-1 overflow-hidden">
          <span className="text-sm font-semibold truncate">{currentUser.name}</span>
          <span className="text-xs text-muted-foreground truncate">{currentWorkspace.name}</span>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}

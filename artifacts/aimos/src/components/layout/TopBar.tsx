import { SidebarTrigger } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Search, Bell, Plus } from "lucide-react";

export function TopBar() {
  return (
    <header className="h-16 flex items-center justify-between px-4 border-b border-border bg-card/50 backdrop-blur-md sticky top-0 z-30">
      <div className="flex items-center gap-4">
        <SidebarTrigger className="-ml-2" />
        <div className="h-4 w-px bg-border"></div>
        <nav className="text-sm text-muted-foreground font-medium flex items-center gap-2">
          <span>Meridian Studio</span>
          <span className="text-border">/</span>
          <span className="text-foreground">Dashboard</span>
        </nav>
      </div>

      <div className="flex items-center gap-3">
        <Button variant="outline" className="h-9 w-64 justify-start text-muted-foreground border-border/50 bg-background/50 hidden md:flex font-normal">
          <Search className="w-4 h-4 mr-2" />
          Search everything...
          <kbd className="ml-auto pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border border-border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground">
            <span className="text-xs">⌘</span>K
          </kbd>
        </Button>
        <Button variant="ghost" size="icon" className="h-9 w-9 relative">
          <Bell className="w-4 h-4" />
          <span className="absolute top-2 right-2.5 w-1.5 h-1.5 bg-primary rounded-full"></span>
        </Button>
        <Button className="h-9 bg-primary text-primary-foreground shadow-md font-semibold">
          <Plus className="w-4 h-4 mr-1" /> Create
        </Button>
      </div>
    </header>
  );
}

import React, { useState } from "react";
import { Link, useLocation } from "wouter";
import { ThemeProvider } from "next-themes";
import { Toaster } from "sonner";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "./Sidebar";
import { TopBar } from "./TopBar";

export function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <SidebarProvider>
        <div className="flex min-h-screen w-full bg-background">
          <AppSidebar />
          <div className="flex flex-col flex-1 w-full overflow-hidden">
            <TopBar />
            <main className="flex-1 overflow-auto bg-background/50 relative">
              <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay"></div>
              {children}
            </main>
          </div>
        </div>
      </SidebarProvider>
      <Toaster position="bottom-right" theme="dark" />
    </ThemeProvider>
  );
}

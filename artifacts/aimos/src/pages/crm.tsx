import { useState } from "react";
import { motion } from "framer-motion";
import { leads } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Filter, Plus, MessageSquare, MoreHorizontal } from "lucide-react";
import { SiX, SiInstagram } from "react-icons/si";
import { Linkedin } from "lucide-react";

const columns = [
  { id: "new", title: "New" },
  { id: "contacted", title: "Contacted" },
  { id: "qualified", title: "Qualified" },
  { id: "converted", title: "Converted" },
];

export default function CRM() {
  const [view, setView] = useState<"kanban" | "list">("kanban");

  return (
    <div className="h-[calc(100vh-4rem)] flex flex-col p-8 max-w-[1600px] mx-auto overflow-hidden">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 shrink-0">
        <div>
          <h1 className="text-3xl font-serif font-bold text-foreground">CRM & Leads</h1>
          <p className="text-muted-foreground mt-1">Manage relationships originating from your social channels.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex p-1 bg-secondary rounded-lg border border-border/50">
            <Button 
              variant="ghost" 
              size="sm" 
              className={`h-7 px-3 text-xs ${view === 'kanban' ? 'bg-background shadow-sm text-foreground' : 'text-muted-foreground'}`}
              onClick={() => setView('kanban')}
            >
              Kanban
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              className={`h-7 px-3 text-xs ${view === 'list' ? 'bg-background shadow-sm text-foreground' : 'text-muted-foreground'}`}
              onClick={() => setView('list')}
            >
              List
            </Button>
          </div>
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search leads..." className="h-9 w-64 pl-9 bg-card border-border/50" />
          </div>
          <Button variant="outline" size="icon" className="h-9 w-9 bg-card border-border/50">
            <Filter className="w-4 h-4" />
          </Button>
          <Button className="h-9 bg-primary text-primary-foreground">
            <Plus className="w-4 h-4 mr-1" /> Add Lead
          </Button>
        </div>
      </header>

      <div className="flex-1 overflow-x-auto overflow-y-hidden pb-4">
        <div className="flex h-full gap-6 min-w-max">
          {columns.map((col, idx) => {
            const colLeads = leads.filter(l => l.status === col.id);
            return (
              <div key={col.id} className="w-[320px] flex flex-col h-full bg-secondary/30 rounded-xl border border-border/50 p-3">
                <div className="flex items-center justify-between mb-4 px-2">
                  <h3 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground">{col.title}</h3>
                  <span className="text-xs font-medium bg-background px-2 py-0.5 rounded-full border border-border/50">{colLeads.length}</span>
                </div>
                
                <div className="flex-1 overflow-y-auto space-y-3 px-1 custom-scrollbar">
                  {colLeads.map((lead, i) => (
                    <motion.div
                      key={lead.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 + i * 0.05 }}
                      className="bg-card border border-border/50 rounded-lg p-4 shadow-sm hover:border-primary/30 transition-colors cursor-pointer group"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="font-semibold text-sm text-foreground">{lead.name}</h4>
                          <span className="text-xs text-muted-foreground">{lead.handle}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full ${lead.intent === 'high' ? 'bg-emerald-500' : lead.intent === 'medium' ? 'bg-amber-500' : 'bg-muted-foreground'}`} />
                          {lead.platform === 'linkedin' && <Linkedin className="w-3.5 h-3.5 text-muted-foreground" />}
                          {lead.platform === 'x' && <SiX className="w-3.5 h-3.5 text-muted-foreground" />}
                          {lead.platform === 'instagram' && <SiInstagram className="w-3.5 h-3.5 text-muted-foreground" />}
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground line-clamp-2 mb-3 bg-secondary/50 p-2 rounded">"{lead.source}"</p>
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-medium text-muted-foreground/70">{lead.timestamp}</span>
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                          <Button variant="ghost" size="icon" className="h-6 w-6"><MessageSquare className="w-3 h-3" /></Button>
                          <Button variant="ghost" size="icon" className="h-6 w-6"><MoreHorizontal className="w-3 h-3" /></Button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

import { Link } from "wouter";
import { motion } from "framer-motion";
import { Plus, Clock, Zap } from "lucide-react";

const workspaces = [
  { id: "ws-1", name: "Meridian Studio", initials: "MS", plan: "Pro", lastActive: "2 hours ago", color: "bg-amber-500" },
  { id: "ws-2", name: "Side Project Co.", initials: "SP", plan: "Free", lastActive: "3 days ago", color: "bg-violet-500" },
];

export default function Workspaces() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-2xl">
        <div className="text-center mb-10">
          <div className="w-12 h-12 rounded-xl bg-primary mx-auto flex items-center justify-center text-primary-foreground font-serif font-bold text-2xl mb-6">A</div>
          <h1 className="text-3xl font-serif font-bold text-foreground mb-2">Choose a workspace</h1>
          <p className="text-muted-foreground">Select a workspace to continue or create a new one.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {workspaces.map((ws, i) => (
            <motion.div key={ws.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
              <Link href="/dashboard">
                <div className="group p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/50 cursor-pointer transition-all hover:shadow-lg hover:shadow-primary/5">
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl ${ws.color} flex items-center justify-center text-white font-bold text-lg shrink-0`}>{ws.initials}</div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-semibold text-foreground truncate">{ws.name}</h3>
                        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${ws.plan === "Pro" ? "bg-primary/20 text-primary" : "bg-secondary text-muted-foreground"}`}>{ws.plan}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Clock className="w-3 h-3" />
                        <span>Last active {ws.lastActive}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Link href="/onboarding">
              <div className="p-6 rounded-2xl border-2 border-dashed border-border/50 hover:border-primary/40 cursor-pointer transition-all flex items-center gap-4 text-muted-foreground hover:text-foreground group">
                <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center shrink-0 group-hover:bg-primary/10 transition-colors">
                  <Plus className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-semibold">Create new workspace</p>
                  <p className="text-xs text-muted-foreground mt-0.5">Set up a new brand or project</p>
                </div>
              </div>
            </Link>
          </motion.div>
        </div>
        <p className="text-center text-xs text-muted-foreground mt-8">
          Signed in as <span className="text-foreground font-medium">aiko@meridian.studio</span>
        </p>
      </motion.div>
    </div>
  );
}

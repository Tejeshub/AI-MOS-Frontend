import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Bell, Check, CheckCheck, Linkedin, Target, FileText, Sparkles, MessageSquare, LineChart, CreditCard, X } from "lucide-react";

interface Notification {
  id: string;
  group: "Today" | "Yesterday" | "This Week";
  icon: React.ElementType;
  iconColor: string;
  title: string;
  desc: string;
  time: string;
  read: boolean;
}

const INITIAL: Notification[] = [
  { id: "1", group: "Today", icon: Linkedin, iconColor: "bg-blue-500/20 text-blue-400", title: "New high-intent lead", desc: "@sarahjohnson_vc liked your product launch thread — likely interested in Meridian.", time: "2m ago", read: false },
  { id: "2", group: "Today", icon: X, iconColor: "bg-destructive/20 text-destructive", title: "Post failed to publish", desc: "LinkedIn post scheduled for 10:00 AM failed. Auth token may have expired.", time: "1h ago", read: false },
  { id: "3", group: "Today", icon: Sparkles, iconColor: "bg-violet-500/20 text-violet-400", title: "AI generation complete", desc: "Your Q3 Growth Sprint campaign — 12 posts are ready for review.", time: "3h ago", read: false },
  { id: "4", group: "Yesterday", icon: Target, iconColor: "bg-amber-500/20 text-amber-500", title: "Competitor alert", desc: "Figma published 3 new posts about design tokens — their most engaging content in 30 days.", time: "Yesterday 4:15 PM", read: true },
  { id: "5", group: "Yesterday", icon: FileText, iconColor: "bg-blue-500/20 text-blue-400", title: "Content ready for review", desc: "5 posts generated for your \"Build in Public\" campaign pillar are awaiting approval.", time: "Yesterday 11:30 AM", read: true },
  { id: "6", group: "Yesterday", icon: MessageSquare, iconColor: "bg-secondary text-muted-foreground", title: "Team mention", desc: "Marcus Webb mentioned you in a comment on the Instagram draft: \"@aiko thoughts on this hook?\"", time: "Yesterday 9:02 AM", read: true },
  { id: "7", group: "This Week", icon: LineChart, iconColor: "bg-teal-500/20 text-teal-400", title: "Weekly analytics report", desc: "Your reach increased 24% this week. LinkedIn driving 68% of all engagement.", time: "Mon, 8:00 AM", read: true },
  { id: "8", group: "This Week", icon: CreditCard, iconColor: "bg-orange-500/20 text-orange-400", title: "Usage alert", desc: "You've used 847 of your 1,000 monthly AI content generations. Resets in 4 days.", time: "Sun, 9:00 AM", read: true },
];

const groups = ["Today", "Yesterday", "This Week"] as const;

export default function Notifications() {
  const [notes, setNotes] = useState(INITIAL);

  const markRead = (id: string) => setNotes(n => n.map(x => x.id === id ? { ...x, read: true } : x));
  const markAllRead = () => setNotes(n => n.map(x => ({ ...x, read: true })));
  const unreadCount = notes.filter(n => !n.read).length;

  return (
    <div className="p-8 max-w-3xl mx-auto space-y-6">
      <motion.header initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h1 className="text-3xl font-serif font-bold text-foreground">Notifications</h1>
          {unreadCount > 0 && (
            <span className="px-2.5 py-0.5 rounded-full bg-primary/20 text-primary text-sm font-semibold">{unreadCount}</span>
          )}
        </div>
        {unreadCount > 0 && (
          <Button variant="outline" size="sm" onClick={markAllRead} className="gap-2 h-8">
            <CheckCheck className="w-4 h-4" />Mark all read
          </Button>
        )}
      </motion.header>

      {unreadCount === 0 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
          <Bell className="w-10 h-10 text-muted-foreground/30 mx-auto mb-3" />
          <p className="font-medium text-foreground">You're all caught up</p>
          <p className="text-sm text-muted-foreground mt-1">No unread notifications.</p>
        </motion.div>
      )}

      {groups.map(group => {
        const groupNotes = notes.filter(n => n.group === group);
        if (!groupNotes.length) return null;
        return (
          <div key={group} className="space-y-2">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground px-1">{group}</h2>
            <div className="space-y-1">
              {groupNotes.map((n, i) => (
                <motion.div
                  key={n.id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className={`group flex items-start gap-4 p-4 rounded-xl border transition-all ${!n.read ? "bg-card border-primary/20 border-l-2 border-l-primary" : "bg-card/50 border-border/30 hover:bg-card"}`}
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${n.iconColor}`}>
                    <n.icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className={`text-sm font-semibold ${n.read ? "text-muted-foreground" : "text-foreground"}`}>{n.title}</p>
                      <span className="text-xs text-muted-foreground/60 shrink-0">{n.time}</span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-0.5 leading-relaxed">{n.desc}</p>
                  </div>
                  {!n.read && (
                    <button onClick={() => markRead(n.id)} className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 rounded-md hover:bg-secondary text-muted-foreground hover:text-foreground shrink-0">
                      <Check className="w-3.5 h-3.5" />
                    </button>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

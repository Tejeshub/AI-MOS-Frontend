import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, ChevronRight, X, Edit2, Trash2, Calendar as CalendarIcon, Sparkles, Linkedin, Mail } from "lucide-react";
import { SiInstagram, SiX } from "react-icons/si";

type Platform = "linkedin" | "instagram" | "x" | "email";
type Status = "draft" | "scheduled" | "approved" | "published" | "failed";

interface CalPost {
  id: string;
  date: number;
  platform: Platform;
  status: Status;
  content: string;
}

const platformColors: Record<Platform, string> = {
  linkedin: "bg-blue-500",
  instagram: "bg-pink-500",
  x: "bg-slate-400",
  email: "bg-emerald-500",
};
const statusColors: Record<Status, string> = {
  draft: "bg-secondary text-muted-foreground",
  scheduled: "bg-blue-500/20 text-blue-400",
  approved: "bg-emerald-500/20 text-emerald-400",
  published: "bg-primary/20 text-primary",
  failed: "bg-destructive/20 text-destructive",
};

function PlatIcon({ p }: { p: Platform }) {
  const cls = "w-3.5 h-3.5";
  if (p === "linkedin") return <Linkedin className={cls} />;
  if (p === "instagram") return <SiInstagram className={cls} />;
  if (p === "x") return <SiX className={cls} />;
  return <Mail className={cls} />;
}

const MOCK_POSTS: CalPost[] = [
  { id: "1", date: 2, platform: "linkedin", status: "published", content: "Design systems are the foundation of scalable product development. Here's why every team needs one in 2026..." },
  { id: "2", date: 2, platform: "x", status: "published", content: "Hot take: most design systems fail not because of bad components, but because of poor documentation." },
  { id: "3", date: 5, platform: "instagram", status: "published", content: "Behind the scenes of building Meridian 2.0. Swipe to see our design process." },
  { id: "4", date: 7, platform: "linkedin", status: "published", content: "We analyzed 47 design systems from top tech companies. Here's what separates the good from the great." },
  { id: "5", date: 9, platform: "email", status: "published", content: "Subject: Your design system health check (free template inside)" },
  { id: "6", date: 12, platform: "x", status: "published", content: "3 things that kill design system adoption:\n1. No clear ownership\n2. Outdated docs\n3. Slow contribution process" },
  { id: "7", date: 14, platform: "linkedin", status: "published", content: "Case study: How a 50-person startup reduced CSS debt by 80% with Meridian. Full breakdown thread..." },
  { id: "8", date: 16, platform: "instagram", status: "approved", content: "Typography matters more than you think. A visual guide to choosing the right type scale." },
  { id: "9", date: 19, platform: "linkedin", status: "scheduled", content: "The future of design ops: AI-assisted consistency checking. What we're building at Meridian..." },
  { id: "10", date: 21, platform: "x", status: "scheduled", content: "Unpopular opinion: Figma is not your design system. It's just where you draw components." },
  { id: "11", date: 23, platform: "email", status: "scheduled", content: "Subject: Q3 product update — what's new in Meridian" },
  { id: "12", date: 24, platform: "linkedin", status: "draft", content: "Interview: How [Company] onboarded 12 engineers to their design system in under a week." },
  { id: "13", date: 26, platform: "instagram", status: "draft", content: "Color palette deep dive — why we chose these 5 colors for our brand." },
  { id: "14", date: 28, platform: "x", status: "draft", content: "Design systems are a team sport. How do you build buy-in across engineers and designers?" },
  { id: "15", date: 30, platform: "linkedin", status: "draft", content: "End of month wrap: what worked in our content strategy this month." },
];

export default function CalendarPage() {
  const today = new Date();
  const [viewMode, setViewMode] = useState<"month" | "week">("month");
  const [platformFilter, setPlatformFilter] = useState<"all" | Platform>("all");
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());

  const firstDay = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

  const filtered = MOCK_POSTS.filter(p => platformFilter === "all" || p.platform === platformFilter);
  const dayPosts = (d: number) => filtered.filter(p => p.date === d);

  const monthName = new Date(currentYear, currentMonth).toLocaleString("default", { month: "long" });

  const selectedPosts = selectedDay ? dayPosts(selectedDay) : [];

  return (
    <div className="p-6 max-w-7xl mx-auto h-full flex flex-col gap-6">
      <motion.header initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif font-bold text-foreground">Content Calendar</h1>
          <p className="text-muted-foreground text-sm mt-1">Plan, schedule, and manage your content pipeline.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="gap-2 h-9"><Sparkles className="w-4 h-4 text-primary" />Fill gaps</Button>
          <Button size="sm" className="gap-2 h-9 bg-primary text-primary-foreground"><CalendarIcon className="w-4 h-4" />Generate week</Button>
        </div>
      </motion.header>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex gap-1 p-1 bg-card border border-border/50 rounded-lg">
          {(["month","week"] as const).map(m => (
            <button key={m} onClick={() => setViewMode(m)} className={`px-3 py-1.5 rounded-md text-sm font-medium capitalize transition-all ${viewMode === m ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>{m}</button>
          ))}
        </div>
        <div className="flex gap-1 p-1 bg-card border border-border/50 rounded-lg">
          {(["all","linkedin","instagram","x","email"] as const).map(f => (
            <button key={f} onClick={() => setPlatformFilter(f)} className={`px-3 py-1.5 rounded-md text-sm font-medium capitalize transition-all ${platformFilter === f ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>{f === "all" ? "All" : f}</button>
          ))}
        </div>
      </div>

      <div className="flex gap-6 flex-1">
        <div className="flex-1">
          <div className="flex items-center justify-between mb-4">
            <button onClick={() => { const d = new Date(currentYear, currentMonth - 1); setCurrentMonth(d.getMonth()); setCurrentYear(d.getFullYear()); }} className="p-2 rounded-lg hover:bg-secondary transition-colors"><ChevronLeft className="w-4 h-4" /></button>
            <h2 className="font-serif font-bold text-lg text-foreground">{monthName} {currentYear}</h2>
            <button onClick={() => { const d = new Date(currentYear, currentMonth + 1); setCurrentMonth(d.getMonth()); setCurrentYear(d.getFullYear()); }} className="p-2 rounded-lg hover:bg-secondary transition-colors"><ChevronRight className="w-4 h-4" /></button>
          </div>

          {viewMode === "month" && (
            <div className="border border-border/50 rounded-xl overflow-hidden">
              <div className="grid grid-cols-7 border-b border-border/50">
                {["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map(d => (
                  <div key={d} className="py-2 text-center text-xs font-medium text-muted-foreground">{d}</div>
                ))}
              </div>
              <div className="grid grid-cols-7">
                {Array.from({ length: firstDay }).map((_, i) => (
                  <div key={`e-${i}`} className="min-h-[80px] border-b border-r border-border/30 bg-secondary/20" />
                ))}
                {Array.from({ length: daysInMonth }).map((_, i) => {
                  const day = i + 1;
                  const posts = dayPosts(day);
                  const isToday = day === today.getDate() && currentMonth === today.getMonth() && currentYear === today.getFullYear();
                  const isSelected = selectedDay === day;
                  return (
                    <motion.div
                      key={day}
                      onClick={() => setSelectedDay(selectedDay === day ? null : day)}
                      className={`min-h-[80px] border-b border-r border-border/30 p-1.5 cursor-pointer transition-colors ${isSelected ? "bg-primary/10" : "hover:bg-secondary/40"}`}
                    >
                      <span className={`text-xs font-medium w-6 h-6 flex items-center justify-center rounded-full mb-1 ${isToday ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}>{day}</span>
                      <div className="flex flex-wrap gap-0.5">
                        {posts.slice(0, 3).map(p => (
                          <div key={p.id} className={`w-2 h-2 rounded-full ${platformColors[p.platform]}`} title={p.platform} />
                        ))}
                        {posts.length > 3 && <span className="text-[10px] text-muted-foreground">+{posts.length - 3}</span>}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          )}

          {viewMode === "week" && (
            <div className="grid grid-cols-7 gap-2">
              {["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map((d, i) => {
                const dayNum = i + 15;
                const posts = dayPosts(dayNum);
                return (
                  <div key={d} className="space-y-2">
                    <div className="text-center text-xs font-medium text-muted-foreground py-1">{d}</div>
                    {posts.length === 0 ? (
                      <div className="min-h-[120px] border border-dashed border-border/30 rounded-lg" />
                    ) : (
                      <div className="space-y-1.5">
                        {posts.map(p => (
                          <div key={p.id} className={`p-2 rounded-lg border border-border/30 bg-card border-l-2 ${platformColors[p.platform]}`}>
                            <p className="text-[11px] text-foreground line-clamp-2 leading-tight">{p.content}</p>
                            <Badge className={`text-[10px] mt-1 px-1.5 ${statusColors[p.status]}`}>{p.status}</Badge>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          <div className="flex items-center gap-4 mt-4 flex-wrap">
            {(Object.entries(statusColors) as [Status, string][]).map(([s, cls]) => (
              <div key={s} className="flex items-center gap-1.5">
                <div className={`w-2.5 h-2.5 rounded-full ${cls.includes("bg-") ? cls.split(" ")[0] : "bg-secondary"}`} />
                <span className="text-xs text-muted-foreground capitalize">{s}</span>
              </div>
            ))}
          </div>
        </div>

        <AnimatePresence>
          {selectedDay && (
            <motion.div
              initial={{ x: 40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 40, opacity: 0 }}
              className="w-80 shrink-0"
            >
              <div className="bg-card border border-border/50 rounded-xl overflow-hidden h-full">
                <div className="flex items-center justify-between p-4 border-b border-border/30">
                  <h3 className="font-semibold text-foreground">{monthName} {selectedDay}</h3>
                  <button onClick={() => setSelectedDay(null)} className="text-muted-foreground hover:text-foreground"><X className="w-4 h-4" /></button>
                </div>
                <div className="p-4 space-y-3 overflow-y-auto">
                  {selectedPosts.length === 0 ? (
                    <div className="text-center py-8">
                      <CalendarIcon className="w-8 h-8 text-muted-foreground/30 mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground">No posts scheduled</p>
                      <Button size="sm" variant="outline" className="mt-3">Add post</Button>
                    </div>
                  ) : (
                    selectedPosts.map(p => (
                      <div key={p.id} className="p-3 rounded-lg bg-background border border-border/30">
                        <div className="flex items-center gap-2 mb-2">
                          <div className={`w-5 h-5 rounded-full ${platformColors[p.platform]} flex items-center justify-center text-white`}><PlatIcon p={p.platform} /></div>
                          <span className="text-xs font-medium capitalize text-muted-foreground">{p.platform}</span>
                          <Badge className={`ml-auto text-[10px] px-1.5 ${statusColors[p.status]}`}>{p.status}</Badge>
                        </div>
                        <p className="text-xs text-foreground leading-relaxed line-clamp-4">{p.content}</p>
                        <div className="flex gap-1.5 mt-2">
                          <Button size="sm" variant="outline" className="h-7 text-xs gap-1"><Edit2 className="w-3 h-3" />Edit</Button>
                          <Button size="sm" variant="outline" className="h-7 text-xs gap-1 text-destructive hover:text-destructive"><Trash2 className="w-3 h-3" />Delete</Button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

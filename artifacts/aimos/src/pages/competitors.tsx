import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus, ChevronDown, ChevronUp, Bell, Target, Linkedin } from "lucide-react";
import { SiInstagram, SiX, SiYoutube } from "react-icons/si";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

const competitors = [
  {
    id: "c1", name: "Figma", domain: "figma.com", initials: "FG", color: "bg-violet-500",
    stats: { postsPerWeek: 12, avgEngagement: "4.8%", platforms: 5 },
    themes: [
      { name: "Product Updates", pct: 38 },
      { name: "Community/Plugins", pct: 27 },
      { name: "Design Education", pct: 22 },
      { name: "Company Culture", pct: 13 },
    ],
    wellDone: ["Extremely consistent brand voice", "Strong community-generated content", "Excellent Figma Community presence"],
    misses: ["Rarely addresses enterprise pain points", "Little thought leadership on design ops", "No long-form content strategy"],
    x: 20, y: 25,
  },
  {
    id: "c2", name: "Canva", domain: "canva.com", initials: "CA", color: "bg-blue-500",
    stats: { postsPerWeek: 18, avgEngagement: "6.2%", platforms: 7 },
    themes: [
      { name: "User Stories", pct: 40 },
      { name: "Product Features", pct: 30 },
      { name: "Design Tips", pct: 20 },
      { name: "Seasonal Content", pct: 10 },
    ],
    wellDone: ["Massive content volume across all platforms", "Excellent SEO-driven content", "Strong influencer partnerships"],
    misses: ["Positioned for non-designers — not your audience", "No B2B angle", "Little depth on enterprise/team use cases"],
    x: 65, y: 70,
  },
  {
    id: "c3", name: "Adobe Express", domain: "adobe.com/express", initials: "AE", color: "bg-red-500",
    stats: { postsPerWeek: 8, avgEngagement: "2.1%", platforms: 4 },
    themes: [
      { name: "Brand Content", pct: 35 },
      { name: "Template Showcases", pct: 30 },
      { name: "Adobe Ecosystem", pct: 25 },
      { name: "Tutorials", pct: 10 },
    ],
    wellDone: ["Strong brand recognition via Adobe halo", "Good tutorial content", "Cross-product integrations highlighted well"],
    misses: ["Weak engagement despite follower count", "Little personality in content", "No community building strategy"],
    x: 42, y: 48,
  },
];

const alerts = [
  { competitor: "Figma", change: "Published 3 posts about AI design tools — highest engagement this month", count: 3 },
  { competitor: "Canva", change: "Launched new LinkedIn newsletter with 12k subscribers in first week", count: 1 },
  { competitor: "Adobe Express", change: "Engagement rate dropped 18% — possible audience mismatch in content", count: 1 },
];

function HeatmapCell({ value }: { value: number }) {
  const opacity = value / 5;
  return <div className="w-6 h-6 rounded-sm" style={{ backgroundColor: `hsl(35 90% 55% / ${opacity})` }} />;
}

const heatmap = Array.from({ length: 5 }, (_, r) =>
  Array.from({ length: 7 }, (_, c) => Math.floor(Math.random() * 5))
);

export default function Competitors() {
  const [expanded, setExpanded] = useState<string | null>(null);
  const [addInput, setAddInput] = useState("");

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6">
      <motion.header initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-serif font-bold text-foreground">Competitor Intelligence</h1>
          <p className="text-muted-foreground mt-1">Track rivals and find gaps in their content strategy.</p>
        </div>
        <div className="flex items-center gap-2">
          <Input value={addInput} onChange={e => setAddInput(e.target.value)} placeholder="competitor.com" className="w-44 bg-card h-9" />
          <Button size="sm" className="bg-primary text-primary-foreground gap-1.5 h-9"><Plus className="w-4 h-4" />Add</Button>
        </div>
      </motion.header>

      <div className="space-y-2">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Changes Since Last Week</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {alerts.map((a, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
              <Card className="bg-card border-amber-500/20">
                <CardContent className="pt-4 pb-3">
                  <div className="flex items-start gap-2.5">
                    <Bell className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <p className="text-sm font-semibold text-foreground">{a.competitor}</p>
                        {a.count > 1 && <Badge className="text-xs bg-amber-500/20 text-amber-500">{a.count} changes</Badge>}
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">{a.change}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {competitors.map((c, i) => (
          <motion.div key={c.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
            <Card className="bg-card border-border/50">
              <CardContent className="pt-5 space-y-3">
                <div className="flex items-center gap-3">
                  <div className={`w-11 h-11 rounded-xl ${c.color} flex items-center justify-center text-white font-bold text-sm shrink-0`}>{c.initials}</div>
                  <div>
                    <p className="font-semibold text-foreground">{c.name}</p>
                    <p className="text-xs text-muted-foreground">{c.domain}</p>
                  </div>
                </div>
                <div className="flex gap-1">
                  <Linkedin className="w-4 h-4 text-muted-foreground" />
                  <SiInstagram className="w-4 h-4 text-muted-foreground" />
                  <SiX className="w-4 h-4 text-muted-foreground" />
                  <SiYoutube className="w-4 h-4 text-muted-foreground" />
                </div>
                <Button size="sm" variant="outline" className="w-full h-8 text-xs" onClick={() => setExpanded(expanded === c.id ? null : c.id)}>
                  View profile {expanded === c.id ? <ChevronUp className="w-3 h-3 ml-1" /> : <ChevronDown className="w-3 h-3 ml-1" />}
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div>
        <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">Positioning Matrix</h2>
        <Card className="bg-card border-border/50">
          <CardContent className="pt-6">
            <div className="relative h-64 border border-border/30 rounded-xl overflow-hidden bg-background">
              <div className="absolute inset-0">
                <div className="absolute inset-0 border-b border-r border-border/20" style={{ left: "50%", bottom: "50%" }} />
                <div className="absolute w-px h-full bg-border/20" style={{ left: "50%" }} />
                <div className="absolute h-px w-full bg-border/20" style={{ top: "50%" }} />
                <p className="absolute text-xs text-muted-foreground/50 left-2 top-2">High Engagement</p>
                <p className="absolute text-xs text-muted-foreground/50 left-2 bottom-2">Low Engagement</p>
                <p className="absolute text-xs text-muted-foreground/50 right-2 bottom-2">High Volume</p>
                <p className="absolute text-xs text-muted-foreground/50 left-2 bottom-2 ml-20">Low Volume</p>
                {competitors.map((c) => (
                  <div key={c.id} className={`absolute w-9 h-9 rounded-full ${c.color} flex items-center justify-center text-white text-xs font-bold shadow-md`} style={{ left: `calc(${c.x}% - 18px)`, top: `calc(${100 - c.y}% - 18px)` }}>
                    {c.initials}
                  </div>
                ))}
                <div className="absolute w-9 h-9 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xs font-bold shadow-lg ring-2 ring-primary/40" style={{ left: "calc(30% - 18px)", top: "calc(35% - 18px)" }}>
                  MS
                </div>
                <p className="absolute text-[10px] font-semibold text-primary" style={{ left: "calc(30% + 16px)", top: "calc(35% - 8px)" }}>You</p>
              </div>
            </div>
            <p className="text-xs text-center text-muted-foreground mt-2">X axis: Content Volume · Y axis: Engagement Quality · MS = Meridian Studio</p>
          </CardContent>
        </Card>
      </div>

      <AnimatePresence>
        {expanded && (() => {
          const c = competitors.find(x => x.id === expanded)!;
          return (
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} key={expanded}>
              <Card className="bg-card border-border/50">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-lg ${c.color} flex items-center justify-center text-white font-bold text-sm`}>{c.initials}</div>
                    <CardTitle className="font-serif text-lg">{c.name} — Full Profile</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-3 gap-4">
                    {[
                      { label: "Posts/Week", value: c.stats.postsPerWeek },
                      { label: "Avg Engagement", value: c.stats.avgEngagement },
                      { label: "Platforms", value: c.stats.platforms },
                    ].map(({ label, value }) => (
                      <div key={label} className="text-center p-3 rounded-xl bg-background border border-border/30">
                        <p className="text-2xl font-serif font-bold text-foreground">{value}</p>
                        <p className="text-xs text-muted-foreground">{label}</p>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div>
                      <p className="text-sm font-semibold text-foreground mb-3">Top Content Themes</p>
                      <ResponsiveContainer width="100%" height={180}>
                        <BarChart data={c.themes} layout="vertical" margin={{ left: 8 }}>
                          <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="hsl(var(--border))" />
                          <XAxis type="number" tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} unit="%" />
                          <YAxis type="category" dataKey="name" tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} width={110} axisLine={false} tickLine={false} />
                          <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px", fontSize: 11 }} formatter={(v: number) => [`${v}%`, "Share"]} />
                          <Bar dataKey="pct" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-foreground mb-3">Posting Frequency Heatmap</p>
                      <div className="space-y-1">
                        <div className="grid grid-cols-7 gap-1 mb-1">
                          {["M","T","W","T","F","S","S"].map((d, i) => <p key={i} className="text-[10px] text-muted-foreground text-center">{d}</p>)}
                        </div>
                        {heatmap.map((row, ri) => (
                          <div key={ri} className="grid grid-cols-7 gap-1">
                            {row.map((val, ci) => <HeatmapCell key={ci} value={val} />)}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <p className="text-sm font-semibold text-emerald-400 mb-2">What they do well</p>
                      <ul className="space-y-1.5">{c.wellDone.map((w, i) => <li key={i} className="text-sm text-muted-foreground flex items-start gap-2"><span className="text-emerald-500 shrink-0">+</span>{w}</li>)}</ul>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-destructive mb-2">What they miss</p>
                      <ul className="space-y-1.5">{c.misses.map((m, i) => <li key={i} className="text-sm text-muted-foreground flex items-start gap-2"><span className="text-destructive shrink-0">−</span>{m}</li>)}</ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })()}
      </AnimatePresence>
    </div>
  );
}

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, Check, Loader2, TrendingUp, Users, Globe, BarChart2, Sparkles } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

const setupSteps = [
  "Scanning industry data",
  "Analyzing search trends",
  "Building audience map",
  "Identifying gaps",
];
const setupTimings = [800, 1800, 2800, 3600];

const trendData = [
  { month: "Jan", volume: 4200 },
  { month: "Feb", volume: 4800 },
  { month: "Mar", volume: 5100 },
  { month: "Apr", volume: 6200 },
  { month: "May", volume: 7400 },
  { month: "Jun", volume: 9100 },
  { month: "Jul", volume: 11200 },
];

const keywords = [
  { kw: "design system", vol: "49,500", diff: "High", use: "Pillar content" },
  { kw: "component library", vol: "22,200", diff: "Medium", use: "Tutorial posts" },
  { kw: "UI tokens", vol: "8,100", diff: "Low", use: "Thought leadership" },
  { kw: "Figma design system", vol: "18,000", diff: "High", use: "Comparison posts" },
  { kw: "design ops", vol: "5,400", diff: "Medium", use: "Industry insights" },
  { kw: "atomic design", vol: "12,100", diff: "Medium", use: "Educational content" },
  { kw: "style guide", vol: "33,100", diff: "High", use: "SEO content" },
  { kw: "design handoff", vol: "9,900", diff: "Low", use: "Pain point posts" },
];

const trends = [
  { topic: "AI-generated design systems", growth: "+340%", desc: "Teams using AI to scaffold component libraries" },
  { topic: "Token-driven theming", growth: "+182%", desc: "CSS and design tokens for multi-brand support" },
  { topic: "No-code component builders", growth: "+127%", desc: "Visual tools for building component libraries" },
  { topic: "Design system audits", growth: "+94%", desc: "Consulting and tooling for legacy system cleanup" },
];

const gaps = [
  { opp: "Enterprise migration content", score: 91, desc: "Very few competitors cover moving from legacy CSS to design systems." },
  { opp: "ROI calculators for design systems", score: 87, desc: "Decision-makers want business case content — almost no one provides it." },
  { opp: "Multi-brand token strategies", score: 76, desc: "Growing demand from agencies managing multiple brand identities." },
  { opp: "Design system onboarding guides", score: 68, desc: "Teams struggle to onboard engineers — sparse tutorial content." },
];

export default function Research() {
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);
  const [progress, setProgress] = useState<number[]>([]);
  const [keywords2, setKeywords2] = useState(["design system", "component library", "UI tokens"]);
  const [kwInput, setKwInput] = useState("");

  const runResearch = async () => {
    setRunning(true);
    setProgress([]);
    let cancelled = false;
    setupTimings.forEach((t, i) => {
      setTimeout(() => { if (!cancelled) setProgress(p => [...p, i]); }, t);
    });
    setTimeout(() => {
      if (!cancelled) { setRunning(false); setDone(true); }
    }, 4200);
    return () => { cancelled = true; };
  };

  const addKw = () => {
    if (!kwInput.trim()) return;
    setKeywords2(k => [...k, kwInput.trim()]);
    setKwInput("");
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6">
      <motion.header initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-serif font-bold text-foreground">Market Research</h1>
        <p className="text-muted-foreground mt-1">AI-powered industry analysis to sharpen your strategy.</p>
      </motion.header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="space-y-4">
          <Card className="bg-card border-border/50">
            <CardHeader><CardTitle className="text-base">Research Configuration</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Industry</label>
                <Input defaultValue="SaaS / Developer Tools" className="bg-background" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Keywords</label>
                <div className="flex flex-wrap gap-1.5 p-2 min-h-[60px] rounded-lg bg-background border border-border">
                  {keywords2.map((k, i) => (
                    <span key={i} className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary/20 text-primary text-xs font-medium">
                      {k}
                      <button onClick={() => setKeywords2(ks => ks.filter((_, j) => j !== i))} className="opacity-60 hover:opacity-100">×</button>
                    </span>
                  ))}
                  <input value={kwInput} onChange={e => setKwInput(e.target.value)} onKeyDown={e => { if (e.key === "Enter") { e.preventDefault(); addKw(); } }} placeholder="Add keyword..." className="flex-1 min-w-[100px] bg-transparent text-sm outline-none placeholder:text-muted-foreground/50" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Geographic focus</label>
                <Input defaultValue="North America, Europe" className="bg-background" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Research depth</label>
                <div className="grid grid-cols-3 gap-2">
                  {["Quick","Standard","Deep"].map(d => (
                    <button key={d} className={`h-9 rounded-lg border text-xs font-medium transition-all ${d === "Standard" ? "border-primary bg-primary/10 text-primary" : "border-border bg-secondary text-muted-foreground hover:text-foreground"}`}>{d}</button>
                  ))}
                </div>
              </div>
              <Button onClick={runResearch} disabled={running} className="w-full bg-primary text-primary-foreground gap-2">
                {running ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
                {running ? "Running research..." : "Run Research"}
              </Button>
            </CardContent>
          </Card>

          {running && (
            <Card className="bg-card border-border/50">
              <CardContent className="pt-5 space-y-3">
                {setupSteps.map((s, i) => {
                  const isDone = progress.includes(i);
                  const isActive = !isDone && (i === 0 || progress.includes(i - 1));
                  return (
                    <div key={i} className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${isDone ? "bg-emerald-500" : isActive ? "bg-primary/20" : "bg-secondary"}`}>
                        {isDone ? <Check className="w-3 h-3 text-white" /> : isActive ? <Loader2 className="w-3 h-3 text-primary animate-spin" /> : <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground/30" />}
                      </div>
                      <span className={`text-xs font-medium ${isDone ? "text-foreground" : isActive ? "text-foreground" : "text-muted-foreground/50"}`}>{s}</span>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          )}
        </div>

        <div className="lg:col-span-2">
          {!done ? (
            <div className="flex flex-col items-center justify-center h-full min-h-[400px] bg-card rounded-xl border border-border/50 text-center p-8">
              <Search className="w-12 h-12 text-muted-foreground/30 mb-4" />
              <h3 className="font-serif font-bold text-xl text-foreground mb-2">No research yet</h3>
              <p className="text-muted-foreground text-sm max-w-xs">Configure your parameters on the left and click Run Research to generate industry insights.</p>
            </div>
          ) : (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <Tabs defaultValue="overview">
                <TabsList className="bg-card border border-border/50 flex-wrap h-auto">
                  <TabsTrigger value="overview">Industry Overview</TabsTrigger>
                  <TabsTrigger value="audience">Audience</TabsTrigger>
                  <TabsTrigger value="keywords">Keywords</TabsTrigger>
                  <TabsTrigger value="trends">Trends</TabsTrigger>
                  <TabsTrigger value="gaps">Gaps</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-4 mt-4">
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { icon: Globe, label: "Market Size", value: "$24.8B", sub: "Design tools & ops" },
                      { icon: TrendingUp, label: "Growth Rate", value: "18% YoY", sub: "Accelerating" },
                      { icon: BarChart2, label: "Key Players", value: "147+", sub: "Active vendors" },
                    ].map(({ icon: Icon, label, value, sub }, i) => (
                      <motion.div key={label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
                        <Card className="bg-card border-border/50">
                          <CardContent className="pt-4 pb-3">
                            <Icon className="w-5 h-5 text-primary mb-2" />
                            <p className="text-2xl font-serif font-bold text-foreground">{value}</p>
                            <p className="text-xs font-medium text-foreground">{label}</p>
                            <p className="text-xs text-muted-foreground">{sub}</p>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                  <Card className="bg-card border-border/50">
                    <CardHeader><CardTitle className="text-sm">Search Interest Trend — "Design Systems"</CardTitle></CardHeader>
                    <CardContent>
                      <ResponsiveContainer width="100%" height={180}>
                        <LineChart data={trendData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                          <XAxis dataKey="month" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
                          <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
                          <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px", fontSize: 12 }} />
                          <Line type="monotone" dataKey="volume" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} />
                        </LineChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>
                  <Card className="bg-card border-border/50">
                    <CardContent className="pt-5 text-sm text-muted-foreground leading-relaxed space-y-2">
                      <p>The design systems market is experiencing sustained growth driven by enterprise digital transformation and the proliferation of multi-platform products. Organizations are investing heavily in component libraries and token-driven design infrastructure to reduce development cycles and maintain visual consistency at scale.</p>
                      <p>Key growth drivers include the rise of design-to-code tooling, increased adoption of Figma as a platform ecosystem, and pressure to ship faster with fewer UI inconsistencies. The SMB segment represents an underserved opportunity with strong willingness-to-pay.</p>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="audience" className="space-y-4 mt-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { name: "Design Lead / Manager", company: "Mid-market SaaS (50-500 people)", pains: ["Inconsistent UI across teams", "Slow design handoff", "No single source of truth"], goals: ["Ship faster with higher quality", "Reduce designer/dev friction"], platforms: ["LinkedIn", "Twitter", "Figma Community"] },
                      { name: "Front-End Tech Lead", company: "Scale-up startup (20-200 people)", pains: ["CSS sprawl and duplication", "Onboarding new devs is slow", "Figma and code are always out of sync"], goals: ["Reduce component duplication", "Establish clear ownership model"], platforms: ["LinkedIn", "Dev.to", "GitHub"] },
                    ].map((p, i) => (
                      <motion.div key={i} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                        <Card className="bg-card border-border/50">
                          <CardContent className="pt-5 space-y-3">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">{p.name.split(" ").map(w => w[0]).join("").slice(0, 2)}</div>
                              <div>
                                <p className="font-semibold text-sm text-foreground">{p.name}</p>
                                <p className="text-xs text-muted-foreground">{p.company}</p>
                              </div>
                            </div>
                            <div>
                              <p className="text-xs font-semibold text-muted-foreground mb-1.5">Pain Points</p>
                              <ul className="space-y-1">{p.pains.map((pt, j) => <li key={j} className="text-xs text-foreground flex items-start gap-1.5"><span className="text-destructive shrink-0">•</span>{pt}</li>)}</ul>
                            </div>
                            <div>
                              <p className="text-xs font-semibold text-muted-foreground mb-1.5">Goals</p>
                              <ul className="space-y-1">{p.goals.map((g, j) => <li key={j} className="text-xs text-foreground flex items-start gap-1.5"><span className="text-emerald-500 shrink-0">•</span>{g}</li>)}</ul>
                            </div>
                            <div className="flex flex-wrap gap-1">
                              {p.platforms.map(pl => <Badge key={pl} variant="secondary" className="text-xs">{pl}</Badge>)}
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="keywords" className="mt-4">
                  <Card className="bg-card border-border/50">
                    <CardContent className="pt-4">
                      <table className="w-full text-sm">
                        <thead><tr className="border-b border-border/50">
                          {["Keyword","Monthly Volume","Difficulty","Recommended Use"].map(h => <th key={h} className="text-left pb-3 text-xs font-medium text-muted-foreground">{h}</th>)}
                        </tr></thead>
                        <tbody>
                          {keywords.map((k, i) => (
                            <motion.tr key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.04 }} className="border-b border-border/30 last:border-0">
                              <td className="py-3 font-medium text-foreground">{k.kw}</td>
                              <td className="py-3 text-muted-foreground">{k.vol}</td>
                              <td className="py-3"><Badge className={`text-xs ${k.diff === "High" ? "bg-destructive/20 text-destructive" : k.diff === "Medium" ? "bg-amber-500/20 text-amber-500" : "bg-emerald-500/20 text-emerald-400"}`}>{k.diff}</Badge></td>
                              <td className="py-3 text-muted-foreground">{k.use}</td>
                            </motion.tr>
                          ))}
                        </tbody>
                      </table>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="trends" className="mt-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {trends.map((t, i) => (
                      <motion.div key={i} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
                        <Card className="bg-card border-border/50">
                          <CardContent className="pt-5">
                            <div className="flex items-start justify-between mb-2">
                              <p className="font-semibold text-sm text-foreground">{t.topic}</p>
                              <Badge className="text-xs bg-emerald-500/20 text-emerald-400 shrink-0 ml-2">{t.growth}</Badge>
                            </div>
                            <p className="text-xs text-muted-foreground">{t.desc}</p>
                            <Button size="sm" variant="outline" className="mt-3 h-7 text-xs gap-1"><Sparkles className="w-3 h-3" />Generate post</Button>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="gaps" className="space-y-3 mt-4">
                  {gaps.map((g, i) => (
                    <motion.div key={i} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}>
                      <Card className="bg-card border-border/50">
                        <CardContent className="pt-4 space-y-3">
                          <div className="flex items-start justify-between gap-4">
                            <p className="font-semibold text-sm text-foreground">{g.opp}</p>
                            <span className="text-lg font-serif font-bold text-primary shrink-0">{g.score}</span>
                          </div>
                          <p className="text-xs text-muted-foreground">{g.desc}</p>
                          <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                            <motion.div className="h-full bg-primary rounded-full" initial={{ width: 0 }} animate={{ width: `${g.score}%` }} transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 + i * 0.1 }} />
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </TabsContent>
              </Tabs>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}

import { useState } from "react";
import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Copy, Check, Edit2, Plus, RefreshCw, Linkedin, Mail } from "lucide-react";
import { SiInstagram, SiX } from "react-icons/si";
import { toast } from "sonner";

const palette = [
  { name: "Primary", hex: "#F59E0B", bg: "bg-amber-500" },
  { name: "Secondary", hex: "#1E293B", bg: "bg-slate-800" },
  { name: "Accent", hex: "#0EA5E9", bg: "bg-sky-500" },
  { name: "Background", hex: "#141210", bg: "bg-[#141210]" },
  { name: "Text", hex: "#F8FAFC", bg: "bg-slate-50" },
];

const pillars = [
  { icon: "🎓", name: "Product Education", desc: "Teach users how to get maximum value from our platform.", topics: ["Deep-dive tutorials", "Use case breakdowns", "Feature spotlights"] },
  { icon: "📊", name: "Industry Insights", desc: "Share data, trends, and analysis from the design systems space.", topics: ["Market reports", "Trend analysis", "Expert interviews"] },
  { icon: "🛠️", name: "Build in Public", desc: "Transparent stories about building our product and company.", topics: ["Milestone updates", "Failures & learnings", "Team spotlights"] },
  { icon: "💡", name: "Thought Leadership", desc: "Opinionated takes on the future of design and development.", topics: ["Hot takes", "Prediction posts", "Opinion essays"] },
  { icon: "🤝", name: "Community Stories", desc: "Spotlight customers and community members using Meridian.", topics: ["Case studies", "User testimonials", "Community highlights"] },
];

const ctaRows = [
  { stage: "Awareness", cta: "Learn how leading teams scale design", platforms: ["LinkedIn", "X"] },
  { stage: "Consideration", cta: "See how [Company] cut component debt by 60%", platforms: ["LinkedIn", "Email"] },
  { stage: "Conversion", cta: "Start your free 14-day trial — no card needed", platforms: ["Email", "LinkedIn", "X"] },
];

const personalityTraits = ["Authoritative", "Innovative", "Approachable", "Expert", "Trustworthy", "Clear", "Bold"];

const platformTones = [
  { platform: "LinkedIn", Icon: Linkedin, tone: "Professional & insightful", desc: "Longer form, educational content. Lead with a strong hook. Show expertise without being salesy. Use data and specific examples." },
  { platform: "Instagram", Icon: SiInstagram, tone: "Visual & inspirational", desc: "Design-forward content. Short captions with strong CTAs. Use aesthetic visuals. Hashtags in first comment." },
  { platform: "X / Twitter", Icon: SiX, tone: "Concise & opinionated", desc: "Hot takes, quick insights, live commentary. Engage in threads. Use humor sparingly. Always conversational." },
  { platform: "Email", Icon: Mail, tone: "Direct & personal", desc: "Write as if to one person. Lead with value, not promotion. Short paragraphs. One clear CTA per email." },
];

function CircularScore({ score }: { score: number }) {
  const r = 52;
  const circ = 2 * Math.PI * r;
  const offset = circ - (score / 100) * circ;
  return (
    <div className="relative w-36 h-36 flex items-center justify-center">
      <svg className="absolute" width={144} height={144} viewBox="0 0 144 144">
        <circle cx={72} cy={72} r={r} fill="none" stroke="hsl(var(--border))" strokeWidth={10} />
        <motion.circle
          cx={72} cy={72} r={r} fill="none" stroke="hsl(var(--primary))" strokeWidth={10}
          strokeLinecap="round" strokeDasharray={circ}
          initial={{ strokeDashoffset: circ }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          transform="rotate(-90 72 72)"
        />
      </svg>
      <div className="text-center">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="text-3xl font-serif font-bold text-foreground">{score}</motion.p>
        <p className="text-xs text-muted-foreground">Brand Health</p>
      </div>
    </div>
  );
}

export default function BrandDNA() {
  const [activeTrait, setActiveTrait] = useState<string[]>(["Authoritative", "Innovative", "Approachable"]);
  const [copied, setCopied] = useState<string | null>(null);
  const [checkText, setCheckText] = useState("");
  const [checking, setChecking] = useState(false);
  const [checkResult, setCheckResult] = useState<null | { score: number; feedback: string[] }>(null);

  const copyHex = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopied(hex);
    toast.success("Hex copied to clipboard");
    setTimeout(() => setCopied(null), 2000);
  };

  const runCheck = async () => {
    if (!checkText.trim()) return;
    setChecking(true);
    await new Promise(r => setTimeout(r, 1500));
    setChecking(false);
    setCheckResult({
      score: 84,
      feedback: [
        "Strong professional tone — matches LinkedIn voice guidelines",
        "Good use of specific data points (builds authority)",
        "Slightly long — consider trimming for X/Twitter format",
        "CTA could be stronger — add a specific next step",
      ],
    });
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <motion.header initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif font-bold text-foreground">Brand DNA</h1>
          <p className="text-muted-foreground mt-1">Your brand identity, voice, and strategy in one place.</p>
        </div>
        <div className="flex items-center gap-3">
          <CircularScore score={84} />
          <div className="flex flex-col gap-2">
            <Button variant="outline" size="sm" className="gap-2"><Edit2 className="w-4 h-4" />Edit Kit</Button>
            <Button variant="outline" size="sm" className="gap-2"><RefreshCw className="w-4 h-4" />Regenerate</Button>
          </div>
        </div>
      </motion.header>

      <Tabs defaultValue="voice">
        <TabsList className="bg-card border border-border/50">
          <TabsTrigger value="voice">Voice & Tone</TabsTrigger>
          <TabsTrigger value="visual">Visual Identity</TabsTrigger>
          <TabsTrigger value="pillars">Content Pillars</TabsTrigger>
          <TabsTrigger value="keywords">Keywords</TabsTrigger>
          <TabsTrigger value="cta">CTA Framework</TabsTrigger>
          <TabsTrigger value="compliance">Compliance</TabsTrigger>
        </TabsList>

        <TabsContent value="voice" className="space-y-6 mt-6">
          <Card className="bg-card border-border/50">
            <CardHeader><CardTitle className="text-base">Brand Personality</CardTitle></CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {personalityTraits.map(t => (
                  <button
                    key={t}
                    onClick={() => setActiveTrait(a => a.includes(t) ? a.filter(x => x !== t) : [...a, t])}
                    className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-all ${activeTrait.includes(t) ? "bg-primary/20 border-primary text-primary" : "bg-secondary border-border text-muted-foreground hover:text-foreground"}`}
                  >{t}</button>
                ))}
              </div>
            </CardContent>
          </Card>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {platformTones.map((p, i) => (
              <motion.div key={p.platform} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
                <Card className="bg-card border-border/50">
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-2">
                      <p.Icon className="w-4 h-4 text-muted-foreground" />
                      <CardTitle className="text-sm font-semibold">{p.platform}</CardTitle>
                      <Badge variant="secondary" className="ml-auto text-xs">{p.tone}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Textarea defaultValue={p.desc} className="bg-background resize-none text-sm min-h-[80px]" />
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="visual" className="space-y-6 mt-6">
          <Card className="bg-card border-border/50">
            <CardHeader><CardTitle className="text-base">Color Palette</CardTitle></CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-3">
                {palette.map(c => (
                  <div key={c.hex} className="flex flex-col items-center gap-2">
                    <div className={`w-16 h-16 rounded-xl ${c.bg} border border-border/30 shadow-sm`} />
                    <p className="text-xs font-medium text-foreground">{c.name}</p>
                    <button
                      onClick={() => copyHex(c.hex)}
                      className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {copied === c.hex ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                      {c.hex}
                    </button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          <Card className="bg-card border-border/50">
            <CardHeader><CardTitle className="text-base">Typography</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 rounded-lg bg-background border border-border/30">
                <p className="text-xs text-muted-foreground mb-2">Headings — Playfair Display</p>
                <p className="font-serif text-2xl font-bold text-foreground">The quick brown fox jumps over the lazy dog.</p>
              </div>
              <div className="p-4 rounded-lg bg-background border border-border/30">
                <p className="text-xs text-muted-foreground mb-2">Body — Inter</p>
                <p className="font-sans text-base text-foreground">The quick brown fox jumps over the lazy dog. A simple, clear sans-serif for all interface text and long-form content.</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="pillars" className="space-y-4 mt-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {pillars.map((p, i) => (
              <motion.div key={p.name} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
                <Card className="bg-card border-border/50 h-full">
                  <CardHeader className="pb-2">
                    <div className="flex items-start justify-between">
                      <span className="text-2xl">{p.icon}</span>
                      <Button variant="ghost" size="icon" className="w-7 h-7"><Edit2 className="w-3.5 h-3.5" /></Button>
                    </div>
                    <CardTitle className="text-sm font-semibold mt-1">{p.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-xs text-muted-foreground leading-relaxed">{p.desc}</p>
                    <ul className="space-y-1">
                      {p.topics.map(t => <li key={t} className="text-xs text-foreground flex items-center gap-1.5"><span className="w-1 h-1 rounded-full bg-primary shrink-0" />{t}</li>)}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
            <motion.button
              initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: pillars.length * 0.07 }}
              className="flex flex-col items-center justify-center gap-2 p-6 rounded-xl border-2 border-dashed border-border/50 hover:border-primary/40 text-muted-foreground hover:text-foreground transition-all"
            >
              <Plus className="w-6 h-6" />
              <span className="text-sm font-medium">Add Pillar</span>
            </motion.button>
          </div>
        </TabsContent>

        <TabsContent value="keywords" className="space-y-6 mt-6">
          <Card className="bg-card border-border/50">
            <CardHeader><CardTitle className="text-base">Target Keywords</CardTitle></CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {["design system","component library","UI tokens","Figma integration","design ops","atomic design","style guide","design tokens","product design","developer handoff"].map(k => (
                  <span key={k} className="px-3 py-1.5 rounded-full bg-primary/15 border border-primary/30 text-primary text-xs font-medium">{k}</span>
                ))}
              </div>
            </CardContent>
          </Card>
          <Card className="bg-card border-border/50">
            <CardHeader><CardTitle className="text-base">Hashtag Stacks</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              {[
                { label: "Primary", tags: ["#DesignSystems","#ProductDesign","#DesignOps"] },
                { label: "Secondary", tags: ["#UIDesign","#Figma","#FrontendDev","#ComponentLibrary"] },
                { label: "Niche", tags: ["#DesignTokens","#AtomicDesign","#StyleGuide","#DesignHandoff","#DesignToCode"] },
              ].map(stack => (
                <div key={stack.label}>
                  <p className="text-xs text-muted-foreground font-medium mb-2">{stack.label}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {stack.tags.map(t => <span key={t} className="px-2 py-1 rounded bg-secondary text-xs text-foreground font-mono">{t}</span>)}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="cta" className="mt-6">
          <Card className="bg-card border-border/50">
            <CardHeader><CardTitle className="text-base">CTA Framework</CardTitle></CardHeader>
            <CardContent>
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border/50">
                    <th className="text-left pb-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Funnel Stage</th>
                    <th className="text-left pb-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">CTA Text</th>
                    <th className="text-left pb-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Platforms</th>
                  </tr>
                </thead>
                <tbody>
                  {ctaRows.map((row, i) => (
                    <tr key={i} className="border-b border-border/30 last:border-0">
                      <td className="py-3 pr-4"><Badge variant="outline" className="text-xs">{row.stage}</Badge></td>
                      <td className="py-3 pr-4 text-foreground">{row.cta}</td>
                      <td className="py-3"><div className="flex gap-1">{row.platforms.map(p => <Badge key={p} variant="secondary" className="text-xs">{p}</Badge>)}</div></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="compliance" className="space-y-4 mt-6">
          <Card className="bg-card border-border/50">
            <CardHeader><CardTitle className="text-base">Brand Compliance Checker</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                className="bg-background min-h-[120px] resize-none"
                placeholder="Paste any marketing text here to check it against your brand guidelines..."
                value={checkText}
                onChange={e => setCheckText(e.target.value)}
              />
              <Button onClick={runCheck} disabled={checking || !checkText.trim()} className="bg-primary text-primary-foreground gap-2">
                {checking ? <><RefreshCw className="w-4 h-4 animate-spin" />Analyzing...</> : "Check Compliance"}
              </Button>
              {checkResult && (
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
                  <div className="flex items-center gap-4">
                    <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-primary rounded-full"
                        initial={{ width: 0 }} animate={{ width: `${checkResult.score}%` }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                      />
                    </div>
                    <span className="text-xl font-serif font-bold text-foreground">{checkResult.score}<span className="text-sm text-muted-foreground">/100</span></span>
                  </div>
                  <ul className="space-y-2">
                    {checkResult.feedback.map((f, i) => (
                      <motion.li key={i} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }} className="flex items-start gap-2 text-sm text-foreground">
                        <span className={`mt-0.5 ${i < 2 ? "text-emerald-500" : "text-amber-500"}`}>{i < 2 ? "✓" : "→"}</span>
                        {f}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

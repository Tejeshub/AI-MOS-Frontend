import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Check, Loader2, ArrowRight, ArrowLeft, Sparkles, Target, TrendingUp, Users, Globe, MessageSquare, Lightbulb, Building2 } from "lucide-react";
import { Linkedin } from "lucide-react";
import { SiInstagram, SiX, SiFacebook, SiYoutube, SiTiktok, SiGoogle } from "react-icons/si";
import { toast } from "sonner";

const TOTAL_STEPS = 10;

const goals = [
  { id: "brand", label: "Brand Awareness", desc: "Grow recognition and visibility", icon: Globe },
  { id: "leads", label: "Lead Generation", desc: "Attract and capture prospects", icon: Target },
  { id: "sales", label: "Sales Conversion", desc: "Turn leads into customers", icon: TrendingUp },
  { id: "community", label: "Community Building", desc: "Engage and grow your audience", icon: Users },
  { id: "thought", label: "Thought Leadership", desc: "Establish industry authority", icon: Lightbulb },
  { id: "local", label: "Local Visibility", desc: "Reach your local market", icon: Building2 },
];

const platforms = [
  { id: "linkedin", label: "LinkedIn", Icon: Linkedin, desc: "B2B posts, articles & thought leadership" },
  { id: "instagram", label: "Instagram", Icon: SiInstagram, desc: "Visual content, Reels & Stories" },
  { id: "x", label: "X / Twitter", Icon: SiX, desc: "Threads, engagement & real-time" },
  { id: "facebook", label: "Facebook", Icon: SiFacebook, desc: "Ads, groups & community posts" },
  { id: "youtube", label: "YouTube", Icon: SiYoutube, desc: "Long-form video & Shorts" },
  { id: "email", label: "Email", Icon: MessageSquare, desc: "Newsletters & drip campaigns" },
  { id: "tiktok", label: "TikTok", Icon: SiTiktok, desc: "Short-form video & trends" },
  { id: "google", label: "Google", Icon: SiGoogle, desc: "SEO content & Google Ads copy" },
];

const setupSteps = [
  "Analyzing your industry",
  "Researching 47 competitors",
  "Building your Brand DNA",
  "Generating marketing strategy",
  "Setting up content calendar",
  "Creating your first campaign",
];

const setupTimings = [1000, 2000, 3500, 5000, 6500, 7500];

export default function Onboarding() {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState(1);
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [scanning, setScanning] = useState(false);
  const [scanned, setScanned] = useState(false);
  const [aiAssisting, setAiAssisting] = useState(false);
  const [setupProgress, setSetupProgress] = useState<number[]>([]);
  const [setupDone, setSetupDone] = useState(false);
  const [frequency, setFrequency] = useState("3x");
  const [budget, setBudget] = useState(500);
  const [audience, setAudience] = useState({ ages: "25-45", titles: [] as string[], pains: [] as string[], interests: [] as string[] });
  const [tagInput, setTagInput] = useState<Record<string, string>>({ titles: "", pains: "", interests: "" });

  const next = () => setStep(s => Math.min(s + 1, TOTAL_STEPS));
  const back = () => setStep(s => Math.max(s - 1, 1));

  const handleScan = async () => {
    setScanning(true);
    await new Promise(r => setTimeout(r, 2200));
    setScanning(false);
    setScanned(true);
  };

  const handleAiAssist = async () => {
    setAiAssisting(true);
    await new Promise(r => setTimeout(r, 1500));
    setAiAssisting(false);
  };

  const addTag = (field: string, val: string) => {
    if (!val.trim()) return;
    setAudience(a => ({ ...a, [field]: [...(a[field as keyof typeof a] as string[]), val.trim()] }));
    setTagInput(t => ({ ...t, [field]: "" }));
  };

  const removeTag = (field: string, idx: number) => {
    setAudience(a => ({ ...a, [field]: (a[field as keyof typeof a] as string[]).filter((_, i) => i !== idx) }));
  };

  useEffect(() => {
    if (step !== 9) return;
    let cancelled = false;
    setupTimings.forEach((t, i) => {
      setTimeout(() => {
        if (!cancelled) setSetupProgress(p => [...p, i]);
      }, t);
    });
    setTimeout(() => {
      if (!cancelled) setSetupDone(true);
      setTimeout(() => { if (!cancelled) setStep(10); }, 1200);
    }, 8800);
    return () => { cancelled = true; };
  }, [step]);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {step < 9 && (
        <div className="h-1 bg-secondary w-full">
          <motion.div
            className="h-full bg-primary"
            animate={{ width: `${((step - 1) / (TOTAL_STEPS - 1)) * 100}%` }}
            transition={{ duration: 0.4 }}
          />
        </div>
      )}
      {step < 9 && (
        <div className="flex items-center justify-between px-8 py-4 border-b border-border/30">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <div className="w-7 h-7 rounded-md bg-primary flex items-center justify-center text-primary-foreground font-serif font-bold text-base">A</div>
            <span className="text-foreground">AIMOS</span>
          </div>
          <span className="text-sm text-muted-foreground">Step {step} of {TOTAL_STEPS - 1}</span>
        </div>
      )}

      <div className="flex-1 flex items-center justify-center p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.3 }}
            className="w-full max-w-2xl"
          >

            {step === 1 && (
              <div className="text-center space-y-8">
                <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.1 }}>
                  <div className="w-20 h-20 rounded-2xl bg-primary mx-auto flex items-center justify-center text-primary-foreground font-serif font-bold text-4xl mb-8 shadow-lg shadow-primary/20">A</div>
                </motion.div>
                <motion.h1 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-5xl font-serif font-bold text-foreground leading-tight">
                  Let's build your<br /><span className="text-primary italic">AI marketing team.</span>
                </motion.h1>
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }} className="text-lg text-muted-foreground max-w-md mx-auto">
                  In the next few minutes, AIMOS will learn about your business and set up everything you need to grow.
                </motion.p>
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
                  <Button onClick={next} size="lg" className="h-14 px-10 text-lg bg-primary text-primary-foreground font-semibold">
                    Get started <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </motion.div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-3xl font-serif font-bold text-foreground mb-1">Tell us about your business</h2>
                  <p className="text-muted-foreground">This helps AIMOS tailor everything to your specific context.</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Business name</label>
                    <Input defaultValue={scanned ? "Meridian Studio" : ""} placeholder="Acme Corp" className="bg-card" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Industry</label>
                    <select className="w-full h-10 px-3 rounded-lg bg-card border border-border text-sm text-foreground">
                      {["SaaS", "E-commerce", "Agency", "Consulting", "Healthcare", "Education", "Real Estate", "Other"].map(o => <option key={o}>{o}</option>)}
                    </select>
                  </div>
                  <div className="space-y-2 sm:col-span-2">
                    <label className="text-sm font-medium">Website URL</label>
                    <div className="flex gap-2">
                      <Input defaultValue={scanned ? "https://meridian.studio" : ""} placeholder="https://yoursite.com" className="bg-card flex-1" />
                      <Button variant="outline" onClick={handleScan} disabled={scanning} className="shrink-0">
                        {scanning ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" />Scanning...</> : scanned ? <><Check className="w-4 h-4 mr-2 text-emerald-500" />Scanned</> : "Scan site"}
                      </Button>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Location</label>
                    <Input defaultValue={scanned ? "San Francisco, CA" : ""} placeholder="City, Country" className="bg-card" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Business stage</label>
                    <div className="flex gap-2">
                      {["Early", "Growth", "Scale"].map(s => (
                        <button key={s} className="flex-1 h-10 rounded-lg border border-border bg-card text-sm font-medium hover:border-primary hover:text-primary transition-colors">
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex gap-3 pt-2">
                  <Button variant="outline" onClick={back} className="gap-2"><ArrowLeft className="w-4 h-4" />Back</Button>
                  <Button onClick={next} className="flex-1 bg-primary text-primary-foreground">Continue <ArrowRight className="w-4 h-4 ml-2" /></Button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-3xl font-serif font-bold text-foreground mb-1">What do you offer?</h2>
                  <p className="text-muted-foreground">Describe your product or service in your own words.</p>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium">Product / Service description</label>
                    <Button variant="ghost" size="sm" onClick={handleAiAssist} disabled={aiAssisting} className="text-primary h-7 text-xs gap-1">
                      {aiAssisting ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                      AI Assist
                    </Button>
                  </div>
                  <Textarea
                    className="bg-card min-h-[140px] resize-none"
                    defaultValue={aiAssisting ? "" : "Meridian is a collaborative design system platform that helps product teams build, document, and maintain consistent UI components at scale. We serve mid-market SaaS companies with 10-200 engineers."}
                    placeholder="Describe what you sell and who it's for..."
                  />
                </div>
                <div className="flex gap-3 pt-2">
                  <Button variant="outline" onClick={back} className="gap-2"><ArrowLeft className="w-4 h-4" />Back</Button>
                  <Button onClick={next} className="flex-1 bg-primary text-primary-foreground">Continue <ArrowRight className="w-4 h-4 ml-2" /></Button>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-3xl font-serif font-bold text-foreground mb-1">Who are your customers?</h2>
                  <p className="text-muted-foreground">Build a picture of your ideal audience.</p>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    {[
                      { key: "titles", label: "Job titles", placeholder: "e.g. Product Manager" },
                      { key: "pains", label: "Pain points", placeholder: "e.g. Too many design inconsistencies" },
                      { key: "interests", label: "Interests", placeholder: "e.g. Design systems, Figma" },
                    ].map(({ key, label, placeholder }) => (
                      <div key={key} className="space-y-2">
                        <label className="text-sm font-medium">{label}</label>
                        <div className="flex flex-wrap gap-1.5 min-h-[36px] p-2 rounded-lg bg-card border border-border">
                          {(audience[key as keyof typeof audience] as string[]).map((t, i) => (
                            <span key={i} className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary/20 text-primary text-xs font-medium">
                              {t}
                              <button onClick={() => removeTag(key, i)} className="opacity-60 hover:opacity-100 ml-0.5">×</button>
                            </span>
                          ))}
                          <input
                            value={tagInput[key] || ""}
                            onChange={e => setTagInput(t => ({ ...t, [key]: e.target.value }))}
                            onKeyDown={e => { if (e.key === "Enter") { e.preventDefault(); addTag(key, tagInput[key] || ""); } }}
                            placeholder={placeholder}
                            className="flex-1 min-w-[120px] bg-transparent text-sm outline-none placeholder:text-muted-foreground/50"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                  <motion.div
                    animate={{ opacity: 1 }}
                    className="p-4 rounded-xl border border-primary/20 bg-primary/5 h-fit"
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-3">Live Persona Preview</p>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">P1</div>
                      <div>
                        <p className="font-semibold text-sm">Persona #1</p>
                        <p className="text-xs text-muted-foreground">Age range: {audience.ages}</p>
                      </div>
                    </div>
                    {audience.titles.length > 0 && (
                      <div className="mb-2">
                        <p className="text-xs text-muted-foreground mb-1">Roles</p>
                        <div className="flex flex-wrap gap-1">{audience.titles.slice(0, 3).map((t, i) => <span key={i} className="text-xs px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground">{t}</span>)}</div>
                      </div>
                    )}
                    {audience.pains.length > 0 && (
                      <div className="mb-2">
                        <p className="text-xs text-muted-foreground mb-1">Pain points</p>
                        <ul className="text-xs text-foreground space-y-0.5">{audience.pains.slice(0, 2).map((p, i) => <li key={i} className="flex items-start gap-1"><span className="text-destructive">•</span>{p}</li>)}</ul>
                      </div>
                    )}
                    {audience.interests.length > 0 && (
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Interests</p>
                        <div className="flex flex-wrap gap-1">{audience.interests.slice(0, 3).map((t, i) => <span key={i} className="text-xs px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground">{t}</span>)}</div>
                      </div>
                    )}
                    {audience.titles.length === 0 && audience.pains.length === 0 && (
                      <p className="text-xs text-muted-foreground/50 italic">Fill in the fields to see your persona take shape...</p>
                    )}
                  </motion.div>
                </div>
                <div className="flex gap-3">
                  <Button variant="outline" onClick={back} className="gap-2"><ArrowLeft className="w-4 h-4" />Back</Button>
                  <Button onClick={next} className="flex-1 bg-primary text-primary-foreground">Continue <ArrowRight className="w-4 h-4 ml-2" /></Button>
                </div>
              </div>
            )}

            {step === 5 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-3xl font-serif font-bold text-foreground mb-1">What are your goals?</h2>
                  <p className="text-muted-foreground">Select all that apply. AIMOS will prioritize content around these.</p>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {goals.map(g => {
                    const active = selectedGoals.includes(g.id);
                    return (
                      <motion.button
                        key={g.id}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setSelectedGoals(s => active ? s.filter(x => x !== g.id) : [...s, g.id])}
                        className={`relative p-4 rounded-xl border text-left transition-all ${active ? "border-primary bg-primary/10" : "border-border bg-card hover:border-border/80"}`}
                      >
                        {active && <Check className="absolute top-3 right-3 w-4 h-4 text-primary" />}
                        <g.icon className={`w-5 h-5 mb-2 ${active ? "text-primary" : "text-muted-foreground"}`} />
                        <p className="font-semibold text-sm">{g.label}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{g.desc}</p>
                      </motion.button>
                    );
                  })}
                </div>
                <div className="flex gap-3">
                  <Button variant="outline" onClick={back} className="gap-2"><ArrowLeft className="w-4 h-4" />Back</Button>
                  <Button onClick={next} disabled={selectedGoals.length === 0} className="flex-1 bg-primary text-primary-foreground">Continue <ArrowRight className="w-4 h-4 ml-2" /></Button>
                </div>
              </div>
            )}

            {step === 6 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-3xl font-serif font-bold text-foreground mb-1">Choose your platforms</h2>
                  <p className="text-muted-foreground">AIMOS will generate and schedule content for each selected platform.</p>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {platforms.map(p => {
                    const active = selectedPlatforms.includes(p.id);
                    return (
                      <motion.button
                        key={p.id}
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => setSelectedPlatforms(s => active ? s.filter(x => x !== p.id) : [...s, p.id])}
                        className={`relative p-4 rounded-xl border text-left transition-all ${active ? "border-primary bg-primary/10" : "border-border bg-card hover:border-border/80"}`}
                      >
                        {active && <Check className="absolute top-2 right-2 w-3.5 h-3.5 text-primary" />}
                        <p.Icon className={`w-6 h-6 mb-2 ${active ? "text-primary" : "text-muted-foreground"}`} />
                        <p className="font-semibold text-sm">{p.label}</p>
                        <p className="text-xs text-muted-foreground mt-0.5 leading-tight">{p.desc}</p>
                      </motion.button>
                    );
                  })}
                </div>
                <div className="flex gap-3">
                  <Button variant="outline" onClick={back} className="gap-2"><ArrowLeft className="w-4 h-4" />Back</Button>
                  <Button onClick={next} disabled={selectedPlatforms.length === 0} className="flex-1 bg-primary text-primary-foreground">Continue <ArrowRight className="w-4 h-4 ml-2" /></Button>
                </div>
              </div>
            )}

            {step === 7 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-3xl font-serif font-bold text-foreground mb-1">Your brand identity</h2>
                  <p className="text-muted-foreground">Help AIMOS match your visual and verbal style.</p>
                </div>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Brand colors</label>
                    <div className="flex gap-2">
                      {["#F59E0B","#1E293B","#F8FAFC","#64748B","#0EA5E9"].map(c => (
                        <button key={c} className="w-9 h-9 rounded-lg border-2 border-transparent hover:border-primary transition-all shadow-sm" style={{ backgroundColor: c }} />
                      ))}
                      <button className="w-9 h-9 rounded-lg border border-dashed border-border flex items-center justify-center text-muted-foreground text-xs hover:border-primary transition-colors">+</button>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Brand voice</label>
                    <Textarea className="bg-card resize-none min-h-[100px]" defaultValue="Professional yet approachable. We use clear, confident language that respects the reader's intelligence. Never overly formal or corporate — we speak like a trusted expert, not a vendor." />
                  </div>
                  <button
                    onClick={handleAiAssist}
                    disabled={aiAssisting}
                    className="w-full h-10 rounded-lg border border-dashed border-primary/40 text-primary text-sm font-medium hover:bg-primary/5 transition-colors flex items-center justify-center gap-2"
                  >
                    {aiAssisting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                    Generate branding for me
                  </button>
                </div>
                <div className="flex gap-3">
                  <Button variant="outline" onClick={back} className="gap-2"><ArrowLeft className="w-4 h-4" />Back</Button>
                  <Button onClick={next} className="flex-1 bg-primary text-primary-foreground">Continue <ArrowRight className="w-4 h-4 ml-2" /></Button>
                </div>
              </div>
            )}

            {step === 8 && (
              <div className="space-y-8">
                <div>
                  <h2 className="text-3xl font-serif font-bold text-foreground mb-1">Budget & posting frequency</h2>
                  <p className="text-muted-foreground">Set your expectations and AIMOS will optimize accordingly.</p>
                </div>
                <div className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex justify-between items-baseline">
                      <label className="text-sm font-medium">Monthly content budget</label>
                      <span className="text-2xl font-serif font-bold text-primary">${budget.toLocaleString()}<span className="text-base text-muted-foreground font-sans font-normal">/mo</span></span>
                    </div>
                    <input
                      type="range" min={0} max={5000} step={100} value={budget}
                      onChange={e => setBudget(Number(e.target.value))}
                      className="w-full accent-amber-500"
                    />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>$0</span><span>$5,000</span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <label className="text-sm font-medium">Posting frequency</label>
                    <div className="grid grid-cols-4 gap-2">
                      {[["daily","Daily"],["3x","3x / week"],["weekly","Weekly"],["custom","Custom"]].map(([val, label]) => (
                        <button
                          key={val}
                          onClick={() => setFrequency(val)}
                          className={`h-11 rounded-lg border text-sm font-medium transition-all ${frequency === val ? "border-primary bg-primary/10 text-primary" : "border-border bg-card text-muted-foreground hover:text-foreground"}`}
                        >{label}</button>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Button variant="outline" onClick={back} className="gap-2"><ArrowLeft className="w-4 h-4" />Back</Button>
                  <Button onClick={next} className="flex-1 bg-primary text-primary-foreground">Build my workspace <ArrowRight className="w-4 h-4 ml-2" /></Button>
                </div>
              </div>
            )}

            {step === 9 && (
              <div className="text-center space-y-10">
                <div>
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200 }} className="w-16 h-16 rounded-2xl bg-primary mx-auto flex items-center justify-center text-primary-foreground font-serif font-bold text-3xl mb-6 shadow-lg shadow-primary/30">A</motion.div>
                  <h2 className="text-3xl font-serif font-bold text-foreground mb-2">Building your workspace...</h2>
                  <p className="text-muted-foreground">AIMOS is analyzing everything and setting up your tailored marketing system.</p>
                </div>
                <div className="max-w-sm mx-auto space-y-3 text-left">
                  {setupSteps.map((s, i) => {
                    const done = setupProgress.includes(i);
                    const active = !done && (i === 0 || setupProgress.includes(i - 1));
                    return (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.15 }}
                        className="flex items-center gap-3"
                      >
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${done ? "bg-emerald-500" : active ? "bg-primary/20" : "bg-secondary"}`}>
                          {done ? (
                            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring" }}>
                              <Check className="w-3.5 h-3.5 text-white" />
                            </motion.div>
                          ) : active ? (
                            <Loader2 className="w-3.5 h-3.5 text-primary animate-spin" />
                          ) : (
                            <div className="w-2 h-2 rounded-full bg-muted-foreground/30" />
                          )}
                        </div>
                        <span className={`text-sm font-medium ${done ? "text-foreground" : active ? "text-foreground" : "text-muted-foreground/50"}`}>{s}</span>
                        {done && <span className="ml-auto text-xs text-emerald-500 font-medium">Done</span>}
                      </motion.div>
                    );
                  })}
                </div>
                {setupDone && (
                  <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
                    <p className="text-xl font-serif font-bold text-foreground">Your workspace is ready</p>
                  </motion.div>
                )}
              </div>
            )}

            {step === 10 && (
              <div className="space-y-8">
                <div className="text-center">
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200 }} className="w-16 h-16 rounded-2xl bg-emerald-500 mx-auto flex items-center justify-center mb-6 shadow-lg shadow-emerald-500/30">
                    <Check className="w-8 h-8 text-white" />
                  </motion.div>
                  <h2 className="text-3xl font-serif font-bold text-foreground mb-2">Your AI team is ready</h2>
                  <p className="text-muted-foreground">Here's what AIMOS built for you.</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {[
                    { label: "Brand Kit", desc: "Color palette, typography, voice guidelines", badge: "Ready" },
                    { label: "6 Content Pillars", desc: "Strategy framework across all platforms", badge: "Generated" },
                    { label: "First Campaign", desc: "\"Q3 Growth Sprint\" — 12 posts drafted", badge: "3 campaigns" },
                  ].map((item, i) => (
                    <motion.div key={i} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="p-4 rounded-xl border border-border/50 bg-card">
                      <div className="flex items-start justify-between mb-2">
                        <p className="font-semibold text-sm">{item.label}</p>
                        <span className="text-xs font-medium text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full">{item.badge}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">{item.desc}</p>
                    </motion.div>
                  ))}
                </div>
                <Button onClick={() => setLocation("/dashboard")} size="lg" className="w-full h-14 text-lg bg-primary text-primary-foreground font-semibold">
                  Enter your workspace <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </div>
            )}

          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

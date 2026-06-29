import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Check, Loader2, Play, Pause, Volume2, Maximize2, Download, Calendar, Linkedin } from "lucide-react";
import { SiInstagram, SiYoutube } from "react-icons/si";
import { toast } from "sonner";

const STEPS = ["Brief", "Script", "Voice", "Compile", "Output"];

const voices = [
  { id: "morgan", name: "Morgan", style: "Professional", desc: "Clear, authoritative tone" },
  { id: "alex", name: "Alex", style: "Conversational", desc: "Friendly, approachable voice" },
  { id: "sam", name: "Sam", style: "Energetic", desc: "High-energy, motivating delivery" },
  { id: "jordan", name: "Jordan", style: "Authoritative", desc: "Deep, credible narration" },
];

const scenes = [
  { num: 1, narration: "Most companies lose 30% of their dev time to UI inconsistencies. The solution? A unified design system.", visual: "Screen recording: fragmented UI elements being unified into a clean component library", timing: "0:00–0:12" },
  { num: 2, narration: "Meridian gives your entire team one source of truth — from design tokens to deployed components. In real time.", visual: "Split screen: Figma design on left, live code on right, updating simultaneously", timing: "0:13–0:26" },
  { num: 3, narration: "Teams using Meridian ship 2x faster with zero visual debt. Start your free trial today.", visual: "Product UI walkthrough with team avatars, ending on CTA screen with bold typography", timing: "0:27–0:36" },
];

const compileSteps = [
  "Generating voiceover",
  "Rendering scene 1",
  "Rendering scene 2",
  "Rendering scene 3",
  "Stitching video",
  "Adding subtitles",
  "Export complete",
];
const compileTimes = [800, 1600, 2400, 3200, 4000, 4800, 5600];

export default function Videos() {
  const [step, setStep] = useState(1);
  const [topic, setTopic] = useState("");
  const [platform, setPlatform] = useState("reels");
  const [duration, setDuration] = useState("30s");
  const [hookStyle, setHookStyle] = useState("stat");
  const [generatingScript, setGeneratingScript] = useState(false);
  const [voice, setVoice] = useState("morgan");
  const [playingVoice, setPlayingVoice] = useState<string | null>(null);
  const [compileProgress, setCompileProgress] = useState<number[]>([]);
  const [compileDone, setCompileDone] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [scrubber, setScrubber] = useState(0);

  const generateScript = async () => {
    if (!topic.trim()) { toast.error("Enter a topic first"); return; }
    setGeneratingScript(true);
    await new Promise(r => setTimeout(r, 2000));
    setGeneratingScript(false);
    setStep(2);
  };

  const startCompile = () => {
    setStep(4);
    setCompileProgress([]);
    setCompileDone(false);
    compileTimes.forEach((t, i) => {
      setTimeout(() => setCompileProgress(p => [...p, i]), t);
    });
    setTimeout(() => {
      setCompileDone(true);
      setTimeout(() => setStep(5), 800);
    }, compileTimes[compileTimes.length - 1] + 600);
  };

  useEffect(() => {
    if (!playing) return;
    const iv = setInterval(() => setScrubber(v => { if (v >= 100) { setPlaying(false); return 0; } return v + 0.5; }), 100);
    return () => clearInterval(iv);
  }, [playing]);

  const fmtTime = (pct: number) => {
    const secs = Math.floor((pct / 100) * 36);
    return `0:${String(secs).padStart(2, "0")}`;
  };

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-6">
      <motion.header initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-serif font-bold text-foreground">Video Generator</h1>
        <p className="text-muted-foreground mt-1">Turn your ideas into platform-ready short-form video content.</p>
      </motion.header>

      <div className="flex items-center gap-0">
        {STEPS.map((s, i) => (
          <div key={s} className="flex items-center flex-1 last:flex-none">
            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-all ${step === i + 1 ? "bg-primary text-primary-foreground" : step > i + 1 ? "text-emerald-500" : "text-muted-foreground"}`}>
              <div className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${step === i + 1 ? "bg-primary-foreground/20 text-primary-foreground" : step > i + 1 ? "bg-emerald-500 text-white" : "bg-secondary text-muted-foreground"}`}>
                {step > i + 1 ? <Check className="w-3 h-3" /> : i + 1}
              </div>
              {s}
            </div>
            {i < STEPS.length - 1 && <div className={`flex-1 h-px mx-1 ${step > i + 1 ? "bg-emerald-500" : "bg-border/50"}`} />}
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.2 }} className="space-y-4">

          {step === 1 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="space-y-2"><label className="text-sm font-medium">Topic / Message</label><Input value={topic} onChange={e => setTopic(e.target.value)} placeholder="e.g. Why design systems save 30% dev time" className="bg-card" /></div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Platform</label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: "reels", label: "Reels", Icon: SiInstagram },
                      { id: "shorts", label: "Shorts", Icon: SiYoutube },
                      { id: "linkedin", label: "LinkedIn", Icon: Linkedin },
                    ].map(p => (
                      <button key={p.id} onClick={() => setPlatform(p.id)} className={`flex flex-col items-center gap-1 py-3 rounded-lg border text-xs font-medium transition-all ${platform === p.id ? "border-primary bg-primary/10 text-primary" : "border-border bg-card text-muted-foreground hover:text-foreground"}`}>
                        <p.Icon className="w-4 h-4" />{p.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Duration</label>
                  <div className="grid grid-cols-3 gap-2">
                    {["15s","30s","60s"].map(d => (
                      <button key={d} onClick={() => setDuration(d)} className={`h-9 rounded-lg border text-sm font-medium transition-all ${duration === d ? "border-primary bg-primary/10 text-primary" : "border-border bg-card text-muted-foreground"}`}>{d}</button>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Hook style</label>
                  <div className="grid grid-cols-3 gap-2">
                    {[["question","Question"],["stat","Stat"],["story","Story"]].map(([id, label]) => (
                      <button key={id} onClick={() => setHookStyle(id)} className={`h-9 rounded-lg border text-xs font-medium transition-all ${hookStyle === id ? "border-primary bg-primary/10 text-primary" : "border-border bg-card text-muted-foreground"}`}>{label}</button>
                    ))}
                  </div>
                </div>
                <div className="space-y-2"><label className="text-sm font-medium">CTA text</label><Input defaultValue="Start your free trial at meridian.studio" className="bg-card" /></div>
              </div>
              <div className="flex flex-col items-center justify-center bg-card rounded-xl border border-border/50 p-8 text-center">
                <div className="w-16 h-28 rounded-xl bg-secondary border-2 border-border/50 flex items-center justify-center mb-4">
                  <Play className="w-6 h-6 text-muted-foreground/50" />
                </div>
                <p className="text-sm text-muted-foreground">Your {duration} {platform} video preview will appear here after generation.</p>
              </div>
              <div className="sm:col-span-2">
                <Button onClick={generateScript} disabled={generatingScript} className="bg-primary text-primary-foreground gap-2">
                  {generatingScript ? <><Loader2 className="w-4 h-4 animate-spin" />Generating script...</> : "Generate Script"}
                </Button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h3 className="font-semibold text-foreground">Scene Breakdown</h3>
                  {scenes.map((s, i) => (
                    <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="p-4 rounded-xl bg-card border border-border/50">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-6 h-6 rounded-full bg-primary/20 text-primary text-xs font-bold flex items-center justify-center">{s.num}</div>
                        <Badge variant="secondary" className="text-xs">{s.timing}</Badge>
                      </div>
                      <p className="text-sm text-foreground mb-2 leading-relaxed">{s.narration}</p>
                      <p className="text-xs text-muted-foreground italic">{s.visual}</p>
                    </motion.div>
                  ))}
                </div>
                <div className="space-y-3">
                  <h3 className="font-semibold text-foreground">Storyboard</h3>
                  {scenes.map((s, i) => (
                    <motion.div key={i} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.12 }} className="flex items-start gap-3">
                      <div className="w-20 h-12 rounded-lg bg-secondary border border-border/30 flex items-center justify-center shrink-0">
                        <span className="text-xs font-bold text-muted-foreground/50">Scene {s.num}</span>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed pt-1">{s.visual}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setStep(1)}>Back</Button>
                <Button onClick={() => setStep(3)} className="bg-primary text-primary-foreground">Proceed to Voice</Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-foreground mb-3">Select Voice</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {voices.map(v => (
                    <motion.div key={v.id} whileHover={{ scale: 1.01 }} className={`p-4 rounded-xl border cursor-pointer transition-all ${voice === v.id ? "border-primary bg-primary/10" : "border-border bg-card"}`} onClick={() => setVoice(v.id)}>
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="font-semibold text-sm text-foreground">{v.name}</p>
                          <p className="text-xs text-muted-foreground">{v.desc}</p>
                        </div>
                        <Badge variant="secondary" className="text-xs">{v.style}</Badge>
                      </div>
                      <button
                        onClick={e => { e.stopPropagation(); setPlayingVoice(playingVoice === v.id ? null : v.id); setTimeout(() => setPlayingVoice(null), 3000); }}
                        className="flex items-center gap-1.5 text-xs text-primary hover:text-primary/80 transition-colors"
                      >
                        {playingVoice === v.id ? (
                          <><div className="flex gap-0.5 items-end h-4">{[3,5,2,4,3].map((h, i) => <motion.div key={i} className="w-0.5 bg-primary rounded-full" animate={{ height: [h*2, h*4, h*2] }} transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1 }} />)}</div>Playing...</>
                        ) : (
                          <><Play className="w-3 h-3" />Play preview</>
                        )}
                      </button>
                    </motion.div>
                  ))}
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setStep(2)}>Back</Button>
                <Button onClick={startCompile} className="bg-primary text-primary-foreground">Compile Video</Button>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="text-center py-12 space-y-8">
              <div>
                <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 mx-auto flex items-center justify-center mb-4">
                  <Loader2 className={`w-8 h-8 text-primary ${!compileDone ? "animate-spin" : ""}`} />
                </div>
                <h2 className="text-2xl font-serif font-bold text-foreground mb-1">Compiling your video...</h2>
                <p className="text-muted-foreground text-sm">This usually takes about 30 seconds.</p>
              </div>
              <div className="max-w-xs mx-auto space-y-2.5 text-left">
                {compileSteps.map((s, i) => {
                  const done = compileProgress.includes(i);
                  const active = !done && (i === 0 || compileProgress.includes(i - 1));
                  return (
                    <div key={i} className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${done ? "bg-emerald-500" : active ? "bg-primary/20" : "bg-secondary"}`}>
                        {done ? <Check className="w-3 h-3 text-white" /> : active ? <Loader2 className="w-3 h-3 text-primary animate-spin" /> : <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground/30" />}
                      </div>
                      <span className={`text-sm ${done ? "text-foreground" : active ? "text-foreground" : "text-muted-foreground/40"}`}>{s}</span>
                      {done && i === compileSteps.length - 1 && <Badge className="text-xs bg-emerald-500/20 text-emerald-400 ml-auto">Done</Badge>}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {step === 5 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              <div className="max-w-sm mx-auto">
                <div className="bg-black rounded-2xl overflow-hidden shadow-xl">
                  <div className="aspect-[9/16] bg-gradient-to-b from-slate-900 to-slate-800 flex items-center justify-center relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent" />
                    <Play className="w-16 h-16 text-white/20" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                      <p className="text-white text-xs font-medium line-clamp-2 leading-relaxed">Most companies lose 30% of their dev time to UI inconsistencies. The solution? A unified design system.</p>
                    </div>
                  </div>
                  <div className="p-4 bg-card/20 space-y-3">
                    <div className="flex items-center gap-3">
                      <button onClick={() => setPlaying(v => !v)} className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground shrink-0">
                        {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                      </button>
                      <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden cursor-pointer" onClick={e => { const rect = e.currentTarget.getBoundingClientRect(); setScrubber(((e.clientX - rect.left) / rect.width) * 100); }}>
                        <div className="h-full bg-primary rounded-full transition-none" style={{ width: `${scrubber}%` }} />
                      </div>
                      <span className="text-xs text-white/50 w-10 text-right">{fmtTime(scrubber)}</span>
                      <Volume2 className="w-4 h-4 text-white/40" />
                      <Maximize2 className="w-4 h-4 text-white/40" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-center gap-3 flex-wrap">
                <Button className="bg-primary text-primary-foreground gap-2" onClick={() => toast.info("Downloading MP4...")}><Download className="w-4 h-4" />Download MP4</Button>
                <Button variant="outline" className="gap-2" onClick={() => toast.info("Adding to calendar...")}><Calendar className="w-4 h-4" />Add to Calendar</Button>
                <Button variant="outline" className="gap-1.5"><SiInstagram className="w-4 h-4" />Share to Reels</Button>
                <Button variant="outline" className="gap-1.5"><SiYoutube className="w-4 h-4" />Share to Shorts</Button>
              </div>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

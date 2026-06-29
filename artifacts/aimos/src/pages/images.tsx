import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { ImageIcon, Download, RefreshCw, ChevronDown, Sparkles, Loader2 } from "lucide-react";
import { toast } from "sonner";

const styles = [
  { id: "brand", label: "Brand Consistent", desc: "Matches your visual identity" },
  { id: "photo", label: "Photorealistic", desc: "True-to-life photography style" },
  { id: "illus", label: "Illustration", desc: "Artistic, hand-crafted look" },
  { id: "minimal", label: "Minimalist", desc: "Clean, whitespace-forward" },
  { id: "bold", label: "Bold Graphic", desc: "High contrast, punchy design" },
];

const ratios = [
  { id: "1:1", label: "1:1", w: "w-8", h: "h-8" },
  { id: "9:16", label: "9:16", w: "w-5", h: "h-8" },
  { id: "16:9", label: "16:9", w: "w-10", h: "h-6" },
  { id: "4:5", label: "4:5", w: "w-6", h: "h-8" },
];

const imgColors = [
  "from-violet-600/40 to-purple-900/60",
  "from-amber-500/40 to-orange-900/60",
  "from-blue-600/40 to-cyan-900/60",
  "from-emerald-600/40 to-teal-900/60",
];

const history = [
  "from-pink-600/40 to-rose-900/60",
  "from-indigo-600/40 to-blue-900/60",
  "from-amber-600/40 to-yellow-900/60",
  "from-teal-600/40 to-emerald-900/60",
  "from-purple-600/40 to-violet-900/60",
  "from-sky-600/40 to-blue-900/60",
];

export default function Images() {
  const [topic, setTopic] = useState("");
  const [style, setStyle] = useState("brand");
  const [ratio, setRatio] = useState("1:1");
  const [variations, setVariations] = useState(4);
  const [advanced, setAdvanced] = useState(false);
  const [detail, setDetail] = useState(70);
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);
  const [hoveredImg, setHoveredImg] = useState<number | null>(null);

  const generate = async () => {
    if (!topic.trim()) { toast.error("Enter a topic first"); return; }
    setGenerating(true);
    setGenerated(false);
    await new Promise(r => setTimeout(r, 2200));
    setGenerating(false);
    setGenerated(true);
    toast.success("4 images generated");
  };

  return (
    <div className="p-8 max-w-7xl mx-auto h-full flex flex-col gap-6">
      <motion.header initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-serif font-bold text-foreground">Image Generator</h1>
        <p className="text-muted-foreground mt-1">Create on-brand visuals for every platform and campaign.</p>
      </motion.header>

      <div className="flex gap-6 flex-1">
        <div className="w-80 shrink-0 space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Topic / Subject</label>
            <Input value={topic} onChange={e => setTopic(e.target.value)} placeholder="e.g. SaaS team collaborating on design" className="bg-card" />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Style</label>
            <div className="space-y-1.5">
              {styles.map(s => (
                <button
                  key={s.id}
                  onClick={() => setStyle(s.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg border text-left transition-all ${style === s.id ? "border-primary bg-primary/10" : "border-border bg-card hover:border-border/80"}`}
                >
                  <div className={`w-2 h-2 rounded-full shrink-0 ${style === s.id ? "bg-primary" : "bg-muted-foreground/30"}`} />
                  <div>
                    <p className="text-sm font-medium text-foreground">{s.label}</p>
                    <p className="text-xs text-muted-foreground">{s.desc}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Aspect Ratio</label>
            <div className="grid grid-cols-4 gap-2">
              {ratios.map(r => (
                <button
                  key={r.id}
                  onClick={() => setRatio(r.id)}
                  className={`flex flex-col items-center gap-1.5 py-2 rounded-lg border transition-all ${ratio === r.id ? "border-primary bg-primary/10" : "border-border bg-card"}`}
                >
                  <div className={`${r.w} ${r.h} rounded-sm border-2 ${ratio === r.id ? "border-primary" : "border-muted-foreground/40"}`} />
                  <span className="text-[10px] font-medium text-muted-foreground">{r.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Variations</label>
            <div className="grid grid-cols-3 gap-2">
              {[1,2,4].map(v => (
                <button key={v} onClick={() => setVariations(v)} className={`h-9 rounded-lg border text-sm font-medium transition-all ${variations === v ? "border-primary bg-primary/10 text-primary" : "border-border bg-card text-muted-foreground hover:text-foreground"}`}>{v}</button>
              ))}
            </div>
          </div>

          <button
            onClick={() => setAdvanced(v => !v)}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors w-full"
          >
            <ChevronDown className={`w-4 h-4 transition-transform ${advanced ? "rotate-180" : ""}`} />
            Advanced options
          </button>
          <AnimatePresence>
            {advanced && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="space-y-3">
                <div className="space-y-2">
                  <label className="text-xs font-medium text-muted-foreground">Negative prompt</label>
                  <Textarea placeholder="e.g. blurry, text, watermark, ugly" className="bg-card text-sm min-h-[70px] resize-none" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between"><label className="text-xs font-medium text-muted-foreground">Detail level</label><span className="text-xs text-primary">{detail}</span></div>
                  <input type="range" min={0} max={100} value={detail} onChange={e => setDetail(Number(e.target.value))} className="w-full accent-amber-500" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <Button onClick={generate} disabled={generating} className="w-full h-11 bg-primary text-primary-foreground font-semibold gap-2">
            {generating ? <><Loader2 className="w-4 h-4 animate-spin" />Generating...</> : <><Sparkles className="w-4 h-4" />Generate Images</>}
          </Button>
        </div>

        <div className="flex-1 space-y-4">
          {!generated && !generating && (
            <div className="flex flex-col items-center justify-center h-80 bg-card/50 rounded-xl border-2 border-dashed border-border/40 text-center">
              <ImageIcon className="w-12 h-12 text-muted-foreground/30 mb-3" />
              <p className="font-medium text-foreground">Generate your first image</p>
              <p className="text-sm text-muted-foreground mt-1">Configure your settings and click Generate Images</p>
            </div>
          )}

          {generating && (
            <div className="grid grid-cols-2 gap-3">
              {Array.from({ length: 4 }).map((_, i) => (
                <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.1 }} className="aspect-square rounded-xl bg-secondary animate-pulse" />
              ))}
            </div>
          )}

          {generated && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-2 gap-3">
              {imgColors.slice(0, variations).map((grad, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.08 }}
                  className="relative aspect-square rounded-xl overflow-hidden cursor-pointer group"
                  onMouseEnter={() => setHoveredImg(i)}
                  onMouseLeave={() => setHoveredImg(null)}
                >
                  <div className={`w-full h-full bg-gradient-to-br ${grad} flex items-center justify-center`}>
                    <ImageIcon className="w-12 h-12 text-white/30" />
                  </div>
                  <AnimatePresence>
                    {hoveredImg === i && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/60 flex items-center justify-center gap-2">
                        <Button size="sm" className="bg-primary text-primary-foreground h-8 text-xs" onClick={() => toast.success("Image applied")}>Use this</Button>
                        <Button size="sm" variant="outline" className="h-8 text-xs gap-1 border-white/30 text-white hover:bg-white/10" onClick={() => toast.info("Downloading...")}><Download className="w-3 h-3" />Download</Button>
                        <Button size="sm" variant="outline" className="h-8 text-xs gap-1 border-white/30 text-white hover:bg-white/10" onClick={() => { setGenerated(false); generate(); }}><RefreshCw className="w-3 h-3" /></Button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </motion.div>
          )}

          {generated && (
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Previous Generations</p>
              <div className="flex gap-2 overflow-x-auto pb-2">
                {history.map((grad, i) => (
                  <div key={i} className={`w-14 h-14 rounded-lg bg-gradient-to-br ${grad} flex-shrink-0 flex items-center justify-center cursor-pointer hover:ring-2 hover:ring-primary/40 transition-all`}>
                    <ImageIcon className="w-5 h-5 text-white/30" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Sparkles, Image as ImageIcon, Wand2, Copy, Trash2, CheckCircle2, History, RotateCcw } from "lucide-react";
import { SiX, SiInstagram } from "react-icons/si";
import { Linkedin } from "lucide-react";

export default function Content() {
  return (
    <div className="h-[calc(100vh-4rem)] flex overflow-hidden">
      {/* Left Panel: Configuration */}
      <div className="w-80 border-r border-border bg-card/30 backdrop-blur-md flex flex-col p-6 overflow-y-auto shrink-0">
        <h2 className="text-xl font-serif font-semibold mb-6 flex items-center gap-2">
          <Wand2 className="w-5 h-5 text-primary" />
          Create
        </h2>

        <div className="space-y-6">
          <div className="space-y-3">
            <label className="text-sm font-medium text-muted-foreground">Platform</label>
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1 bg-secondary/50 border-border/50 h-12"><Linkedin className="w-5 h-5" /></Button>
              <Button variant="outline" className="flex-1 bg-secondary/50 border-border/50 h-12"><SiX className="w-5 h-5" /></Button>
              <Button variant="outline" className="flex-1 bg-secondary/50 border-border/50 h-12"><SiInstagram className="w-5 h-5" /></Button>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-muted-foreground">Topic or Context</label>
              <Button variant="ghost" size="sm" className="h-6 text-xs text-primary px-2"><Sparkles className="w-3 h-3 mr-1" /> Suggest</Button>
            </div>
            <Textarea 
              placeholder="What should this post be about?" 
              className="resize-none h-32 bg-background border-border/50"
            />
          </div>

          <div className="space-y-3">
            <label className="text-sm font-medium text-muted-foreground">Tone Override</label>
            <select className="flex h-10 w-full items-center justify-between rounded-md border border-border/50 bg-background px-3 py-2 text-sm text-foreground">
              <option>Brand Default (Professional)</option>
              <option>Inspirational</option>
              <option>Provocative</option>
              <option>Educational</option>
            </select>
          </div>
        </div>

        <div className="mt-auto pt-6">
          <Button className="w-full h-12 text-base font-semibold shadow-lg bg-foreground text-background hover:bg-foreground/90">
            Generate Post
          </Button>
        </div>
      </div>

      {/* Center Panel: Generated Content */}
      <div className="flex-1 flex flex-col bg-background/50 relative">
        <div className="absolute inset-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay pointer-events-none"></div>
        
        <header className="h-14 border-b border-border/50 flex items-center justify-between px-6 bg-card/30 backdrop-blur-md sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <Linkedin className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm font-medium">Drafting for LinkedIn</span>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="h-8 text-xs border-border/50"><History className="w-3 h-3 mr-1" /> History</Button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 max-w-3xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Card className="border-border/50 bg-card shadow-sm mb-6 overflow-hidden">
              <div className="p-4 border-b border-border/50 bg-secondary/20 flex items-center justify-between">
                <span className="text-xs font-semibold text-primary uppercase tracking-wider bg-primary/10 px-2 py-1 rounded">Variant A</span>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground"><Copy className="w-4 h-4" /></Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive"><Trash2 className="w-4 h-4" /></Button>
                </div>
              </div>
              <CardContent className="p-6">
                <Textarea 
                  defaultValue="Design systems shouldn't slow your team down. In fact, if implemented correctly, they are the single greatest accelerator for product velocity.&#10;&#10;Here's how we built the Meridian design system to scale across 40+ products without losing our minds... 👇&#10;&#10;#ProductDesign #DesignSystems #TechLeadership"
                  className="min-h-[200px] border-none bg-transparent resize-none p-0 text-base leading-relaxed focus-visible:ring-0 shadow-none font-sans"
                />
              </CardContent>
              <div className="px-6 py-4 bg-secondary/10 border-t border-border/50 flex items-center justify-between">
                <div className="text-xs text-muted-foreground font-medium">
                  324 / 3000 chars
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="border-border/50"><RotateCcw className="w-3 h-3 mr-1" /> Rewrite</Button>
                  <Button size="sm" className="bg-primary text-primary-foreground"><CheckCircle2 className="w-3 h-3 mr-1" /> Approve & Schedule</Button>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>

      {/* Right Panel: Quality & Preview */}
      <div className="w-80 border-l border-border bg-card/30 backdrop-blur-md p-6 overflow-y-auto shrink-0 hidden lg:block">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-6">AI Analysis</h3>
        
        <div className="flex flex-col items-center justify-center mb-8 p-6 rounded-xl border border-border/50 bg-background shadow-sm">
          <div className="relative w-24 h-24 rounded-full border-4 border-secondary flex items-center justify-center mb-2">
            <div className="absolute inset-0 rounded-full border-4 border-primary border-t-transparent -rotate-45"></div>
            <span className="text-3xl font-serif font-bold text-foreground">92</span>
          </div>
          <span className="text-sm font-medium text-muted-foreground">Quality Score</span>
        </div>

        <div className="space-y-4 mb-8">
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="font-medium">Hook Strength</span>
              <span className="text-primary font-semibold">95%</span>
            </div>
            <div className="h-1.5 w-full bg-secondary rounded-full overflow-hidden">
              <div className="h-full bg-primary w-[95%]"></div>
            </div>
          </div>
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="font-medium">Readability</span>
              <span className="text-amber-500 font-semibold">88%</span>
            </div>
            <div className="h-1.5 w-full bg-secondary rounded-full overflow-hidden">
              <div className="h-full bg-amber-500 w-[88%]"></div>
            </div>
          </div>
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="font-medium">Brand Alignment</span>
              <span className="text-primary font-semibold">98%</span>
            </div>
            <div className="h-1.5 w-full bg-secondary rounded-full overflow-hidden">
              <div className="h-full bg-primary w-[98%]"></div>
            </div>
          </div>
        </div>

        <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">Media Suggestion</h3>
        <div className="aspect-video rounded-lg border border-dashed border-border/80 bg-secondary/20 flex flex-col items-center justify-center text-muted-foreground hover:bg-secondary/40 transition-colors cursor-pointer group">
          <ImageIcon className="w-8 h-8 mb-2 group-hover:text-primary transition-colors" />
          <span className="text-xs font-medium">Generate matching image</span>
        </div>
      </div>
    </div>
  );
}

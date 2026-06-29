import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Search, Edit2, Trash2, X } from "lucide-react";
import { toast } from "sonner";

type Category = "all" | "social" | "email" | "brief" | "brand" | "video";

const templateCategories: { id: Category; label: string }[] = [
  { id: "all", label: "All" },
  { id: "social", label: "Social Post" },
  { id: "email", label: "Email" },
  { id: "brief", label: "Campaign Brief" },
  { id: "brand", label: "Brand Voice" },
  { id: "video", label: "Video Script" },
];

const templates = [
  { id: "t1", cat: "social" as Category, name: "LinkedIn Thought Leadership Post", preview: "Hot take: {{topic}}. Here's why {{industry}} teams are finally paying attention..." },
  { id: "t2", cat: "social" as Category, name: "Problem-Agitate-Solution Thread", preview: "The #1 problem with {{pain_point}} is that most people don't realize it until..." },
  { id: "t3", cat: "email" as Category, name: "Product Launch Announcement", preview: "Subject: Introducing {{product_name}}: {{tagline}}\n\nHi {{first_name}}, Today is the day..." },
  { id: "t4", cat: "email" as Category, name: "Re-engagement Email", preview: "Subject: We miss you, {{first_name}} — here's what you've missed\n\nIt's been {{days}} days since..." },
  { id: "t5", cat: "brief" as Category, name: "Q-Quarter Campaign Brief", preview: "Campaign: {{name}}\nGoal: {{objective}}\nTarget Audience: {{persona}}\nKey Message: {{message}}..." },
  { id: "t6", cat: "brief" as Category, name: "Product Launch Campaign", preview: "Launch: {{product}}\nDate: {{launch_date}}\nPlatforms: {{platforms}}\nContent pieces required: {{count}}..." },
  { id: "t7", cat: "brand" as Category, name: "Brand Voice Guidelines", preview: "Our brand is {{trait_1}}, {{trait_2}}, and {{trait_3}}. We speak to {{audience}} who care about..." },
  { id: "t8", cat: "brand" as Category, name: "Per-Platform Tone Brief", preview: "LinkedIn: {{linkedin_tone}}\nInstagram: {{instagram_tone}}\nX: {{x_tone}}\nEmail: {{email_tone}}..." },
  { id: "t9", cat: "video" as Category, name: "30-Second Product Demo Script", preview: "HOOK (0-5s): {{hook_stat_or_question}}\nPROBLEM (5-12s): Most {{audience}} struggle with {{pain}}..." },
  { id: "t10", cat: "video" as Category, name: "Founder Story Short", preview: "HOOK: I used to {{old_way}}. Then I realized {{insight}}.\nSTORY: In {{year}}, I was {{situation}}..." },
  { id: "t11", cat: "social" as Category, name: "Case Study Carousel", preview: "Slide 1: How {{company}} achieved {{result}} in {{timeframe}}\nSlide 2: The challenge: {{problem}}..." },
  { id: "t12", cat: "email" as Category, name: "Weekly Newsletter Template", preview: "Subject: {{week}} in {{topic}}: {{hook}}\n\nHi {{first_name}},\n\nThis week's top insights:\n\n1. {{insight_1}}..." },
];

const myTemplates = [
  { id: "my1", name: "Meridian Product Update Email", cat: "email" as Category, preview: "Subject: New in Meridian: {{feature}}\n\nHi team, We just shipped something we think you'll love..." },
  { id: "my2", name: "Weekly Digest", cat: "email" as Category, preview: "Subject: Design systems update — week of {{date}}\n\nHi {{first_name}}, Here's what's been happening..." },
  { id: "my3", name: "Founder's Weekly LinkedIn Post", cat: "social" as Category, preview: "This week in building Meridian: {{week_highlight}}. Here's what I learned about {{lesson}}..." },
];

function highlightVars(text: string) {
  return text.replace(/\{\{([^}]+)\}\}/g, (_, v) => `<mark class="bg-primary/20 text-primary rounded px-0.5 not-italic font-medium">{{${v}}}</mark>`);
}

export default function Templates() {
  const [cat, setCat] = useState<Category>("all");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<typeof templates[0] | null>(null);

  const filtered = templates.filter(t =>
    (cat === "all" || t.cat === cat) &&
    (t.name.toLowerCase().includes(search.toLowerCase()) || t.preview.toLowerCase().includes(search.toLowerCase()))
  );

  const catLabel = (c: Category) => templateCategories.find(x => x.id === c)?.label || c;

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-6">
      <motion.header initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-serif font-bold text-foreground">Templates</h1>
        <p className="text-muted-foreground mt-1">Ready-to-use frameworks for every content type.</p>
      </motion.header>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search templates..." className="bg-card pl-9" />
        </div>
        <div className="flex gap-1 p-1 bg-card border border-border/50 rounded-lg flex-wrap">
          {templateCategories.map(c => (
            <button key={c.id} onClick={() => setCat(c.id)} className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${cat === c.id ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>{c.label}</button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((t, i) => (
          <motion.div key={t.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
            <Card className="bg-card border-border/50 hover:border-border/80 transition-all cursor-pointer group" onClick={() => setSelected(t)}>
              <CardContent className="pt-5 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <Badge variant="secondary" className="text-xs">{catLabel(t.cat)}</Badge>
                </div>
                <p className="font-semibold text-sm text-foreground leading-tight">{t.name}</p>
                <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">{t.preview}</p>
                <Button size="sm" variant="outline" className="w-full h-8 text-xs group-hover:border-primary/40 group-hover:text-primary transition-all">Use template</Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div>
        <h2 className="text-lg font-serif font-semibold text-foreground mb-4">My Templates</h2>
        <div className="space-y-2">
          {myTemplates.map((t, i) => (
            <motion.div key={t.id} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 }}>
              <Card className="bg-card border-border/50">
                <CardContent className="py-3 px-4 flex items-center gap-4">
                  <Badge variant="secondary" className="text-xs shrink-0">{catLabel(t.cat)}</Badge>
                  <p className="font-medium text-sm text-foreground flex-1 truncate">{t.name}</p>
                  <div className="flex gap-1 shrink-0">
                    <Button size="icon" variant="ghost" className="w-7 h-7"><Edit2 className="w-3.5 h-3.5" /></Button>
                    <Button size="icon" variant="ghost" className="w-7 h-7 text-destructive hover:text-destructive"><Trash2 className="w-3.5 h-3.5" /></Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      <Dialog open={!!selected} onOpenChange={open => !open && setSelected(null)}>
        <DialogContent className="bg-card border-border/50 max-w-2xl">
          {selected && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-2 mb-1">
                  <Badge variant="secondary" className="text-xs">{catLabel(selected.cat)}</Badge>
                </div>
                <DialogTitle className="font-serif text-xl">{selected.name}</DialogTitle>
              </DialogHeader>
              <div className="max-h-64 overflow-y-auto">
                <pre
                  className="text-sm text-foreground bg-background border border-border/30 rounded-xl p-4 whitespace-pre-wrap font-sans leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: highlightVars(selected.preview + "\n\n[Full template continues with {{additional_sections}}...]") }}
                />
              </div>
              <p className="text-xs text-muted-foreground">Variables highlighted in <span className="text-primary font-medium">amber</span> will be filled in by AIMOS based on your brand settings.</p>
              <div className="flex gap-2 pt-2">
                <Button variant="outline" onClick={() => setSelected(null)}>Cancel</Button>
                <Button className="flex-1 bg-primary text-primary-foreground" onClick={() => { setSelected(null); toast.success("Template applied to Content Generator"); }}>
                  Use this template
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Mail, Loader2, Eye, Smartphone, Monitor, Check } from "lucide-react";
import { toast } from "sonner";

const campaigns = [
  { id: "e1", name: "Product Launch — Meridian 2.0", subject: "Introducing Meridian 2.0: Your design system, reinvented", status: "Sent", recipients: 2841, opens: "42.1%", ctr: "8.3%" },
  { id: "e2", name: "Q2 Onboarding Nurture #3", subject: "3 things your design system is probably missing", status: "Sent", recipients: 1204, opens: "38.7%", ctr: "11.2%" },
  { id: "e3", name: "Weekly Digest — June 29", subject: "This week in design systems: AI, tokens, and more", status: "Scheduled", recipients: 3108, opens: "—", ctr: "—" },
  { id: "e4", name: "Re-engagement: Inactive Users", subject: "We miss you — here's what you've been missing", status: "Draft", recipients: 412, opens: "—", ctr: "—" },
  { id: "e5", name: "Feature Spotlight: Live Sync", subject: "New: Your Figma and code stay in sync. Automatically.", status: "Draft", recipients: 0, opens: "—", ctr: "—" },
];

const statusStyle: Record<string, string> = {
  Sent: "bg-emerald-500/20 text-emerald-400",
  Scheduled: "bg-blue-500/20 text-blue-400",
  Draft: "bg-secondary text-muted-foreground",
};

const stepLabels = ["Setup", "Design", "Schedule", "Review"];

export default function Emails() {
  const [creating, setCreating] = useState(false);
  const [builderStep, setBuilderStep] = useState(1);
  const [subject, setSubject] = useState("");
  const [generatingSubject, setGeneratingSubject] = useState(false);
  const [preview, setPreview] = useState<"desktop" | "mobile">("desktop");
  const [sendMode, setSendMode] = useState<"now" | "schedule">("schedule");
  const [emailBody, setEmailBody] = useState("Hi {{first_name}},\n\nWe wanted to share something exciting with you — our latest feature that the whole team has been working on.\n\nHere's what's new:\n\n— The Meridian Team");

  const genSubject = async () => {
    setGeneratingSubject(true);
    await new Promise(r => setTimeout(r, 1200));
    setSubject("The #1 reason design systems fail (and how to fix it)");
    setGeneratingSubject(false);
  };

  if (creating) {
    return (
      <div className="p-8 max-w-6xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <button onClick={() => { setCreating(false); setBuilderStep(1); }} className="text-sm text-muted-foreground hover:text-foreground mb-2 flex items-center gap-1">← Back to campaigns</button>
            <h1 className="text-3xl font-serif font-bold text-foreground">Create Campaign</h1>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="space-y-1">
            {stepLabels.map((s, i) => (
              <button key={s} onClick={() => setBuilderStep(i + 1)} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${builderStep === i + 1 ? "bg-primary/10 text-primary border border-primary/20" : builderStep > i + 1 ? "text-emerald-500" : "text-muted-foreground hover:text-foreground"}`}>
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${builderStep === i + 1 ? "bg-primary text-primary-foreground" : builderStep > i + 1 ? "bg-emerald-500 text-white" : "bg-secondary text-muted-foreground"}`}>
                  {builderStep > i + 1 ? <Check className="w-3.5 h-3.5" /> : i + 1}
                </div>
                {s}
              </button>
            ))}
          </div>

          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              <motion.div key={builderStep} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.2 }}>

                {builderStep === 1 && (
                  <Card className="bg-card border-border/50">
                    <CardHeader><CardTitle className="text-base">Campaign Setup</CardTitle></CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2 sm:col-span-2"><label className="text-sm font-medium">Campaign name</label><Input defaultValue="Weekly Digest — June 29" className="bg-background" /></div>
                        <div className="space-y-2 sm:col-span-2">
                          <div className="flex items-center justify-between"><label className="text-sm font-medium">Subject line</label>
                            <Button variant="ghost" size="sm" onClick={genSubject} disabled={generatingSubject} className="h-7 text-xs text-primary gap-1">
                              {generatingSubject ? <Loader2 className="w-3 h-3 animate-spin" /> : "✦"} AI Generate
                            </Button>
                          </div>
                          <Input value={subject} onChange={e => setSubject(e.target.value)} placeholder="Enter your subject line..." className="bg-background" />
                        </div>
                        <div className="space-y-2 sm:col-span-2"><label className="text-sm font-medium">Preview text</label><Input placeholder="What's inside this email..." className="bg-background" /></div>
                        <div className="space-y-2"><label className="text-sm font-medium">Sender name</label><Input defaultValue="Aiko @ Meridian" className="bg-background" /></div>
                        <div className="space-y-2"><label className="text-sm font-medium">Sender email</label><Input defaultValue="aiko@meridian.studio" className="bg-background" /></div>
                        <div className="space-y-2 sm:col-span-2">
                          <label className="text-sm font-medium">Recipient list</label>
                          <select className="w-full h-10 px-3 rounded-lg bg-background border border-border text-sm text-foreground">
                            <option>All subscribers (3,108)</option><option>Engaged users (1,847)</option><option>New signups this month (241)</option>
                          </select>
                        </div>
                      </div>
                      <Button onClick={() => setBuilderStep(2)} className="bg-primary text-primary-foreground">Continue to Design</Button>
                    </CardContent>
                  </Card>
                )}

                {builderStep === 2 && (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <Card className="bg-card border-border/50">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-base">Email Editor</CardTitle>
                        <div className="flex gap-1 mt-2 flex-wrap">
                          {["B","I","U","H1","H2","Link","•",'"'].map(t => <button key={t} className="w-8 h-7 rounded text-xs font-semibold bg-secondary hover:bg-secondary/80 text-muted-foreground">{t}</button>)}
                        </div>
                      </CardHeader>
                      <CardContent>
                        <textarea value={emailBody} onChange={e => setEmailBody(e.target.value)} className="w-full min-h-[280px] bg-background border border-border rounded-lg p-3 text-sm text-foreground resize-none focus:outline-none focus:ring-1 focus:ring-primary" />
                      </CardContent>
                    </Card>
                    <Card className="bg-card border-border/50">
                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-base">Preview</CardTitle>
                          <div className="flex gap-1">
                            <button onClick={() => setPreview("desktop")} className={`p-1.5 rounded ${preview === "desktop" ? "bg-primary/20 text-primary" : "text-muted-foreground"}`}><Monitor className="w-4 h-4" /></button>
                            <button onClick={() => setPreview("mobile")} className={`p-1.5 rounded ${preview === "mobile" ? "bg-primary/20 text-primary" : "text-muted-foreground"}`}><Smartphone className="w-4 h-4" /></button>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className={`bg-white rounded-xl overflow-hidden shadow-sm ${preview === "mobile" ? "max-w-[280px] mx-auto" : ""}`}>
                          <div className="bg-slate-100 px-4 py-2 flex items-center gap-2 text-xs text-slate-500">
                            <div className="flex gap-1"><div className="w-2.5 h-2.5 rounded-full bg-red-400" /><div className="w-2.5 h-2.5 rounded-full bg-yellow-400" /><div className="w-2.5 h-2.5 rounded-full bg-green-400" /></div>
                            <span className="ml-2 truncate">From: Aiko @ Meridian</span>
                          </div>
                          <div className="p-6">
                            <div className="w-8 h-8 rounded-lg bg-amber-500 flex items-center justify-center text-white font-serif font-bold mb-4">M</div>
                            <p className="text-slate-800 text-sm leading-relaxed whitespace-pre-wrap">{emailBody}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                    <div className="flex gap-2 lg:col-span-2">
                      <Button variant="outline" onClick={() => setBuilderStep(1)}>Back</Button>
                      <Button onClick={() => setBuilderStep(3)} className="bg-primary text-primary-foreground">Continue to Schedule</Button>
                    </div>
                  </div>
                )}

                {builderStep === 3 && (
                  <Card className="bg-card border-border/50">
                    <CardHeader><CardTitle className="text-base">Schedule</CardTitle></CardHeader>
                    <CardContent className="space-y-6 max-w-sm">
                      <div className="grid grid-cols-2 gap-2">
                        {[["now","Send now"],["schedule","Schedule"]].map(([id, label]) => (
                          <button key={id} onClick={() => setSendMode(id as "now" | "schedule")} className={`h-11 rounded-xl border text-sm font-medium transition-all ${sendMode === id ? "border-primary bg-primary/10 text-primary" : "border-border bg-card text-muted-foreground"}`}>{label}</button>
                        ))}
                      </div>
                      {sendMode === "schedule" && (
                        <div className="grid grid-cols-2 gap-3">
                          <div className="space-y-2"><label className="text-sm font-medium">Date</label><Input type="date" defaultValue="2026-07-01" className="bg-background" /></div>
                          <div className="space-y-2"><label className="text-sm font-medium">Time</label><Input type="time" defaultValue="09:00" className="bg-background" /></div>
                        </div>
                      )}
                      <div className="flex gap-2">
                        <Button variant="outline" onClick={() => setBuilderStep(2)}>Back</Button>
                        <Button onClick={() => setBuilderStep(4)} className="bg-primary text-primary-foreground">Review</Button>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {builderStep === 4 && (
                  <Card className="bg-card border-border/50">
                    <CardHeader><CardTitle className="text-base">Review & Send</CardTitle></CardHeader>
                    <CardContent className="space-y-4">
                      <div className="divide-y divide-border/30">
                        {[
                          { label: "Campaign", value: "Weekly Digest — June 29" },
                          { label: "Subject", value: subject || "Weekly Digest — June 29" },
                          { label: "From", value: "Aiko @ Meridian <aiko@meridian.studio>" },
                          { label: "Recipients", value: "All subscribers (3,108)" },
                          { label: "Send time", value: sendMode === "now" ? "Immediately" : "July 1, 2026 at 9:00 AM" },
                        ].map(({ label, value }) => (
                          <div key={label} className="py-3 flex items-start gap-4">
                            <span className="text-sm text-muted-foreground w-28 shrink-0">{label}</span>
                            <span className="text-sm text-foreground">{value}</span>
                          </div>
                        ))}
                      </div>
                      <div className="flex gap-2 pt-2">
                        <Button variant="outline" onClick={() => setBuilderStep(3)}>Back</Button>
                        <Button className="bg-primary text-primary-foreground" onClick={() => { toast.success("Campaign scheduled successfully"); setCreating(false); setBuilderStep(1); }}>
                          <Mail className="w-4 h-4 mr-2" />Send Campaign
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-6">
      <motion.header initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-serif font-bold text-foreground">Email Campaigns</h1>
          <p className="text-muted-foreground mt-1">Create and manage your email marketing campaigns.</p>
        </div>
        <Button onClick={() => setCreating(true)} className="bg-primary text-primary-foreground gap-2"><Plus className="w-4 h-4" />Create Campaign</Button>
      </motion.header>

      <Card className="bg-card border-border/50">
        <CardContent className="pt-0">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-border/50">
              {["Campaign","Subject","Status","Recipients","Open Rate","CTR",""].map(h => <th key={h} className="text-left py-4 text-xs font-medium text-muted-foreground pr-4 last:pr-0">{h}</th>)}
            </tr></thead>
            <tbody>
              {campaigns.map((c, i) => (
                <motion.tr key={c.id} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 }} className="border-b border-border/30 last:border-0 group">
                  <td className="py-4 pr-4 font-medium text-foreground max-w-[180px] truncate">{c.name}</td>
                  <td className="py-4 pr-4 text-muted-foreground max-w-[200px] truncate">{c.subject}</td>
                  <td className="py-4 pr-4"><Badge className={`text-xs ${statusStyle[c.status]}`}>{c.status}</Badge></td>
                  <td className="py-4 pr-4 text-muted-foreground">{c.recipients > 0 ? c.recipients.toLocaleString() : "—"}</td>
                  <td className="py-4 pr-4 text-foreground font-medium">{c.opens}</td>
                  <td className="py-4 pr-4 text-foreground font-medium">{c.ctr}</td>
                  <td className="py-4">
                    <Button size="sm" variant="ghost" className="h-7 text-xs opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => { setCreating(true); }}>
                      <Eye className="w-3.5 h-3.5 mr-1" />View
                    </Button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Plus, Edit2, Trash2, Check, X, ChevronDown, Linkedin } from "lucide-react";
import { SiInstagram, SiX } from "react-icons/si";
import { toast } from "sonner";

const members = [
  { id: "u1", name: "Aiko Tanaka", email: "aiko@meridian.studio", role: "Admin", avatar: "AT", lastActive: "Now" },
  { id: "u2", name: "Marcus Webb", email: "marcus@meridian.studio", role: "Editor", avatar: "MW", lastActive: "1h ago" },
  { id: "u3", name: "Sofia Chen", email: "sofia@meridian.studio", role: "Viewer", avatar: "SC", lastActive: "Yesterday" },
];

const pendingApprovals = [
  { id: "a1", content: "Design systems are the invisible backbone of every great product team. Here's what 3 years of...", platform: "linkedin" as const, requester: "Marcus Webb", date: "Today 2:14 PM" },
  { id: "a2", content: "Our Q2 numbers are in — 47% growth in organic reach, 2.3x engagement uplift. A thread on what worked.", platform: "x" as const, requester: "Sofia Chen", date: "Today 10:08 AM" },
  { id: "a3", content: "Behind the scenes of our rebrand: why we ditched the corporate look and went full editorial.", platform: "instagram" as const, requester: "Marcus Webb", date: "Yesterday 4:30 PM" },
];

const activityLog = [
  { actor: "AT", name: "Aiko Tanaka", action: "generated a LinkedIn post", target: "Q3 Growth Sprint campaign", time: "2h ago" },
  { actor: "MW", name: "Marcus Webb", action: "approved", target: "Instagram Reel brief", time: "4h ago" },
  { actor: "SC", name: "Sofia Chen", action: "added a comment on", target: "Design Systems thread", time: "6h ago" },
  { actor: "AT", name: "Aiko Tanaka", action: "scheduled", target: "3 LinkedIn posts for next week", time: "Yesterday" },
  { actor: "MW", name: "Marcus Webb", action: "uploaded assets to", target: "Asset Library", time: "Yesterday" },
  { actor: "SC", name: "Sofia Chen", action: "created a template", target: "Product Launch Email", time: "2 days ago" },
  { actor: "AT", name: "Aiko Tanaka", action: "ran competitive analysis on", target: "Figma + Canva", time: "2 days ago" },
  { actor: "MW", name: "Marcus Webb", action: "invited", target: "sofia@meridian.studio", time: "3 days ago" },
];

function PlatIcon({ p }: { p: "linkedin" | "instagram" | "x" }) {
  if (p === "linkedin") return <Linkedin className="w-4 h-4" />;
  if (p === "instagram") return <SiInstagram className="w-4 h-4" />;
  return <SiX className="w-4 h-4" />;
}

const roleColors: Record<string, string> = {
  Admin: "bg-primary/20 text-primary",
  Editor: "bg-blue-500/20 text-blue-400",
  Viewer: "bg-secondary text-muted-foreground",
};

export default function Team() {
  const [inviteOpen, setInviteOpen] = useState(false);
  const [reviewId, setReviewId] = useState<string | null>(null);
  const [changeComment, setChangeComment] = useState("");
  const [showChangeInput, setShowChangeInput] = useState(false);
  const [approvals, setApprovals] = useState(pendingApprovals);

  const reviewItem = approvals.find(a => a.id === reviewId);

  const handleApprove = () => {
    setApprovals(a => a.filter(x => x.id !== reviewId));
    setReviewId(null);
    toast.success("Post approved and scheduled");
  };

  const handleReject = () => {
    setApprovals(a => a.filter(x => x.id !== reviewId));
    setReviewId(null);
    toast.error("Post rejected");
  };

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-8">
      <motion.header initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-serif font-bold text-foreground">Team</h1>
          <p className="text-muted-foreground mt-1">Manage members, approvals, and workspace activity.</p>
        </div>
        <Button onClick={() => setInviteOpen(true)} className="bg-primary text-primary-foreground gap-2"><Plus className="w-4 h-4" />Invite member</Button>
      </motion.header>

      <Card className="bg-card border-border/50">
        <CardHeader><CardTitle className="text-base">Members</CardTitle></CardHeader>
        <CardContent>
          <table className="w-full text-sm">
            <thead><tr className="border-b border-border/50">
              {["Member","Email","Role","Last active",""].map(h => <th key={h} className="text-left pb-3 text-xs font-medium text-muted-foreground">{h}</th>)}
            </tr></thead>
            <tbody>
              {members.map((m, i) => (
                <motion.tr key={m.id} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.07 }} className="border-b border-border/30 last:border-0">
                  <td className="py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary">{m.avatar}</div>
                      <span className="font-medium text-foreground">{m.name}</span>
                    </div>
                  </td>
                  <td className="py-3 text-muted-foreground">{m.email}</td>
                  <td className="py-3"><Badge className={`text-xs ${roleColors[m.role]}`}>{m.role}</Badge></td>
                  <td className="py-3 text-muted-foreground">{m.lastActive}</td>
                  <td className="py-3">
                    <div className="flex gap-1">
                      <Button size="icon" variant="ghost" className="w-7 h-7"><Edit2 className="w-3.5 h-3.5" /></Button>
                      {m.role !== "Admin" && <Button size="icon" variant="ghost" className="w-7 h-7 text-destructive hover:text-destructive"><Trash2 className="w-3.5 h-3.5" /></Button>}
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      <div>
        <div className="flex items-center gap-3 mb-4">
          <h2 className="text-lg font-serif font-semibold text-foreground">Pending Approvals</h2>
          {approvals.length > 0 && <Badge className="bg-primary/20 text-primary">{approvals.length}</Badge>}
        </div>
        {approvals.length === 0 ? (
          <Card className="bg-card border-border/50"><CardContent className="py-8 text-center text-muted-foreground text-sm">No approvals pending</CardContent></Card>
        ) : (
          <div className="space-y-3">
            {approvals.map((a, i) => (
              <motion.div key={a.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
                <Card className="bg-card border-border/50">
                  <CardContent className="pt-4 space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground shrink-0"><PlatIcon p={a.platform} /></div>
                      <div className="flex-1">
                        <p className="text-sm text-foreground line-clamp-2">{a.content}</p>
                        <p className="text-xs text-muted-foreground mt-1">By {a.requester} · {a.date}</p>
                      </div>
                      <Button size="sm" variant="outline" className="h-7 text-xs" onClick={() => { setReviewId(a.id === reviewId ? null : a.id); setShowChangeInput(false); }}>
                        Review <ChevronDown className="w-3 h-3 ml-1" />
                      </Button>
                    </div>
                    <AnimatePresence>
                      {reviewId === a.id && (
                        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="border-t border-border/30 pt-3 space-y-3">
                          <p className="text-sm text-foreground">{a.content}</p>
                          {showChangeInput && (
                            <Textarea placeholder="Describe the changes needed..." value={changeComment} onChange={e => setChangeComment(e.target.value)} className="bg-background text-sm min-h-[80px] resize-none" />
                          )}
                          <div className="flex gap-2">
                            <Button size="sm" onClick={handleApprove} className="bg-emerald-600 hover:bg-emerald-500 text-white gap-1"><Check className="w-3.5 h-3.5" />Approve</Button>
                            <Button size="sm" variant="outline" className="gap-1" onClick={() => setShowChangeInput(v => !v)}>Request Changes</Button>
                            <Button size="sm" variant="ghost" className="text-destructive hover:text-destructive gap-1" onClick={handleReject}><X className="w-3.5 h-3.5" />Reject</Button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-serif font-semibold text-foreground">Activity Log</h2>
          <select className="h-8 px-2.5 rounded-lg bg-card border border-border text-xs text-muted-foreground">
            <option>All actions</option><option>Generated</option><option>Approved</option><option>Scheduled</option>
          </select>
        </div>
        <Card className="bg-card border-border/50">
          <CardContent className="pt-4 divide-y divide-border/30">
            {activityLog.map((a, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }} className="flex items-start gap-3 py-3">
                <div className="w-7 h-7 rounded-full bg-primary/15 flex items-center justify-center text-[10px] font-bold text-primary shrink-0">{a.actor}</div>
                <div className="flex-1">
                  <p className="text-sm text-foreground">
                    <span className="font-medium">{a.name}</span>{" "}{a.action}{" "}
                    <span className="text-primary">{a.target}</span>
                  </p>
                </div>
                <span className="text-xs text-muted-foreground/60 shrink-0">{a.time}</span>
              </motion.div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Dialog open={inviteOpen} onOpenChange={setInviteOpen}>
        <DialogContent className="bg-card border-border/50">
          <DialogHeader><DialogTitle className="font-serif">Invite team member</DialogTitle></DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-2"><label className="text-sm font-medium">Email address</label><Input placeholder="colleague@company.com" className="bg-background" /></div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Role</label>
              <div className="grid grid-cols-3 gap-2">
                {["Admin","Editor","Viewer"].map(r => (
                  <button key={r} className={`h-10 rounded-lg border text-sm font-medium transition-all ${r === "Editor" ? "border-primary bg-primary/10 text-primary" : "border-border bg-secondary text-muted-foreground hover:text-foreground"}`}>{r}</button>
                ))}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setInviteOpen(false)}>Cancel</Button>
            <Button className="bg-primary text-primary-foreground" onClick={() => { setInviteOpen(false); toast.success("Invitation sent"); }}>Send invite</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Linkedin, Check, Loader2, AlertTriangle, Plus } from "lucide-react";
import { SiInstagram, SiX, SiYoutube, SiTiktok, SiFacebook } from "react-icons/si";
import { toast } from "sonner";

type AccountStatus = "connected" | "expired" | "not_connected";

interface Account {
  id: string;
  platform: string;
  handle: string;
  followers: string;
  lastPost: string;
  status: AccountStatus;
  Icon: React.ElementType;
  color: string;
}

const ACCOUNTS: Account[] = [
  { id: "a1", platform: "LinkedIn", handle: "@meridian.studio", followers: "4,821", lastPost: "2h ago", status: "connected", Icon: Linkedin, color: "text-blue-400" },
  { id: "a2", platform: "Instagram", handle: "@meridianstudio", followers: "2,340", lastPost: "1 day ago", status: "connected", Icon: SiInstagram, color: "text-pink-400" },
  { id: "a3", platform: "X / Twitter", handle: "@meridian_io", followers: "1,876", lastPost: "3 days ago", status: "expired", Icon: SiX, color: "text-slate-400" },
  { id: "a4", platform: "YouTube", handle: "—", followers: "—", lastPost: "—", status: "not_connected", Icon: SiYoutube, color: "text-red-400" },
];

const ADD_PLATFORMS = [
  { id: "tiktok", label: "TikTok", Icon: SiTiktok },
  { id: "facebook", label: "Facebook", Icon: SiFacebook },
  { id: "youtube", label: "YouTube", Icon: SiYoutube },
];

const statusStyle: Record<AccountStatus, { label: string; badge: string }> = {
  connected: { label: "Connected", badge: "bg-emerald-500/20 text-emerald-400" },
  expired: { label: "Expired", badge: "bg-destructive/20 text-destructive" },
  not_connected: { label: "Not connected", badge: "bg-secondary text-muted-foreground" },
};

export default function SocialAccounts() {
  const [accounts, setAccounts] = useState(ACCOUNTS);
  const [connecting, setConnecting] = useState<string | null>(null);
  const [connectStep, setConnectStep] = useState<"idle" | "loading" | "done">("idle");

  const startConnect = (id: string) => {
    setConnecting(id);
    setConnectStep("loading");
    setTimeout(() => setConnectStep("done"), 2200);
  };

  const finishConnect = () => {
    if (!connecting) return;
    setAccounts(a => a.map(ac => ac.id === connecting ? { ...ac, status: "connected" as AccountStatus } : ac));
    const name = [...ACCOUNTS, ...ADD_PLATFORMS.map(p => ({ id: p.id, platform: p.label }))].find(x => x.id === connecting)?.platform;
    setConnecting(null);
    setConnectStep("idle");
    toast.success(`${name} connected successfully`);
  };

  const connectingPlatformName = connecting
    ? (ACCOUNTS.find(x => x.id === connecting)?.platform ?? ADD_PLATFORMS.find(x => x.id === connecting)?.label ?? "")
    : "";

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-8">
      <motion.header initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-serif font-bold text-foreground">Social Accounts</h1>
        <p className="text-muted-foreground mt-1">Connect and manage your publishing channels.</p>
      </motion.header>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {accounts.map((a, i) => (
          <motion.div key={a.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
            <Card className={`bg-card ${a.status === "expired" ? "border-destructive/30" : a.status === "not_connected" ? "border-border/30 opacity-60" : "border-border/50"}`}>
              <CardContent className="pt-5 space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center shrink-0">
                    <a.Icon className={`w-7 h-7 ${a.color}`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-semibold text-foreground">{a.platform}</p>
                      <Badge className={`text-xs ${statusStyle[a.status].badge}`}>{statusStyle[a.status].label}</Badge>
                    </div>
                    {a.status !== "not_connected" && (
                      <>
                        <p className="text-sm text-muted-foreground">{a.handle}</p>
                        <p className="text-xs text-muted-foreground/70">{a.followers} followers · Last post {a.lastPost}</p>
                      </>
                    )}
                  </div>
                </div>
                {a.status === "expired" && (
                  <div className="flex items-start gap-2 p-2.5 rounded-lg bg-destructive/10 border border-destructive/20">
                    <AlertTriangle className="w-4 h-4 text-destructive shrink-0 mt-0.5" />
                    <p className="text-xs text-destructive">Authentication expired — reconnect to resume publishing.</p>
                  </div>
                )}
                <div className="flex gap-2">
                  {a.status === "not_connected" ? (
                    <Button size="sm" className="flex-1 bg-primary text-primary-foreground h-8 text-xs" onClick={() => startConnect(a.id)}>Connect</Button>
                  ) : (
                    <>
                      {a.status === "expired" && <Button size="sm" className="flex-1 bg-primary text-primary-foreground h-8 text-xs" onClick={() => startConnect(a.id)}>Reconnect</Button>}
                      <Button size="sm" variant="outline" className="h-8 text-xs text-destructive hover:text-destructive" onClick={() => { setAccounts(ac => ac.map(x => x.id === a.id ? { ...x, status: "not_connected" } : x)); toast.info("Account disconnected"); }}>Disconnect</Button>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div>
        <h2 className="text-lg font-serif font-semibold text-foreground mb-4">Connect a new platform</h2>
        <div className="flex flex-wrap gap-3">
          {ADD_PLATFORMS.map((p, i) => (
            <motion.button
              key={p.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              onClick={() => startConnect(p.id)}
              className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl border border-border/50 bg-card hover:border-primary/40 hover:bg-primary/5 transition-all"
            >
              <p.Icon className="w-5 h-5 text-muted-foreground" />
              <span className="text-sm font-medium text-foreground">{p.label}</span>
              <Plus className="w-3.5 h-3.5 text-muted-foreground ml-1" />
            </motion.button>
          ))}
        </div>
      </div>

      <Dialog open={!!connecting} onOpenChange={open => { if (!open) { setConnecting(null); setConnectStep("idle"); } }}>
        <DialogContent className="bg-card border-border/50 max-w-sm text-center">
          <DialogHeader><DialogTitle className="font-serif text-center">
            {connectStep === "done" ? "Connected!" : `Connecting to ${connectingPlatformName}...`}
          </DialogTitle></DialogHeader>
          <div className="py-8 flex flex-col items-center gap-4">
            {connectStep === "loading" && (
              <>
                <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center">
                  <Loader2 className="w-8 h-8 text-primary animate-spin" />
                </div>
                <p className="text-sm text-muted-foreground">Completing OAuth flow...</p>
                <div className="w-48 h-1 bg-secondary rounded-full overflow-hidden">
                  <motion.div className="h-full bg-primary rounded-full" animate={{ width: ["0%", "80%", "90%"] }} transition={{ duration: 2, times: [0, 0.8, 1] }} />
                </div>
              </>
            )}
            {connectStep === "done" && (
              <>
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200 }} className="w-16 h-16 rounded-2xl bg-emerald-500 flex items-center justify-center">
                  <Check className="w-8 h-8 text-white" />
                </motion.div>
                <p className="text-sm text-muted-foreground">Account successfully linked to your workspace.</p>
                <Button onClick={finishConnect} className="bg-primary text-primary-foreground">Done</Button>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

import { useState } from "react";
import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Copy, Trash2, Plus, Linkedin, Mail, Shield, Key } from "lucide-react";
import { SiInstagram, SiX, SiGoogle, SiSlack } from "react-icons/si";
import { toast } from "sonner";

const integrations = [
  { id: "linkedin", label: "LinkedIn", Icon: Linkedin, connected: true },
  { id: "instagram", label: "Instagram", Icon: SiInstagram, connected: true },
  { id: "x", label: "X / Twitter", Icon: SiX, connected: false },
  { id: "google", label: "Google Analytics", Icon: SiGoogle, connected: false },
  { id: "slack", label: "Slack", Icon: SiSlack, connected: false },
  { id: "email", label: "Email (SMTP)", Icon: Mail, connected: true },
];

const apiKeys = [
  { id: "k1", name: "Production API", masked: "••••••••4a9f", created: "Jun 1, 2026", lastUsed: "2h ago" },
  { id: "k2", name: "Development", masked: "••••••••c2b1", created: "May 14, 2026", lastUsed: "3 days ago" },
];

const notifTypes = [
  "New Lead Detected",
  "Post Failed to Publish",
  "Competitor Alert",
  "Content Ready for Review",
  "AI Generation Complete",
  "Team Mention",
  "Weekly Report",
  "Billing Alert",
];

export default function Settings() {
  const [connectedMap, setConnectedMap] = useState<Record<string, boolean>>(
    Object.fromEntries(integrations.map(i => [i.id, i.connected]))
  );
  const [notifToggles, setNotifToggles] = useState<Record<string, { app: boolean; email: boolean }>>(
    Object.fromEntries(notifTypes.map(n => [n, { app: true, email: n.includes("Report") || n.includes("Billing") }]))
  );
  const [showNewKey, setShowNewKey] = useState(false);
  const [newKeyName, setNewKeyName] = useState("");
  const [generatedKey, setGeneratedKey] = useState("");
  const [aiQuality, setAiQuality] = useState(70);
  const [autoApprove, setAutoApprove] = useState(85);

  const generateKey = () => {
    const key = "aimos_sk_live_" + Math.random().toString(36).slice(2, 18) + Math.random().toString(36).slice(2, 18);
    setGeneratedKey(key);
    toast.success("API key generated — save it now, it won't be shown again.");
  };

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-6">
      <motion.header initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-serif font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground mt-1">Manage your workspace, AI, and account preferences.</p>
      </motion.header>

      <Tabs defaultValue="general">
        <TabsList className="bg-card border border-border/50 flex-wrap h-auto">
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="ai">AI Settings</TabsTrigger>
          <TabsTrigger value="integrations">Integrations</TabsTrigger>
          <TabsTrigger value="apikeys">API Keys</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-4 mt-6">
          <Card className="bg-card border-border/50">
            <CardHeader><CardTitle className="text-base">Workspace</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2"><label className="text-sm font-medium">Workspace name</label><Input defaultValue="Meridian Studio" className="bg-background" /></div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Timezone</label>
                  <select className="w-full h-10 px-3 rounded-lg bg-background border border-border text-sm text-foreground">
                    <option>America/Los_Angeles (UTC-7)</option><option>America/New_York (UTC-4)</option><option>Europe/London (UTC+1)</option><option>Asia/Tokyo (UTC+9)</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Language</label>
                  <select className="w-full h-10 px-3 rounded-lg bg-background border border-border text-sm text-foreground">
                    <option>English (US)</option><option>English (UK)</option><option>Spanish</option><option>French</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Date format</label>
                  <select className="w-full h-10 px-3 rounded-lg bg-background border border-border text-sm text-foreground">
                    <option>MM/DD/YYYY</option><option>DD/MM/YYYY</option><option>YYYY-MM-DD</option>
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Logo</label>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-primary flex items-center justify-center text-primary-foreground font-serif font-bold text-2xl">M</div>
                  <div className="flex-1 border-2 border-dashed border-border/50 rounded-lg p-4 text-center cursor-pointer hover:border-primary/40 transition-colors">
                    <p className="text-sm text-muted-foreground">Click to upload logo (PNG, SVG)</p>
                  </div>
                </div>
              </div>
              <Button onClick={() => toast.success("Settings saved")} className="bg-primary text-primary-foreground">Save changes</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="ai" className="space-y-4 mt-6">
          <Card className="bg-card border-border/50">
            <CardHeader><CardTitle className="text-base">AI Models</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              {[
                { label: "Default language model", options: ["GPT-4o", "Claude 3.5 Sonnet", "Gemini 1.5 Pro"] },
                { label: "Image generation model", options: ["DALL-E 3", "Stable Diffusion XL", "Midjourney API"] },
                { label: "Voice / TTS model", options: ["OpenAI TTS-1-HD", "ElevenLabs v2", "Google WaveNet"] },
              ].map(({ label, options }) => (
                <div key={label} className="space-y-2">
                  <label className="text-sm font-medium">{label}</label>
                  <select className="w-full h-10 px-3 rounded-lg bg-background border border-border text-sm text-foreground">
                    {options.map(o => <option key={o}>{o}</option>)}
                  </select>
                </div>
              ))}
            </CardContent>
          </Card>
          <Card className="bg-card border-border/50">
            <CardHeader><CardTitle className="text-base">Quality Thresholds</CardTitle></CardHeader>
            <CardContent className="space-y-6">
              {[
                { label: "AI quality gate", desc: `Posts below ${aiQuality} held for review`, value: aiQuality, setter: setAiQuality },
                { label: "Auto-approve threshold", desc: `Posts scoring ≥ ${autoApprove} publish automatically`, value: autoApprove, setter: setAutoApprove },
              ].map(({ label, desc, value, setter }) => (
                <div key={label} className="space-y-2">
                  <div className="flex justify-between"><label className="text-sm font-medium">{label}</label><span className="text-primary font-semibold text-sm">{value}</span></div>
                  <input type="range" min={0} max={100} value={value} onChange={e => setter(Number(e.target.value))} className="w-full accent-amber-500" />
                  <p className="text-xs text-muted-foreground">{desc}</p>
                </div>
              ))}
              <Button onClick={() => toast.success("AI settings saved")} className="bg-primary text-primary-foreground">Save</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="integrations" className="mt-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {integrations.map((integ, i) => (
              <motion.div key={integ.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                <Card className="bg-card border-border/50">
                  <CardContent className="pt-5 space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                        <integ.Icon className="w-5 h-5 text-foreground" />
                      </div>
                      <div>
                        <p className="font-semibold text-sm">{integ.label}</p>
                        <Badge className={`text-xs mt-0.5 ${connectedMap[integ.id] ? "bg-emerald-500/20 text-emerald-400" : "bg-secondary text-muted-foreground"}`}>
                          {connectedMap[integ.id] ? "Connected" : "Not connected"}
                        </Badge>
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant={connectedMap[integ.id] ? "outline" : "default"}
                      className={`w-full text-sm ${!connectedMap[integ.id] ? "bg-primary text-primary-foreground" : ""}`}
                      onClick={() => {
                        setConnectedMap(m => ({ ...m, [integ.id]: !m[integ.id] }));
                        toast.success(connectedMap[integ.id] ? `${integ.label} disconnected` : `${integ.label} connected`);
                      }}
                    >
                      {connectedMap[integ.id] ? "Disconnect" : "Connect"}
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="apikeys" className="space-y-4 mt-6">
          <Card className="bg-card border-border/50">
            <CardHeader className="flex flex-row items-center justify-between">
              <div><CardTitle className="text-base">API Keys</CardTitle><CardDescription>Use these to access the AIMOS API programmatically.</CardDescription></div>
              <Button size="sm" onClick={() => setShowNewKey(true)} className="bg-primary text-primary-foreground gap-1.5"><Plus className="w-4 h-4" />Generate</Button>
            </CardHeader>
            <CardContent className="space-y-3">
              {showNewKey && (
                <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="p-4 rounded-lg bg-background border border-border/50 space-y-3">
                  <Input placeholder="Key name (e.g. Production)" value={newKeyName} onChange={e => setNewKeyName(e.target.value)} className="bg-card" />
                  {generatedKey ? (
                    <div className="space-y-2">
                      <p className="text-xs text-amber-500 font-medium">Copy this key — it won't be shown again.</p>
                      <div className="flex gap-2">
                        <code className="flex-1 text-xs p-2 rounded bg-secondary text-foreground font-mono break-all">{generatedKey}</code>
                        <Button size="sm" variant="outline" onClick={() => { navigator.clipboard.writeText(generatedKey); toast.success("Copied!"); }}><Copy className="w-4 h-4" /></Button>
                      </div>
                      <Button size="sm" variant="outline" onClick={() => { setShowNewKey(false); setGeneratedKey(""); setNewKeyName(""); }}>Done</Button>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <Button size="sm" onClick={generateKey} disabled={!newKeyName.trim()} className="bg-primary text-primary-foreground">Generate key</Button>
                      <Button size="sm" variant="outline" onClick={() => setShowNewKey(false)}>Cancel</Button>
                    </div>
                  )}
                </motion.div>
              )}
              <table className="w-full text-sm">
                <thead><tr className="border-b border-border/50">
                  {["Name","Key","Created","Last Used",""].map(h => <th key={h} className="text-left pb-2 text-xs font-medium text-muted-foreground">{h}</th>)}
                </tr></thead>
                <tbody>
                  {apiKeys.map(k => (
                    <tr key={k.id} className="border-b border-border/30 last:border-0">
                      <td className="py-3 font-medium text-foreground">{k.name}</td>
                      <td className="py-3 font-mono text-muted-foreground">{k.masked}</td>
                      <td className="py-3 text-muted-foreground">{k.created}</td>
                      <td className="py-3 text-muted-foreground">{k.lastUsed}</td>
                      <td className="py-3"><div className="flex gap-1">
                        <Button size="icon" variant="ghost" className="w-7 h-7" onClick={() => toast.success("Copied!")}><Copy className="w-3.5 h-3.5" /></Button>
                        <Button size="icon" variant="ghost" className="w-7 h-7 text-destructive hover:text-destructive"><Trash2 className="w-3.5 h-3.5" /></Button>
                      </div></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="mt-6">
          <Card className="bg-card border-border/50">
            <CardHeader><CardTitle className="text-base">Notification Preferences</CardTitle></CardHeader>
            <CardContent>
              <table className="w-full text-sm">
                <thead><tr className="border-b border-border/50">
                  <th className="text-left pb-3 font-medium text-muted-foreground text-xs">Event</th>
                  <th className="text-center pb-3 font-medium text-muted-foreground text-xs w-20">In-App</th>
                  <th className="text-center pb-3 font-medium text-muted-foreground text-xs w-20">Email</th>
                </tr></thead>
                <tbody>
                  {notifTypes.map(n => (
                    <tr key={n} className="border-b border-border/30 last:border-0">
                      <td className="py-3 text-foreground">{n}</td>
                      <td className="py-3 text-center"><Switch checked={notifToggles[n].app} onCheckedChange={v => setNotifToggles(t => ({ ...t, [n]: { ...t[n], app: v } }))} /></td>
                      <td className="py-3 text-center"><Switch checked={notifToggles[n].email} onCheckedChange={v => setNotifToggles(t => ({ ...t, [n]: { ...t[n], email: v } }))} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-4 mt-6">
          <Card className="bg-card border-border/50">
            <CardHeader><CardTitle className="text-base">Change Password</CardTitle></CardHeader>
            <CardContent className="space-y-3 max-w-sm">
              <div className="space-y-2"><label className="text-sm font-medium">Current password</label><Input type="password" className="bg-background" /></div>
              <div className="space-y-2"><label className="text-sm font-medium">New password</label><Input type="password" className="bg-background" /></div>
              <div className="space-y-2"><label className="text-sm font-medium">Confirm new password</label><Input type="password" className="bg-background" /></div>
              <Button onClick={() => toast.success("Password updated")} className="bg-primary text-primary-foreground">Update password</Button>
            </CardContent>
          </Card>
          <Card className="bg-card border-border/50">
            <CardHeader><CardTitle className="text-base">Two-Factor Authentication</CardTitle></CardHeader>
            <CardContent className="flex items-center justify-between">
              <div>
                <Badge variant="outline" className="text-xs mb-2">Not enabled</Badge>
                <p className="text-sm text-muted-foreground">Secure your account with an authenticator app.</p>
              </div>
              <Button variant="outline" className="gap-2" onClick={() => toast.info("2FA setup coming soon")}><Shield className="w-4 h-4" />Enable 2FA</Button>
            </CardContent>
          </Card>
          <Card className="bg-card border-border/50">
            <CardHeader><CardTitle className="text-base">Active Sessions</CardTitle></CardHeader>
            <CardContent>
              <table className="w-full text-sm">
                <thead><tr className="border-b border-border/50">
                  {["Device","Location","Last active",""].map(h => <th key={h} className="text-left pb-2 text-xs font-medium text-muted-foreground">{h}</th>)}
                </tr></thead>
                <tbody>
                  {[
                    { device: "Chrome / macOS", location: "San Francisco, CA", active: "Now (current)" },
                    { device: "Safari / iPhone", location: "San Francisco, CA", active: "4h ago" },
                    { device: "Chrome / Windows", location: "New York, NY", active: "2 days ago" },
                  ].map((s, i) => (
                    <tr key={i} className="border-b border-border/30 last:border-0">
                      <td className="py-3 font-medium text-foreground">{s.device}</td>
                      <td className="py-3 text-muted-foreground">{s.location}</td>
                      <td className="py-3 text-muted-foreground">{s.active}</td>
                      <td className="py-3">{i !== 0 && <Button size="sm" variant="ghost" className="text-destructive h-7 text-xs" onClick={() => toast.success("Session revoked")}>Revoke</Button>}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

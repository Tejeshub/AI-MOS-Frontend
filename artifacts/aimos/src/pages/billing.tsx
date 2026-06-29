import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, Download, CreditCard, Zap, Building2, Sparkles } from "lucide-react";
import { toast } from "sonner";

const plans = [
  {
    name: "Free", price: "$0", period: "/mo", features: ["100 AI content/mo", "5 image generations", "1 social account", "Basic analytics", "Community support"],
    highlight: false, cta: "Current plan",
  },
  {
    name: "Pro", price: "$79", period: "/mo", features: ["1,000 AI content/mo", "500 image generations", "50 video exports", "5 team members", "10 social accounts", "Advanced analytics", "Priority support"],
    highlight: true, cta: "Current plan",
  },
  {
    name: "Agency", price: "$249", period: "/mo", features: ["Unlimited AI content", "Unlimited images", "200 video exports", "Unlimited team members", "Unlimited social accounts", "White-label reports", "Dedicated support"],
    highlight: false, cta: "Upgrade to Agency",
  },
];

const usage = [
  { label: "AI Content", used: 847, total: 1000, color: "bg-primary" },
  { label: "Image Generations", used: 234, total: 500, color: "bg-blue-500" },
  { label: "Video Exports", used: 12, total: 50, color: "bg-violet-500" },
  { label: "Team Members", used: 3, total: 5, color: "bg-emerald-500" },
  { label: "Social Accounts", used: 4, total: 10, color: "bg-pink-500" },
];

const invoices = [
  { date: "Jun 1, 2026", desc: "AIMOS Pro — June 2026", amount: "$79.00", status: "Paid" },
  { date: "May 1, 2026", desc: "AIMOS Pro — May 2026", amount: "$79.00", status: "Paid" },
  { date: "Apr 1, 2026", desc: "AIMOS Pro — April 2026", amount: "$79.00", status: "Paid" },
  { date: "Mar 1, 2026", desc: "AIMOS Pro — March 2026", amount: "$79.00", status: "Paid" },
  { date: "Feb 1, 2026", desc: "AIMOS Pro — February 2026", amount: "$79.00", status: "Paid" },
];

export default function Billing() {
  return (
    <div className="p-8 max-w-5xl mx-auto space-y-8">
      <motion.header initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-serif font-bold text-foreground">Billing</h1>
        <p className="text-muted-foreground mt-1">Manage your plan, usage, and payment details.</p>
      </motion.header>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <Card className="bg-card border-primary/30 shadow-md shadow-primary/5">
          <CardContent className="pt-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Sparkles className="w-4 h-4 text-primary" />
                  <span className="text-sm font-semibold text-primary uppercase tracking-wide">Current Plan</span>
                </div>
                <h2 className="text-3xl font-serif font-bold text-foreground">Pro</h2>
                <p className="text-muted-foreground text-sm mt-1">$79/mo · Billed monthly · Renews July 29, 2026</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => toast.info("Redirecting to billing portal...")}>Manage Billing</Button>
                <Button className="bg-primary text-primary-foreground" onClick={() => toast.info("Upgrade flow coming soon")}>Upgrade to Agency</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
        <h2 className="text-lg font-serif font-semibold text-foreground mb-4">Plans</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {plans.map((plan, i) => (
            <Card key={plan.name} className={`bg-card ${plan.highlight ? "border-primary/50 shadow-md shadow-primary/5" : "border-border/50"}`}>
              <CardHeader>
                {plan.highlight && <Badge className="w-fit mb-2 bg-primary/20 text-primary text-xs">Current</Badge>}
                <CardTitle className="font-serif text-xl">{plan.name}</CardTitle>
                <div className="flex items-baseline gap-0.5">
                  <span className="text-3xl font-bold text-foreground">{plan.price}</span>
                  <span className="text-muted-foreground text-sm">{plan.period}</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2">
                  {plan.features.map(f => (
                    <li key={f} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button
                  className={`w-full text-sm ${plan.highlight ? "bg-secondary text-muted-foreground cursor-default" : plan.name === "Agency" ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground cursor-default"}`}
                  disabled={plan.highlight || plan.name === "Free"}
                  onClick={() => plan.name === "Agency" && toast.info("Upgrade flow coming soon")}
                >{plan.cta}</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <h2 className="text-lg font-serif font-semibold text-foreground mb-4">Usage This Month</h2>
        <Card className="bg-card border-border/50">
          <CardContent className="pt-6 space-y-5">
            {usage.map((u, i) => (
              <motion.div key={u.label} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.05 }}>
                <div className="flex justify-between items-baseline mb-2">
                  <span className="text-sm font-medium text-foreground">{u.label}</span>
                  <span className="text-sm text-muted-foreground">{u.used.toLocaleString()} <span className="text-muted-foreground/50">/</span> {u.total.toLocaleString()}</span>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <motion.div
                    className={`h-full rounded-full ${u.color}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${(u.used / u.total) * 100}%` }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 + i * 0.05 }}
                  />
                </div>
              </motion.div>
            ))}
          </CardContent>
        </Card>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
          <h2 className="text-lg font-serif font-semibold text-foreground mb-4">Payment Method</h2>
          <Card className="bg-card border-border/50">
            <CardContent className="pt-5">
              <div className="flex items-center gap-4">
                <div className="w-12 h-8 rounded-md bg-secondary flex items-center justify-center">
                  <CreditCard className="w-5 h-5 text-muted-foreground" />
                </div>
                <div>
                  <p className="font-medium text-foreground text-sm">•••• •••• •••• 4242</p>
                  <p className="text-xs text-muted-foreground">Expires 12/28</p>
                </div>
                <Button variant="outline" size="sm" className="ml-auto" onClick={() => toast.info("Update payment method")}>Update</Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <h2 className="text-lg font-serif font-semibold text-foreground mb-4">Billing History</h2>
          <Card className="bg-card border-border/50">
            <CardContent className="pt-4 divide-y divide-border/30">
              {invoices.map((inv, i) => (
                <div key={i} className="flex items-center justify-between py-2.5">
                  <div>
                    <p className="text-sm font-medium text-foreground">{inv.desc}</p>
                    <p className="text-xs text-muted-foreground">{inv.date}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold text-foreground">{inv.amount}</span>
                    <Badge className="text-xs bg-emerald-500/20 text-emerald-400">{inv.status}</Badge>
                    <Button size="icon" variant="ghost" className="w-7 h-7" onClick={() => toast.info("Downloading invoice...")}><Download className="w-3.5 h-3.5" /></Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}

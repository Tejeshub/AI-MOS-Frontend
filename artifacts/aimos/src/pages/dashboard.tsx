import { motion } from "framer-motion";
import { dashboardMetrics, upcomingPosts, leads } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowUpRight, ArrowDownRight, TrendingUp, Calendar, Zap, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Dashboard() {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <header className="flex items-end justify-between">
        <div>
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-serif font-bold text-foreground mb-2"
          >
            Good morning, Aiko.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground font-medium"
          >
            Here's what your AI marketing team is working on today.
          </motion.p>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {dashboardMetrics.map((metric, i) => (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 + 0.2 }}
          >
            <Card className="bg-card border-border/50 shadow-sm overflow-hidden group">
              <CardContent className="p-6">
                <p className="text-sm font-medium text-muted-foreground mb-3">{metric.label}</p>
                <div className="flex items-baseline justify-between">
                  <h3 className="text-3xl font-serif font-semibold">{metric.value}</h3>
                  <div className={`flex items-center text-sm font-semibold ${metric.trend === 'up' ? 'text-emerald-500' : 'text-rose-500'}`}>
                    {metric.trend === 'up' ? <ArrowUpRight className="w-4 h-4 mr-1" /> : <ArrowDownRight className="w-4 h-4 mr-1" />}
                    {Math.abs(metric.delta)}%
                  </div>
                </div>
              </CardContent>
              <div className="h-1 w-full bg-secondary/50">
                <div className="h-full bg-primary/20 w-3/4 group-hover:bg-primary transition-colors"></div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="lg:col-span-2"
        >
          <Card className="h-full bg-card border-border/50">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg font-serif font-semibold">Campaign Performance</CardTitle>
              <Button variant="outline" size="sm" className="h-8">View full report</Button>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] w-full flex items-center justify-center border border-dashed border-border/50 rounded-lg bg-secondary/20 mt-4 text-muted-foreground text-sm">
                Chart Area (Recharts)
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card className="h-full bg-card border-border/50">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg font-serif font-semibold flex items-center">
                <Zap className="w-5 h-5 mr-2 text-primary" />
                AI Recommendations
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { title: "Generate followup content for Q2 Launch", urgency: "high" },
                { title: "Engage with 3 new high-intent leads", urgency: "high" },
                { title: "Review tomorrow's scheduled posts", urgency: "medium" }
              ].map((rec, i) => (
                <div key={i} className="flex items-start gap-3 p-3 rounded-lg border border-border/50 bg-secondary/30 hover:bg-secondary/60 transition-colors cursor-pointer">
                  <div className={`w-1.5 h-1.5 rounded-full mt-2 shrink-0 ${rec.urgency === 'high' ? 'bg-primary' : 'bg-muted-foreground'}`} />
                  <div>
                    <p className="text-sm font-medium leading-tight mb-1">{rec.title}</p>
                    <p className="text-xs text-muted-foreground">Click to take action</p>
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

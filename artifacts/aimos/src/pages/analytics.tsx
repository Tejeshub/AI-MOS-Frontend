import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar as CalendarIcon, Download, LineChart as LineChartIcon, BarChart as BarChartIcon, PieChart, TrendingUp, Users, Eye, MousePointerClick, Heart } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from "recharts";

const performanceData = [
  { date: "Jan 01", reach: 4000, engagement: 240, clicks: 120 },
  { date: "Jan 05", reach: 5200, engagement: 310, clicks: 145 },
  { date: "Jan 10", reach: 4800, engagement: 280, clicks: 130 },
  { date: "Jan 15", reach: 6100, engagement: 420, clicks: 190 },
  { date: "Jan 20", reach: 5800, engagement: 380, clicks: 175 },
  { date: "Jan 25", reach: 7200, engagement: 510, clicks: 220 },
  { date: "Jan 30", reach: 8400, engagement: 640, clicks: 290 },
];

const platformData = [
  { name: "LinkedIn", reach: 45000, engagement: 3200 },
  { name: "X", reach: 28000, engagement: 1800 },
  { name: "Instagram", reach: 15000, engagement: 1200 },
];

export default function Analytics() {
  const [metric, setMetric] = useState("reach");

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif font-bold text-foreground">Analytics</h1>
          <p className="text-muted-foreground mt-1">Track your marketing performance across all channels.</p>
        </div>
        <div className="flex items-center gap-3">
          <Select defaultValue="30d">
            <SelectTrigger className="w-36 bg-card border-border/50">
              <SelectValue placeholder="Date Range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
              <SelectItem value="ytd">Year to date</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" className="border-border/50 bg-card">
            <Download className="w-4 h-4 mr-2" /> Export
          </Button>
        </div>
      </header>

      {/* KPI Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {[
          { label: "Total Reach", value: "88.4K", icon: Eye, change: "+14.2%" },
          { label: "Impressions", value: "142.1K", icon: BarChartIcon, change: "+8.1%" },
          { label: "Avg Engagement", value: "4.8%", icon: Heart, change: "+1.2%" },
          { label: "Follower Growth", value: "1,240", icon: Users, change: "+24.5%" },
          { label: "Clicks", value: "3,842", icon: MousePointerClick, change: "+5.4%" },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className="bg-card border-border/50">
              <CardContent className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-sm font-medium text-muted-foreground">{stat.label}</span>
                  <div className="p-2 bg-secondary/50 rounded-md">
                    <stat.icon className="w-4 h-4 text-primary" />
                  </div>
                </div>
                <div className="text-2xl font-serif font-bold">{stat.value}</div>
                <div className="text-xs font-semibold text-emerald-500 mt-1">{stat.change}</div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Main Chart */}
      <Card className="bg-card border-border/50">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <div>
            <CardTitle className="text-lg font-serif">Growth Trends</CardTitle>
            <CardDescription>Performance over time</CardDescription>
          </div>
          <Select value={metric} onValueChange={setMetric}>
            <SelectTrigger className="w-40 border-border/50">
              <SelectValue placeholder="Metric" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="reach">Reach</SelectItem>
              <SelectItem value="engagement">Engagement</SelectItem>
              <SelectItem value="clicks">Clicks</SelectItem>
            </SelectContent>
          </Select>
        </CardHeader>
        <CardContent>
          <div className="h-[350px] w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={performanceData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border)/0.5)" />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} />
                <Tooltip
                  contentStyle={{ backgroundColor: "hsl(var(--card))", borderColor: "hsl(var(--border))", borderRadius: "8px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}
                  itemStyle={{ color: "hsl(var(--foreground))" }}
                />
                <Line
                  type="monotone"
                  dataKey={metric}
                  stroke="hsl(var(--primary))"
                  strokeWidth={3}
                  dot={{ r: 4, fill: "hsl(var(--card))", strokeWidth: 2 }}
                  activeDot={{ r: 6, fill: "hsl(var(--primary))" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-card border-border/50">
          <CardHeader>
            <CardTitle className="text-lg font-serif">Platform Comparison</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={platformData} layout="vertical" margin={{ top: 0, right: 0, left: 10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="hsl(var(--border)/0.5)" />
                  <XAxis type="number" axisLine={false} tickLine={false} tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} />
                  <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fill: "hsl(var(--foreground))", fontSize: 13, fontWeight: 500 }} />
                  <Tooltip
                    cursor={{ fill: "hsl(var(--secondary)/0.5)" }}
                    contentStyle={{ backgroundColor: "hsl(var(--card))", borderColor: "hsl(var(--border))", borderRadius: "8px" }}
                  />
                  <Legend iconType="circle" />
                  <Bar dataKey="reach" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} barSize={16} />
                  <Bar dataKey="engagement" fill="hsl(var(--chart-2))" radius={[0, 4, 4, 0]} barSize={16} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <h3 className="text-lg font-serif font-semibold">AI Insights</h3>
          {[
            "LinkedIn is generating 60% of your high-intent leads, but receives only 30% of your content. Consider reallocating effort.",
            "Posts published between 9AM and 11AM on Tuesdays see a 45% bump in average engagement.",
            "Your audience is resonating highly with 'behind-the-scenes' content. Generate a new campaign around this."
          ].map((insight, i) => (
            <div key={i} className="p-4 rounded-xl border border-primary/20 bg-primary/5 flex items-start gap-3">
              <div className="p-2 bg-primary/10 rounded-full shrink-0">
                <TrendingUp className="w-4 h-4 text-primary" />
              </div>
              <p className="text-sm font-medium leading-relaxed">{insight}</p>
            </div>
          ))}
          <Button variant="outline" className="w-full mt-2 border-primary/50 text-primary hover:bg-primary/10">
            Generate strategic adjustment
          </Button>
        </div>
      </div>
    </div>
  );
}

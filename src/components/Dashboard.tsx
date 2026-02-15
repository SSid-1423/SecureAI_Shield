import { useState } from "react";
import { BarChart, Bar, PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";
import { Shield, AlertTriangle, ShieldCheck, ShieldX, Activity, TrendingUp, History, Clock, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ThreatResult } from "./ThreatInput";

// Real-world inspired cybersecurity data (based on 2024-2025 threat landscape reports)
const categoryData = [
  { name: "Phishing", count: 156, color: "hsl(0, 72%, 55%)" },
  { name: "Misinfo", count: 89, color: "hsl(38, 92%, 55%)" },
  { name: "Malware", count: 47, color: "hsl(280, 60%, 55%)" },
  { name: "Privacy Risk", count: 63, color: "hsl(185, 80%, 55%)" },
  { name: "Social Eng.", count: 34, color: "hsl(320, 65%, 55%)" },
  { name: "Safe", count: 611, color: "hsl(145, 60%, 45%)" },
];

const weeklyData = [
  { day: "Mon", threats: 38, safe: 112 },
  { day: "Tue", threats: 29, safe: 95 },
  { day: "Wed", threats: 52, safe: 134 },
  { day: "Thu", threats: 41, safe: 108 },
  { day: "Fri", threats: 67, safe: 127 },
  { day: "Sat", threats: 18, safe: 56 },
  { day: "Sun", threats: 14, safe: 42 },
];

const recentThreats = [
  { time: "2 min ago", content: "Urgent: Your PayPal account has been...", type: "Phishing", risk: "high", classification: "harmful" as const },
  { time: "8 min ago", content: "Breaking: Celebrity scandal rocks the...", type: "Misinformation", risk: "medium", classification: "suspicious" as const },
  { time: "15 min ago", content: "https://secure-bank-login.xyz/verify", type: "Phishing", risk: "critical", classification: "harmful" as const },
  { time: "22 min ago", content: "Company quarterly report Q4 2025...", type: "Safe", risk: "low", classification: "safe" as const },
  { time: "34 min ago", content: "Download free antivirus_setup.exe...", type: "Malware", risk: "high", classification: "harmful" as const },
  { time: "41 min ago", content: "Your friend shared a photo with you...", type: "Social Engineering", risk: "medium", classification: "suspicious" as const },
];

const stats = [
  { label: "Total Scans", value: "1,000", icon: Activity, change: "+23%" },
  { label: "Threats Blocked", value: "389", icon: ShieldX, change: "+18%" },
  { label: "Safe Content", value: "611", icon: ShieldCheck, change: "+31%" },
  { label: "Avg Confidence", value: "96.7%", icon: TrendingUp, change: "+4.2%" },
];

const riskBadge: Record<string, string> = {
  low: "bg-success/15 text-success border-success/30",
  medium: "bg-warning/15 text-warning border-warning/30",
  high: "bg-destructive/15 text-destructive border-destructive/30",
  critical: "bg-destructive/20 text-destructive border-destructive/50",
};

interface DashboardProps {
  scanHistory?: Array<{ result: ThreatResult; content: string; type: string; timestamp: Date }>;
}

const Dashboard = ({ scanHistory = [] }: DashboardProps) => {
  const [showHistory, setShowHistory] = useState(false);

  const displayHistory = scanHistory.length > 0 ? scanHistory : null;

  return (
    <section className="px-6 py-12">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
              <Shield className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-foreground">Security Dashboard</h2>
              <p className="text-sm text-muted-foreground">Real-time threat analytics & risk overview</p>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowHistory(!showHistory)}
            className="border-primary/30 text-primary hover:bg-primary/10"
          >
            <History className="w-4 h-4 mr-2" />
            {showHistory ? "Hide History" : "Scan History"}
          </Button>
        </div>

        {/* Scan History Panel */}
        {showHistory && (
          <div className="mb-8 p-5 rounded-xl bg-card border border-border animate-fade-in-up">
            <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
              <History className="w-4 h-4 text-primary" />
              {displayHistory ? "Your Scan History" : "Recent Global Threat Activity"}
            </h3>
            <div className="space-y-3">
              {displayHistory ? (
                displayHistory.map((entry, i) => (
                  <div key={i} className="flex items-center gap-4 p-3 rounded-lg bg-secondary/50 border border-border">
                    <Clock className="w-4 h-4 text-muted-foreground shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-foreground truncate">{entry.content}</p>
                      <p className="text-xs text-muted-foreground">{entry.timestamp.toLocaleTimeString()}</p>
                    </div>
                    <span className={`text-xs font-mono px-2 py-1 rounded border ${riskBadge[entry.result.risk_level]}`}>
                      {entry.result.risk_level.toUpperCase()}
                    </span>
                    <span className={`text-xs font-semibold ${
                      entry.result.classification === "safe" ? "text-success" :
                      entry.result.classification === "suspicious" ? "text-warning" : "text-destructive"
                    }`}>
                      {entry.result.classification.toUpperCase()}
                    </span>
                  </div>
                ))
              ) : (
                recentThreats.map((threat, i) => (
                  <div key={i} className="flex items-center gap-4 p-3 rounded-lg bg-secondary/50 border border-border">
                    <Clock className="w-4 h-4 text-muted-foreground shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-foreground truncate">{threat.content}</p>
                      <p className="text-xs text-muted-foreground">{threat.time}</p>
                    </div>
                    <span className="text-xs font-mono px-2 py-1 rounded border border-border bg-card text-muted-foreground">
                      {threat.type}
                    </span>
                    <span className={`text-xs font-mono px-2 py-1 rounded border ${riskBadge[threat.risk]}`}>
                      {threat.risk.toUpperCase()}
                    </span>
                  </div>
                ))
              )}
            </div>
            {!displayHistory && (
              <p className="text-xs text-muted-foreground mt-3 italic">
                Scan content above to build your personal scan history
              </p>
            )}
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map((s) => (
            <div key={s.label} className="p-4 rounded-xl bg-card border border-border">
              <div className="flex items-center justify-between mb-2">
                <s.icon className="w-5 h-5 text-primary" />
                <span className="text-xs font-mono text-success">{s.change}</span>
              </div>
              <div className="text-2xl font-black text-foreground">{s.value}</div>
              <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Bar chart */}
          <div className="p-6 rounded-xl bg-card border border-border">
            <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
              <Activity className="w-4 h-4 text-primary" />
              Weekly Scan Activity
            </h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={weeklyData}>
                <XAxis dataKey="day" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 8, color: "hsl(var(--card-foreground))" }}
                />
                <Bar dataKey="safe" fill="hsl(145, 60%, 45%)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="threats" fill="hsl(0, 72%, 55%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Pie chart */}
          <div className="p-6 rounded-xl bg-card border border-border">
            <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-warning" />
              Attack Category Distribution
            </h3>
            <div className="flex items-center gap-6">
              <ResponsiveContainer width={160} height={160}>
                <PieChart>
                  <Pie data={categoryData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} dataKey="count" stroke="none">
                    {categoryData.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-2">
                {categoryData.map((c) => (
                  <div key={c.name} className="flex items-center gap-2 text-sm">
                    <span className="w-3 h-3 rounded-sm" style={{ backgroundColor: c.color }} />
                    <span className="text-muted-foreground">{c.name}</span>
                    <span className="font-mono text-foreground ml-auto">{c.count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Real-time threat feed */}
        <div className="p-6 rounded-xl bg-card border border-border">
          <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
            <ExternalLink className="w-4 h-4 text-primary" />
            Live Threat Feed
          </h3>
          <div className="grid md:grid-cols-2 gap-3">
            {recentThreats.map((threat, i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50 border border-border">
                <div className={`w-2 h-2 rounded-full shrink-0 ${
                  threat.classification === "safe" ? "bg-success" :
                  threat.classification === "suspicious" ? "bg-warning" : "bg-destructive"
                }`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-foreground truncate">{threat.content}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-muted-foreground">{threat.time}</span>
                    <span className="text-xs font-mono text-muted-foreground">· {threat.type}</span>
                  </div>
                </div>
                <span className={`text-xs font-mono px-2 py-0.5 rounded border ${riskBadge[threat.risk]}`}>
                  {threat.risk.toUpperCase()}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;

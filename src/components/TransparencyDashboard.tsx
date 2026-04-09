import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, CheckCircle, Shield, Activity, TrendingUp, TrendingDown } from "lucide-react";
import { TRANSPARENCY_METRICS, MONTHLY_TRENDS, QUALITY_DIMENSIONS } from "@/data/metricsData";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Legend,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts";

// Compute overall averages
const avgLatency = Math.round(TRANSPARENCY_METRICS.reduce((s, m) => s + m.responseLatency, 0) / TRANSPARENCY_METRICS.length);
const avgCompleteness = Math.round(TRANSPARENCY_METRICS.reduce((s, m) => s + m.completeness, 0) / TRANSPARENCY_METRICS.length);
const avgConformance = Math.round(TRANSPARENCY_METRICS.reduce((s, m) => s + m.specConformance, 0) / TRANSPARENCY_METRICS.length);
const avgOverall = Math.round(TRANSPARENCY_METRICS.reduce((s, m) => s + m.overallScore, 0) / TRANSPARENCY_METRICS.length);

const ICON_MAP: Record<string, React.ElementType> = {
  clock: Clock,
  "check-circle": CheckCircle,
  "shield-check": Shield,
  activity: Activity,
};

const TransparencyDashboard = () => {
  // Radar data for top 5 authorities
  const radarData = TRANSPARENCY_METRICS.slice(0, 5).map((m) => ({
    authority: m.authority,
    Completeness: m.completeness,
    Conformance: m.specConformance,
    Speed: Math.max(0, 100 - (m.responseLatency / 30) * 100), // Invert latency to speed score
  }));

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="text-center mb-10">
        <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground">
          Transparency Quality Dashboard
        </h1>
        <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
          Measuring government transparency using Software Engineering quality metrics
          (ISO/IEC 25010 model applied to RTI responses)
        </p>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {[
          { label: "Avg Response Latency", value: `${avgLatency} days`, benchmark: "≤30 days", icon: Clock, trend: "down", good: avgLatency <= 30 },
          { label: "Avg Completeness", value: `${avgCompleteness}%`, benchmark: "Target: 100%", icon: CheckCircle, trend: "up", good: avgCompleteness >= 70 },
          { label: "Spec Conformance", value: `${avgConformance}%`, benchmark: "Act 2005", icon: Shield, trend: "up", good: avgConformance >= 70 },
          { label: "Overall Quality Score", value: `${avgOverall}/100`, benchmark: "Composite", icon: Activity, trend: "up", good: avgOverall >= 70 },
        ].map((kpi, i) => {
          const Icon = kpi.icon;
          return (
            <Card key={i} className="p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                {kpi.trend === "up" ? (
                  <TrendingUp className={`w-4 h-4 ${kpi.good ? "text-success" : "text-warning"}`} />
                ) : (
                  <TrendingDown className={`w-4 h-4 ${kpi.good ? "text-success" : "text-destructive"}`} />
                )}
              </div>
              <p className="text-2xl font-display font-bold text-foreground">{kpi.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{kpi.label}</p>
              <Badge variant="secondary" className="mt-2 text-xs">{kpi.benchmark}</Badge>
            </Card>
          );
        })}
      </div>

      {/* SE Quality Dimensions */}
      <div className="mb-10">
        <h2 className="font-display text-xl font-semibold text-foreground mb-4">
          SE Quality → RTI Transparency Mapping
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {QUALITY_DIMENSIONS.map((qd, i) => {
            const Icon = ICON_MAP[qd.icon] || Activity;
            return (
              <Card key={i} className="p-5">
                <Icon className="w-5 h-5 text-primary mb-3" />
                <p className="font-semibold text-foreground text-sm">{qd.seDimension}</p>
                <p className="text-xs text-muted-foreground mt-1">{qd.rtiMapping}</p>
                <p className="text-xs text-primary mt-2 font-medium">{qd.benchmark}</p>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
        {/* Bar chart: Authority scores */}
        <Card className="p-6">
          <h3 className="font-display font-semibold text-foreground mb-4">
            Authority-wise Quality Scores
          </h3>
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={TRANSPARENCY_METRICS} margin={{ top: 5, right: 20, bottom: 60, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="authority" tick={{ fontSize: 11 }} angle={-35} textAnchor="end" />
              <YAxis domain={[0, 100]} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                }}
              />
              <Legend />
              <Bar dataKey="completeness" name="Completeness %" fill="hsl(210, 78%, 42%)" radius={[4, 4, 0, 0]} />
              <Bar dataKey="specConformance" name="Conformance %" fill="hsl(168, 50%, 42%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Line chart: Monthly trends */}
        <Card className="p-6">
          <h3 className="font-display font-semibold text-foreground mb-4">
            Monthly Quality Trends
          </h3>
          <ResponsiveContainer width="100%" height={320}>
            <LineChart data={MONTHLY_TRENDS} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} />
              <YAxis domain={[0, 100]} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                }}
              />
              <Legend />
              <Line type="monotone" dataKey="avgCompleteness" name="Completeness" stroke="hsl(210, 78%, 42%)" strokeWidth={2} />
              <Line type="monotone" dataKey="avgConformance" name="Conformance" stroke="hsl(168, 50%, 42%)" strokeWidth={2} />
              <Line type="monotone" dataKey="avgLatency" name="Latency (days)" stroke="hsl(32, 90%, 55%)" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Radar + Latency bar */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
        <Card className="p-6">
          <h3 className="font-display font-semibold text-foreground mb-4">
            Multi-dimensional Quality Radar (Top 5)
          </h3>
          <ResponsiveContainer width="100%" height={320}>
            <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
              <PolarGrid stroke="hsl(var(--border))" />
              <PolarAngleAxis dataKey="authority" tick={{ fontSize: 11 }} />
              <PolarRadiusAxis domain={[0, 100]} />
              <Radar name="Completeness" dataKey="Completeness" stroke="hsl(210, 78%, 42%)" fill="hsl(210, 78%, 42%)" fillOpacity={0.2} />
              <Radar name="Conformance" dataKey="Conformance" stroke="hsl(168, 50%, 42%)" fill="hsl(168, 50%, 42%)" fillOpacity={0.2} />
              <Radar name="Speed" dataKey="Speed" stroke="hsl(32, 90%, 55%)" fill="hsl(32, 90%, 55%)" fillOpacity={0.2} />
              <Legend />
            </RadarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6">
          <h3 className="font-display font-semibold text-foreground mb-4">
            Response Latency by Authority (days)
          </h3>
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={TRANSPARENCY_METRICS} layout="vertical" margin={{ top: 5, right: 20, bottom: 5, left: 80 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis type="number" domain={[0, 35]} />
              <YAxis type="category" dataKey="authority" tick={{ fontSize: 11 }} width={80} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                }}
              />
              <Bar dataKey="responseLatency" name="Response Days" fill="hsl(32, 90%, 55%)" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
          <p className="text-xs text-muted-foreground mt-3">
            Red line at 30 days = RTI Act Section 7(1) deadline
          </p>
        </Card>
      </div>

      {/* Authority ranking table */}
      <Card className="p-6">
        <h3 className="font-display font-semibold text-foreground mb-4">
          Authority Transparency Ranking (Response Quality Score)
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Rank</th>
                <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Authority</th>
                <th className="text-center py-3 px-4 font-semibold text-muted-foreground">Latency (d)</th>
                <th className="text-center py-3 px-4 font-semibold text-muted-foreground">Completeness</th>
                <th className="text-center py-3 px-4 font-semibold text-muted-foreground">Conformance</th>
                <th className="text-center py-3 px-4 font-semibold text-muted-foreground">Quality Score</th>
              </tr>
            </thead>
            <tbody>
              {[...TRANSPARENCY_METRICS]
                .sort((a, b) => b.overallScore - a.overallScore)
                .map((m, i) => (
                  <tr key={i} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                    <td className="py-3 px-4 font-display font-bold text-foreground">#{i + 1}</td>
                    <td className="py-3 px-4 text-foreground">{m.authority}</td>
                    <td className="py-3 px-4 text-center">
                      <Badge variant={m.responseLatency <= 25 ? "default" : "secondary"}>
                        {m.responseLatency}d
                      </Badge>
                    </td>
                    <td className="py-3 px-4 text-center">{m.completeness}%</td>
                    <td className="py-3 px-4 text-center">{m.specConformance}%</td>
                    <td className="py-3 px-4 text-center">
                      <span className={`font-display font-bold ${m.overallScore >= 75 ? "text-success" : m.overallScore >= 65 ? "text-warning" : "text-destructive"}`}>
                        {m.overallScore}
                      </span>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default TransparencyDashboard;

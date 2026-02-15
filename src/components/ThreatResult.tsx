import { ShieldCheck, ShieldAlert, ShieldX, AlertTriangle, CheckCircle, Info } from "lucide-react";
import type { ThreatResult as ThreatResultType } from "./ThreatInput";

interface Props {
  result: ThreatResultType;
}

const classificationConfig = {
  safe: {
    icon: ShieldCheck,
    color: "text-success",
    bg: "bg-success/10 border-success/30",
    label: "Safe",
  },
  suspicious: {
    icon: ShieldAlert,
    color: "text-warning",
    bg: "bg-warning/10 border-warning/30",
    label: "Suspicious",
  },
  harmful: {
    icon: ShieldX,
    color: "text-destructive",
    bg: "bg-destructive/10 border-destructive/30",
    label: "Harmful",
  },
};

const riskColors: Record<string, string> = {
  low: "text-success",
  medium: "text-warning",
  high: "text-destructive",
  critical: "text-destructive",
};

const ThreatResultCard = ({ result }: Props) => {
  const config = classificationConfig[result.classification];
  const Icon = config.icon;

  return (
    <section className="px-6 py-8">
      <div className="max-w-3xl mx-auto animate-fade-in-up">
        {/* Header */}
        <div className={`flex items-center gap-4 p-5 rounded-xl border ${config.bg}`}>
          <Icon className={`w-10 h-10 ${config.color}`} />
          <div className="flex-1">
            <div className="flex items-center gap-3">
              <span className={`text-2xl font-black ${config.color}`}>{config.label}</span>
              <span className="text-xs font-mono px-2 py-1 rounded bg-card border border-border text-muted-foreground">
                {result.threat_type.replace("_", " ").toUpperCase()}
              </span>
            </div>
            <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
              <span>Confidence: <strong className="text-foreground">{result.confidence}%</strong></span>
              <span>Risk: <strong className={riskColors[result.risk_level]}>{result.risk_level.toUpperCase()}</strong></span>
            </div>
          </div>
          {/* Confidence ring */}
          <div className="relative w-16 h-16">
            <svg className="w-16 h-16 -rotate-90" viewBox="0 0 64 64">
              <circle cx="32" cy="32" r="28" fill="none" stroke="hsl(var(--border))" strokeWidth="4" />
              <circle
                cx="32" cy="32" r="28" fill="none"
                stroke="currentColor"
                strokeWidth="4"
                strokeDasharray={`${(result.confidence / 100) * 175.9} 175.9`}
                className={config.color}
                strokeLinecap="round"
              />
            </svg>
            <span className={`absolute inset-0 flex items-center justify-center text-sm font-bold ${config.color}`}>
              {result.confidence}
            </span>
          </div>
        </div>

        {/* Explanation */}
        <div className="mt-4 p-5 rounded-xl bg-card border border-border">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-primary mt-0.5 shrink-0" />
            <div>
              <h3 className="font-semibold text-foreground mb-2">AI Analysis</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{result.explanation}</p>
            </div>
          </div>
        </div>

        {/* Indicators & Recommendations */}
        <div className="grid md:grid-cols-2 gap-4 mt-4">
          {result.indicators.length > 0 && (
            <div className="p-5 rounded-xl bg-card border border-border">
              <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-warning" />
                Threat Indicators
              </h3>
              <ul className="space-y-2">
                {result.indicators.map((ind, i) => (
                  <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-warning mt-1.5 shrink-0" />
                    {ind}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {result.recommendations.length > 0 && (
            <div className="p-5 rounded-xl bg-card border border-border">
              <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-success" />
                Recommendations
              </h3>
              <ul className="space-y-2">
                {result.recommendations.map((rec, i) => (
                  <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-success mt-1.5 shrink-0" />
                    {rec}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ThreatResultCard;

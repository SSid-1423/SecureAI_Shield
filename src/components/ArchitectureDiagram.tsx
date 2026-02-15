import { Shield, ArrowRight, Brain, Eye, BarChart3, Lock, Server, Globe, FileText, Mail, Link } from "lucide-react";

const ArchitectureDiagram = () => {
  return (
    <section className="px-6 py-16">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-black text-foreground mb-3">System Architecture</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            End-to-end threat analysis pipeline from user input to AI-powered classification
          </p>
        </div>

        {/* Main Pipeline */}
        <div className="relative p-8 rounded-2xl bg-card border border-border mb-8">
          <div className="grid grid-cols-1 md:grid-cols-7 gap-4 items-center">
            {/* Input Layer */}
            <div className="md:col-span-2 p-5 rounded-xl border border-primary/30 bg-primary/5">
              <div className="flex items-center gap-2 mb-3">
                <Globe className="w-5 h-5 text-primary" />
                <h3 className="font-bold text-foreground text-sm">Input Layer</h3>
              </div>
              <div className="space-y-2">
                {[
                  { icon: FileText, label: "Text / News" },
                  { icon: Mail, label: "Email Content" },
                  { icon: Link, label: "URL Analysis" },
                ].map(item => (
                  <div key={item.label} className="flex items-center gap-2 text-xs text-muted-foreground">
                    <item.icon className="w-3 h-3 text-primary" />
                    {item.label}
                  </div>
                ))}
              </div>
            </div>

            {/* Arrow */}
            <div className="hidden md:flex justify-center">
              <ArrowRight className="w-6 h-6 text-primary animate-pulse" />
            </div>

            {/* AI Processing */}
            <div className="md:col-span-2 p-5 rounded-xl border border-warning/30 bg-warning/5">
              <div className="flex items-center gap-2 mb-3">
                <Brain className="w-5 h-5 text-warning" />
                <h3 className="font-bold text-foreground text-sm">AI Engine</h3>
              </div>
              <div className="space-y-2 text-xs text-muted-foreground">
                <p>• Gemini 3 Flash NLP Model</p>
                <p>• Structured Tool Calling</p>
                <p>• Multi-threat Classification</p>
                <p>• Confidence Scoring</p>
              </div>
            </div>

            {/* Arrow */}
            <div className="hidden md:flex justify-center">
              <ArrowRight className="w-6 h-6 text-primary animate-pulse" />
            </div>

            {/* Output Layer */}
            <div className="p-5 rounded-xl border border-success/30 bg-success/5">
              <div className="flex items-center gap-2 mb-3">
                <Eye className="w-5 h-5 text-success" />
                <h3 className="font-bold text-foreground text-sm">Output</h3>
              </div>
              <div className="space-y-2 text-xs text-muted-foreground">
                <p>• Risk Classification</p>
                <p>• AI Explanation</p>
                <p>• Threat Indicators</p>
                <p>• Recommendations</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tech Stack Details */}
        <div className="grid md:grid-cols-4 gap-4">
          {[
            { icon: Globe, title: "Frontend", items: ["React 18 + TypeScript", "Tailwind CSS", "Recharts", "Vite"], color: "border-primary/30 bg-primary/5" },
            { icon: Server, title: "Backend", items: ["Edge Functions", "Deno Runtime", "REST API", "CORS Middleware"], color: "border-warning/30 bg-warning/5" },
            { icon: Brain, title: "AI / ML", items: ["Gemini 3 Flash", "NLP Classification", "Tool Calling", "Structured Output"], color: "border-accent/30 bg-accent/5" },
            { icon: Lock, title: "Security", items: ["Zero Data Retention", "TLS 1.3 Encryption", "No User Tracking", "GDPR Compliant"], color: "border-success/30 bg-success/5" },
          ].map(stack => (
            <div key={stack.title} className={`p-5 rounded-xl border ${stack.color}`}>
              <div className="flex items-center gap-2 mb-3">
                <stack.icon className="w-5 h-5 text-foreground" />
                <h4 className="font-bold text-foreground text-sm">{stack.title}</h4>
              </div>
              <ul className="space-y-1.5">
                {stack.items.map(item => (
                  <li key={item} className="text-xs text-muted-foreground flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-muted-foreground" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ArchitectureDiagram;

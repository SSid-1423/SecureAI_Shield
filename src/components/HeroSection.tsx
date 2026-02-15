import { Shield, Zap, Eye } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden py-20 px-6">
      {/* Grid background */}
      <div className="absolute inset-0 grid-bg opacity-50" />
      
      {/* Glow orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px]" />

      <div className="relative max-w-5xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 mb-8 animate-fade-in-up">
          <Shield className="w-4 h-4 text-primary" />
          <span className="text-sm font-mono text-primary">AMD Slingshot · AI + Cybersecurity</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <span className="text-foreground">Secure</span>
          <span className="text-primary text-glow">AI</span>
          <span className="text-foreground"> Shield</span>
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          AI-powered threat detection against phishing, misinformation, malware, and privacy risks. 
          Analyze any content instantly with advanced NLP classification.
        </p>

        <div className="flex flex-wrap justify-center gap-6 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          {[
            { icon: Shield, label: "Threat Detection", desc: "Real-time scanning" },
            { icon: Zap, label: "AI Classification", desc: "NLP-powered analysis" },
            { icon: Eye, label: "Privacy First", desc: "Zero data retention" },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-3 px-5 py-3 rounded-lg bg-card border border-border">
              <item.icon className="w-5 h-5 text-primary" />
              <div className="text-left">
                <div className="text-sm font-semibold text-foreground">{item.label}</div>
                <div className="text-xs text-muted-foreground">{item.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

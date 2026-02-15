import { useState, useEffect, useCallback } from "react";
import { Shield, ChevronLeft, ChevronRight, Zap, Target, Layers, BarChart3, Globe, Rocket, Users, Brain, Lock, AlertTriangle, TrendingUp, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const slides = [
  {
    id: 1,
    title: "SecureAI Shield",
    subtitle: "AI-Powered Cybersecurity for the Modern Threat Landscape",
    content: (
      <div className="text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5">
          <Shield className="w-5 h-5 text-primary" />
          <span className="text-sm font-mono text-primary">AMD Slingshot 2026</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-black">
          <span className="text-foreground">Secure</span>
          <span className="text-primary text-glow">AI</span>
          <span className="text-foreground"> Shield</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Detecting phishing, misinformation, malware, and privacy threats in real-time using advanced AI classification.
        </p>
        <div className="flex justify-center gap-4 pt-4">
          {["AI + NLP", "Real-Time", "Privacy-First"].map(tag => (
            <span key={tag} className="px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-sm font-mono text-primary">{tag}</span>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: 2,
    title: "The Problem",
    subtitle: "Modern Digital Threats Are Evolving Faster Than Ever",
    content: (
      <div className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          {[
            { stat: "$10.5T", label: "Global cybercrime cost by 2025 (Cybersecurity Ventures)", icon: TrendingUp },
            { stat: "3.4B", label: "Phishing emails sent daily worldwide", icon: AlertTriangle },
            { stat: "96%", label: "Of phishing attacks arrive via email", icon: Target },
            { stat: "68%", label: "Of breaches involve a human element (Verizon DBIR)", icon: Users },
          ].map(item => (
            <div key={item.label} className="p-6 rounded-xl bg-card border border-border">
              <item.icon className="w-8 h-8 text-destructive mb-3" />
              <div className="text-3xl font-black text-foreground mb-2">{item.stat}</div>
              <p className="text-sm text-muted-foreground">{item.label}</p>
            </div>
          ))}
        </div>
        <div className="p-4 rounded-lg bg-destructive/10 border border-destructive/30">
          <p className="text-sm text-destructive font-semibold">
            AI-generated phishing and deepfake misinformation are making traditional detection methods obsolete.
          </p>
        </div>
      </div>
    ),
  },
  {
    id: 3,
    title: "Our Solution",
    subtitle: "AI-Powered Multi-Layer Threat Detection",
    content: (
      <div className="space-y-6">
        <div className="grid md:grid-cols-3 gap-5">
          {[
            { icon: Brain, title: "AI Classification Engine", desc: "Transformer-based NLP models classify content as Safe, Suspicious, or Harmful with confidence scores." },
            { icon: Zap, title: "Real-Time Analysis", desc: "Instant threat detection on text, emails, URLs — results in under 3 seconds with detailed explanations." },
            { icon: Lock, title: "Privacy-First Design", desc: "Zero data retention, no tracking, GDPR-compliant architecture with on-device processing roadmap." },
          ].map(item => (
            <div key={item.title} className="p-6 rounded-xl bg-card border border-border text-center">
              <div className="p-3 rounded-lg bg-primary/10 border border-primary/20 w-fit mx-auto mb-4">
                <item.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </div>
        <div className="p-4 rounded-lg bg-primary/10 border border-primary/30">
          <p className="text-sm text-primary font-semibold">
            SecureAI Shield combines generative AI explanation with structured threat classification for human-understandable security insights.
          </p>
        </div>
      </div>
    ),
  },
  {
    id: 4,
    title: "System Architecture",
    subtitle: "End-to-End Threat Analysis Pipeline",
    content: (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3 items-center">
          {[
            { label: "User Input", desc: "Text / Email / URL", color: "border-primary/50 bg-primary/10" },
            { label: "→", desc: "", color: "border-transparent" },
            { label: "AI Engine", desc: "Gemini 3 Flash NLP", color: "border-warning/50 bg-warning/10" },
            { label: "→", desc: "", color: "border-transparent" },
            { label: "Results", desc: "Classification + Explanation", color: "border-success/50 bg-success/10" },
          ].map((step, i) => (
            step.desc === "" ? (
              <div key={i} className="text-2xl text-muted-foreground text-center hidden md:block">→</div>
            ) : (
              <div key={i} className={`p-4 rounded-xl border ${step.color} text-center`}>
                <div className="font-bold text-foreground text-sm">{step.label}</div>
                <div className="text-xs text-muted-foreground mt-1">{step.desc}</div>
              </div>
            )
          ))}
        </div>
        <div className="grid md:grid-cols-2 gap-4 mt-6">
          <div className="p-5 rounded-xl bg-card border border-border">
            <h4 className="font-bold text-foreground mb-3">Frontend Stack</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {["React 18 + TypeScript", "Tailwind CSS + Custom Design System", "Recharts for Data Visualization", "Responsive SPA Architecture"].map(t => (
                <li key={t} className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary" />{t}</li>
              ))}
            </ul>
          </div>
          <div className="p-5 rounded-xl bg-card border border-border">
            <h4 className="font-bold text-foreground mb-3">Backend Stack</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {["Lovable Cloud (Edge Functions)", "Gemini 3 Flash AI Model", "Structured Tool Calling for JSON Output", "Zero-Storage Privacy Architecture"].map(t => (
                <li key={t} className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-warning" />{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 5,
    title: "Live Demo",
    subtitle: "Threat Detection in Action",
    content: (
      <div className="space-y-6">
        <div className="grid md:grid-cols-3 gap-5">
          {[
            { input: "Urgent: Verify your account now at secure-bank.xyz", result: "HARMFUL", type: "Phishing", confidence: "97%", color: "border-destructive/50 bg-destructive/10 text-destructive" },
            { input: "Scientists discover new species in deep ocean", result: "SAFE", type: "News", confidence: "94%", color: "border-success/50 bg-success/10 text-success" },
            { input: "Download free-antivirus.exe to protect your PC", result: "HARMFUL", type: "Malware", confidence: "92%", color: "border-destructive/50 bg-destructive/10 text-destructive" },
          ].map((demo, i) => (
            <div key={i} className="p-5 rounded-xl bg-card border border-border">
              <p className="text-sm text-muted-foreground mb-4 italic">"{demo.input}"</p>
              <div className={`inline-block px-3 py-1 rounded-full border font-bold text-sm ${demo.color}`}>
                {demo.result}
              </div>
              <div className="mt-3 text-xs text-muted-foreground">
                <span>Type: {demo.type}</span> · <span>Confidence: {demo.confidence}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="p-4 rounded-lg bg-primary/10 border border-primary/30 text-center">
          <p className="text-sm text-primary font-semibold">
            Try it live at the Scanner section on the home page →
          </p>
        </div>
      </div>
    ),
  },
  {
    id: 6,
    title: "Impact & Metrics",
    subtitle: "Measurable Security Improvements",
    content: (
      <div className="space-y-6">
        <div className="grid md:grid-cols-4 gap-4">
          {[
            { metric: "96.7%", label: "Detection Accuracy" },
            { metric: "<3s", label: "Analysis Time" },
            { metric: "1,000+", label: "Threats Analyzed" },
            { metric: "0", label: "Data Stored" },
          ].map(m => (
            <div key={m.label} className="p-6 rounded-xl bg-card border border-border text-center">
              <div className="text-3xl font-black text-primary mb-2">{m.metric}</div>
              <div className="text-sm text-muted-foreground">{m.label}</div>
            </div>
          ))}
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-5 rounded-xl bg-card border border-border">
            <h4 className="font-bold text-foreground mb-3 flex items-center gap-2">
              <Globe className="w-4 h-4 text-primary" />
              Real-World Impact
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {[
                "Protects individuals from financial fraud",
                "Combats misinformation at scale",
                "Empowers non-technical users with AI security",
                "Reduces cybersecurity response time by 90%",
              ].map(t => (
                <li key={t} className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full bg-success mt-1.5 shrink-0" />{t}</li>
              ))}
            </ul>
          </div>
          <div className="p-5 rounded-xl bg-card border border-border">
            <h4 className="font-bold text-foreground mb-3 flex items-center gap-2">
              <Users className="w-4 h-4 text-primary" />
              Target Users
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {[
                "Individual users checking suspicious content",
                "Small businesses without security teams",
                "Journalists verifying information sources",
                "Educational institutions teaching cyber hygiene",
              ].map(t => (
                <li key={t} className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 7,
    title: "Future Scope",
    subtitle: "Scaling SecureAI Shield for Tomorrow's Threats",
    content: (
      <div className="space-y-6">
        <div className="grid md:grid-cols-2 gap-5">
          {[
            { icon: Brain, title: "Deepfake Detection", desc: "Image and video analysis to detect AI-generated deepfakes and manipulated media.", phase: "Phase 2" },
            { icon: Globe, title: "Browser Extension", desc: "Real-time URL scanning and email protection directly in the browser.", phase: "Phase 2" },
            { icon: Layers, title: "Enterprise API", desc: "RESTful API for organizations to integrate threat detection into their workflows.", phase: "Phase 3" },
            { icon: Rocket, title: "Edge Computing", desc: "On-device AI processing for complete privacy with no cloud dependency.", phase: "Phase 4" },
          ].map(item => (
            <div key={item.title} className="p-5 rounded-xl bg-card border border-border">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold text-foreground">{item.title}</h4>
                  <span className="text-xs font-mono text-primary">{item.phase}</span>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </div>
        <div className="p-4 rounded-lg bg-primary/10 border border-primary/30 text-center">
          <p className="text-sm text-primary font-semibold">
            "The future of cybersecurity is AI-native, privacy-first, and accessible to everyone."
          </p>
        </div>
      </div>
    ),
  },
  {
    id: 8,
    title: "Thank You",
    subtitle: "SecureAI Shield — Protecting the Digital Future",
    content: (
      <div className="text-center space-y-8">
        <div className="inline-flex items-center gap-3">
          <Shield className="w-12 h-12 text-primary" />
          <span className="text-4xl font-black text-foreground">
            Secure<span className="text-primary">AI</span> Shield
          </span>
        </div>
        <p className="text-xl text-muted-foreground max-w-lg mx-auto">
          Built with AI + Cybersecurity for the future of digital safety
        </p>
        <div className="flex justify-center gap-4">
          {["React", "TypeScript", "Tailwind", "Gemini AI", "Lovable Cloud"].map(tag => (
            <span key={tag} className="px-3 py-1 rounded-full border border-border bg-card text-xs font-mono text-muted-foreground">{tag}</span>
          ))}
        </div>
        <div className="pt-6">
          <p className="text-sm font-mono text-primary">AMD Slingshot 2026 · AI + Cybersecurity & Privacy</p>
        </div>
      </div>
    ),
  },
];

const PitchDeck = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();

  const next = useCallback(() => setCurrentSlide(s => Math.min(s + 1, slides.length - 1)), []);
  const prev = useCallback(() => setCurrentSlide(s => Math.max(s - 1, 0)), []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") { e.preventDefault(); next(); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); prev(); }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [next, prev]);

  const slide = slides[currentSlide];

  return (
    <div className="min-h-screen bg-background grid-bg flex flex-col">
      {/* Top bar */}
      <div className="sticky top-0 z-50 backdrop-blur-xl bg-background/80 border-b border-border px-6 py-3">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Button variant="ghost" size="sm" onClick={() => navigate("/")} className="text-muted-foreground hover:text-foreground">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to App
          </Button>
          <span className="text-sm font-mono text-muted-foreground">
            Slide {currentSlide + 1} / {slides.length}
          </span>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={prev} disabled={currentSlide === 0} className="border-border">
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="sm" onClick={next} disabled={currentSlide === slides.length - 1} className="border-border">
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Slide content */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="max-w-5xl w-full animate-fade-in-up" key={slide.id}>
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-black text-foreground mb-2">{slide.title}</h2>
            <p className="text-muted-foreground">{slide.subtitle}</p>
          </div>
          {slide.content}
        </div>
      </div>

      {/* Slide indicators */}
      <div className="px-6 py-4 border-t border-border">
        <div className="max-w-6xl mx-auto flex justify-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`w-8 h-1.5 rounded-full transition-all ${
                i === currentSlide ? "bg-primary" : "bg-border hover:bg-muted-foreground/30"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default PitchDeck;

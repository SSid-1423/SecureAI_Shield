import { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ThreatInput, { type ThreatResult } from "@/components/ThreatInput";
import ThreatResultCard from "@/components/ThreatResult";
import Dashboard from "@/components/Dashboard";
import ArchitectureDiagram from "@/components/ArchitectureDiagram";
import PrivacySection from "@/components/PrivacySection";
import HoneycombBackground from "@/components/HoneycombBackground";
import TorchEffect from "@/components/TorchEffect";
import HistorySidebar, { saveToHistory } from "@/components/HistorySidebar";
import { Shield, History } from "lucide-react";

interface ScanEntry {
  result: ThreatResult;
  content: string;
  type: string;
  timestamp: Date;
}

const Index = () => {
  const [result, setResult] = useState<ThreatResult | null>(null);
  const [scanHistory, setScanHistory] = useState<ScanEntry[]>([]);
  const [lastContent, setLastContent] = useState("");
  const [lastType, setLastType] = useState("text");
  const [historyOpen, setHistoryOpen] = useState(false);
  const [historyRefreshKey, setHistoryRefreshKey] = useState(0);

  const handleResult = (newResult: ThreatResult) => {
    setResult(newResult);
    const entry = { result: newResult, content: lastContent, type: lastType, timestamp: new Date() };
    setScanHistory(prev => [entry, ...prev]);
    // Persist to localStorage
    saveToHistory({
      result: newResult,
      content: lastContent,
      type: lastType,
      timestamp: new Date().toISOString(),
    });
    setHistoryRefreshKey(k => k + 1);
  };

  return (
    <div className="min-h-screen bg-background grid-bg relative">
      <HoneycombBackground />
      <TorchEffect />
      <div className="relative z-10">
      <Navbar onHistoryOpen={() => setHistoryOpen(true)} />
      <HeroSection />
      
      <div id="scanner">
        <ThreatInput onResult={handleResult} onContentChange={setLastContent} onTypeChange={setLastType} />
      </div>

      {result && <ThreatResultCard result={result} />}

      <div className="border-t border-border" />

      <div id="dashboard">
        <Dashboard scanHistory={scanHistory} />
      </div>

      <div className="border-t border-border" />

      <div id="architecture">
        <ArchitectureDiagram />
      </div>

      <div className="border-t border-border" />

      <div id="privacy">
        <PrivacySection />
      </div>

      {/* Footer */}
      <footer className="border-t border-border px-6 py-8">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-primary" />
            <span className="font-bold text-foreground">SecureAI Shield</span>
            <span className="text-xs text-muted-foreground">· AMD Slingshot 2026</span>
          </div>
          <p className="text-xs text-muted-foreground text-center">
            Built with AI + Cybersecurity for the future of digital safety
          </p>
        </div>
      </footer>
      </div>

      <HistorySidebar open={historyOpen} onClose={() => setHistoryOpen(false)} refreshKey={historyRefreshKey} />
    </div>
  );
};

export default Index;

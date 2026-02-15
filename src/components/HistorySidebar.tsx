import { useState, useEffect } from "react";
import { History, Trash2, X, Clock, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ThreatResult } from "./ThreatInput";

export interface HistoryEntry {
  id: string;
  result: ThreatResult;
  content: string;
  type: string;
  timestamp: string;
}

const STORAGE_KEY = "secureai-scan-history";

export const loadHistory = (): HistoryEntry[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

export const saveToHistory = (entry: Omit<HistoryEntry, "id">) => {
  const history = loadHistory();
  const newEntry: HistoryEntry = { ...entry, id: crypto.randomUUID() };
  const updated = [newEntry, ...history];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
};

export const deleteFromHistory = (id: string) => {
  const history = loadHistory();
  const updated = history.filter((e) => e.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
};

export const clearHistory = () => {
  localStorage.removeItem(STORAGE_KEY);
  return [];
};

const riskBadge: Record<string, string> = {
  low: "bg-success/15 text-success border-success/30",
  medium: "bg-warning/15 text-warning border-warning/30",
  high: "bg-destructive/15 text-destructive border-destructive/30",
  critical: "bg-destructive/20 text-destructive border-destructive/50",
};

interface HistorySidebarProps {
  open: boolean;
  onClose: () => void;
  refreshKey: number;
}

const HistorySidebar = ({ open, onClose, refreshKey }: HistorySidebarProps) => {
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  useEffect(() => {
    setHistory(loadHistory());
  }, [refreshKey]);

  const handleDelete = (id: string) => {
    setHistory(deleteFromHistory(id));
  };

  const handleClearAll = () => {
    setHistory(clearHistory());
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-background/60 backdrop-blur-sm" onClick={onClose} />

      {/* Sidebar panel */}
      <div className="relative ml-auto w-full max-w-md bg-card border-l border-border h-full overflow-y-auto animate-fade-in-up flex flex-col">
        <div className="sticky top-0 bg-card border-b border-border p-4 flex items-center justify-between z-10">
          <div className="flex items-center gap-2">
            <History className="w-5 h-5 text-primary" />
            <h2 className="font-bold text-foreground">Scan History</h2>
            <span className="text-xs text-muted-foreground font-mono">({history.length})</span>
          </div>
          <div className="flex items-center gap-2">
            {history.length > 0 && (
              <Button variant="ghost" size="sm" onClick={handleClearAll} className="text-destructive hover:text-destructive hover:bg-destructive/10 text-xs">
                Clear All
              </Button>
            )}
            <button onClick={onClose} className="p-2 rounded-lg hover:bg-secondary transition-colors">
              <X className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>
        </div>

        <div className="flex-1 p-4">
          {history.length === 0 ? (
            <div className="text-center py-12">
              <History className="w-10 h-10 text-muted-foreground/30 mx-auto mb-3" />
              <p className="text-sm text-muted-foreground">No scan history yet</p>
              <p className="text-xs text-muted-foreground mt-1">Your scans will appear here</p>
            </div>
          ) : (
            <div className="space-y-3">
              {history.map((entry) => (
                <div
                  key={entry.id}
                  className="p-3 rounded-xl bg-secondary/50 border border-border hover:border-primary/20 transition-colors group"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-foreground truncate">{entry.content || "(image scan)"}</p>
                      <div className="flex items-center gap-2 mt-1.5">
                        <Clock className="w-3 h-3 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">
                          {new Date(entry.timestamp).toLocaleString()}
                        </span>
                        <span className="text-xs font-mono text-muted-foreground">· {entry.type}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDelete(entry.id)}
                      className="p-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-destructive/10"
                      title="Delete"
                    >
                      <Trash2 className="w-3.5 h-3.5 text-destructive" />
                    </button>
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <span className={`text-xs font-mono px-2 py-0.5 rounded border ${riskBadge[entry.result.risk_level]}`}>
                      {entry.result.risk_level.toUpperCase()}
                    </span>
                    <span className={`text-xs font-semibold ${
                      entry.result.classification === "safe" ? "text-success" :
                      entry.result.classification === "suspicious" ? "text-warning" : "text-destructive"
                    }`}>
                      {entry.result.classification.toUpperCase()}
                    </span>
                    <ChevronRight className="w-3 h-3 text-muted-foreground ml-auto" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HistorySidebar;

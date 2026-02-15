import { useState, useRef, useEffect } from "react";
import { Shield, Loader2, FileText, Mail, Link, AlertTriangle, Mic, MicOff, ImagePlus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export interface ThreatResult {
  classification: "safe" | "suspicious" | "harmful";
  confidence: number;
  threat_type: string;
  risk_level: string;
  explanation: string;
  indicators: string[];
  recommendations: string[];
}

interface ThreatInputProps {
  onResult: (result: ThreatResult) => void;
  onContentChange?: (content: string) => void;
  onTypeChange?: (type: string) => void;
}

const contentTypes = [
  { id: "text", label: "Text / News", icon: FileText },
  { id: "email", label: "Email", icon: Mail },
  { id: "url", label: "URL", icon: Link },
];

const ThreatInput = ({ onResult, onContentChange, onTypeChange }: ThreatInputProps) => {
  const [content, setContent] = useState("");
  const [type, setType] = useState("text");
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Speech recognition setup
  useEffect(() => {
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SR) {
      const recognition = new SR() as any;
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = "en-US";

      recognition.onresult = (event: any) => {
        let transcript = "";
        for (let i = 0; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }
        setContent(prev => {
          // Replace only the speech portion, keeping any manually typed text
          const newVal = transcript;
          onContentChange?.(newVal);
          return newVal;
        });
      };

      recognition.onerror = (event: any) => {
        console.error("Speech recognition error:", event.error);
        setListening(false);
        if (event.error === "not-allowed") {
          toast.error("Microphone access denied. Please allow microphone access.");
        } else {
          toast.error("Speech recognition error: " + event.error);
        }
      };

      recognition.onend = () => {
        setListening(false);
      };

      recognitionRef.current = recognition;
    }
    return () => {
      recognitionRef.current?.abort();
    };
  }, [onContentChange]);

  const toggleListening = () => {
    if (!recognitionRef.current) {
      toast.error("Speech recognition is not supported in your browser");
      return;
    }
    if (listening) {
      recognitionRef.current.stop();
      setListening(false);
    } else {
      recognitionRef.current.start();
      setListening(true);
      toast.info("Listening... Speak now");
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be under 5MB");
      return;
    }
    setImageFile(file);
    const reader = new FileReader();
    reader.onload = () => setImagePreview(reader.result as string);
    reader.readAsDataURL(file);
  };

  const removeImage = () => {
    setImageFile(null);
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const analyze = async () => {
    if (!content.trim() && !imageFile) {
      toast.error("Please enter content or attach an image to analyze");
      return;
    }
    setLoading(true);
    try {
      let imageBase64: string | undefined;
      if (imageFile) {
        const reader = new FileReader();
        imageBase64 = await new Promise<string>((resolve) => {
          reader.onload = () => resolve(reader.result as string);
          reader.readAsDataURL(imageFile);
        });
      }

      const { data, error } = await supabase.functions.invoke("analyze-threat", {
        body: { content: content.trim(), type, image: imageBase64 },
      });
      if (error) throw error;
      if (data?.error) throw new Error(data.error);
      onResult(data as ThreatResult);
      toast.success("Analysis complete");
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "Analysis failed";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const speechSupported = !!((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition);

  return (
    <section id="scanner" className="px-6 py-12">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
            <Shield className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-foreground">Threat Detection Scanner</h2>
            <p className="text-sm text-muted-foreground">Paste text, email, or URL for instant AI analysis</p>
          </div>
        </div>

        {/* Content type selector */}
        <div className="flex gap-2 mb-4">
          {contentTypes.map((ct) => (
            <button
              key={ct.id}
              onClick={() => { setType(ct.id); onTypeChange?.(ct.id); }}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all
                ${type === ct.id
                  ? "bg-primary/15 text-primary border border-primary/30"
                  : "bg-card text-muted-foreground border border-border hover:border-primary/20"
                }`}
            >
              <ct.icon className="w-4 h-4" />
              {ct.label}
            </button>
          ))}
        </div>

        <div className="relative">
          <Textarea
            value={content}
            onChange={(e) => { setContent(e.target.value); onContentChange?.(e.target.value); }}
            placeholder={
              type === "url"
                ? "https://suspicious-website.com/login..."
                : type === "email"
                ? "Dear user, your account has been compromised..."
                : "Paste news article, message, or any text content..."
            }
            className="min-h-[160px] bg-card border-border text-foreground placeholder:text-muted-foreground font-mono text-sm resize-none focus:ring-primary/50 focus:border-primary/50"
          />
          <div className="absolute bottom-3 right-3 flex items-center gap-2">
            {content.length > 0 && (
              <span className="text-xs text-muted-foreground font-mono">
                {content.length} chars
              </span>
            )}
            {/* Mic button for text/news */}
            {type === "text" && speechSupported && (
              <button
                onClick={toggleListening}
                className={`p-2 rounded-lg transition-all ${
                  listening
                    ? "bg-destructive/15 text-destructive border border-destructive/30 animate-pulse"
                    : "bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20"
                }`}
                title={listening ? "Stop listening" : "Speak to type"}
              >
                {listening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              </button>
            )}
          </div>
        </div>

        {/* Image upload for email */}
        {type === "email" && (
          <div className="mt-3">
            {!imagePreview ? (
              <button
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-dashed border-border bg-card text-muted-foreground hover:border-primary/30 hover:text-primary transition-all text-sm"
              >
                <ImagePlus className="w-4 h-4" />
                Attach email screenshot for analysis
              </button>
            ) : (
              <div className="relative inline-block">
                <img
                  src={imagePreview}
                  alt="Attached"
                  className="max-h-32 rounded-lg border border-border"
                />
                <button
                  onClick={removeImage}
                  className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center hover:bg-destructive/80"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />
          </div>
        )}

        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <AlertTriangle className="w-3 h-3" />
            <span>Content is analyzed by AI and not stored</span>
          </div>
          <Button
            onClick={analyze}
            disabled={loading || (!content.trim() && !imageFile)}
            className="bg-primary text-primary-foreground hover:bg-primary/90 cyber-glow font-semibold px-6"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Shield className="w-4 h-4 mr-2" />
                Scan for Threats
              </>
            )}
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ThreatInput;

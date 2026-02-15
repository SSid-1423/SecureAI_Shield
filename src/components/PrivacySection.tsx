import { Lock, Eye, Server, Fingerprint, ShieldCheck, FileKey } from "lucide-react";

const principles = [
  {
    icon: Lock,
    title: "Zero Data Retention",
    desc: "All analyzed content is processed in-memory and never stored on our servers.",
  },
  {
    icon: Eye,
    title: "Privacy by Design",
    desc: "Built with GDPR and data minimization principles at the core architecture level.",
  },
  {
    icon: Server,
    title: "On-Device Processing",
    desc: "Future roadmap includes edge computing for fully local threat analysis.",
  },
  {
    icon: Fingerprint,
    title: "No User Tracking",
    desc: "No cookies, no fingerprinting, no behavioral analytics collected.",
  },
  {
    icon: ShieldCheck,
    title: "Responsible AI",
    desc: "Transparent model decisions with explainable AI outputs for every analysis.",
  },
  {
    icon: FileKey,
    title: "End-to-End Encryption",
    desc: "All communications encrypted in transit with TLS 1.3 standards.",
  },
];

const PrivacySection = () => {
  return (
    <section className="px-6 py-16">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-black text-foreground mb-3">Privacy-First Architecture</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            SecureAI Shield is built on the principle that security tools should never compromise user privacy.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {principles.map((p) => (
            <div
              key={p.title}
              className="group p-5 rounded-xl bg-card border border-border hover:border-primary/30 transition-all"
            >
              <div className="p-2.5 rounded-lg bg-primary/10 border border-primary/20 w-fit mb-4 group-hover:animate-pulse-glow transition-all">
                <p.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{p.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PrivacySection;

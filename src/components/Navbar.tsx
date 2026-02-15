import { useState } from "react";
import { Shield, Presentation, Menu, X, History } from "lucide-react";
import { Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

const navLinks = [
  { href: "#scanner", label: "Scanner" },
  { href: "#dashboard", label: "Dashboard" },
  { href: "#architecture", label: "Architecture" },
  { href: "#privacy", label: "Privacy" },
];

interface NavbarProps {
  onHistoryOpen?: () => void;
}

const Navbar = ({ onHistoryOpen }: NavbarProps) => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-xl bg-background/80 border-b border-border px-6 py-3">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Shield className="w-6 h-6 text-primary" />
          <span className="font-black text-lg text-foreground tracking-tight">
            Secure<span className="text-primary">AI</span> Shield
          </span>
        </div>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-6 text-sm text-muted-foreground">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-primary transition-colors">{l.label}</a>
          ))}
          <Link to="/pitch-deck" className="flex items-center gap-1.5 hover:text-primary transition-colors">
            <Presentation className="w-4 h-4" />
            Pitch Deck
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onHistoryOpen}
            className="p-2 rounded-lg border border-border bg-card hover:border-primary/30 hover:text-primary transition-colors text-muted-foreground"
            title="Scan History"
          >
            <History className="w-4 h-4" />
          </button>
          <ThemeToggle />
          <div className="hidden sm:block text-xs font-mono text-muted-foreground px-3 py-1 rounded-full border border-border bg-card">
            v1.0 · Hackathon
          </div>
          {/* Hamburger */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden w-10 h-10 rounded-lg border border-border bg-card flex items-center justify-center transition-colors hover:border-primary"
            aria-label="Toggle menu"
          >
            {open ? <X className="w-5 h-5 text-foreground" /> : <Menu className="w-5 h-5 text-foreground" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden mt-3 pb-3 border-t border-border pt-3 animate-fade-in-up">
          <div className="flex flex-col gap-3 text-sm">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-muted-foreground hover:text-primary transition-colors px-2 py-1.5 rounded-lg hover:bg-primary/5"
              >
                {l.label}
              </a>
            ))}
            <Link
              to="/pitch-deck"
              onClick={() => setOpen(false)}
              className="flex items-center gap-1.5 text-muted-foreground hover:text-primary transition-colors px-2 py-1.5 rounded-lg hover:bg-primary/5"
            >
              <Presentation className="w-4 h-4" />
              Pitch Deck
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

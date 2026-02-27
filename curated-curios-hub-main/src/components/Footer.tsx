import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="border-t border-border/30 bg-background">
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <h3 className="font-serif text-xl tracking-[0.15em] text-foreground mb-4">VAULT</h3>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-sm font-light">
              A curated platform for tangible investment assets. Art, rare spirits, collectibles, and automotive treasures — selected for their enduring value.
            </p>
          </div>
          <div>
            <h4 className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground mb-4">Navigate</h4>
            <div className="flex flex-col gap-3">
              <Link to="/collections" className="text-sm text-foreground/70 hover:text-primary transition-colors font-light">Collections</Link>
              <Link to="/private-sales" className="text-sm text-foreground/70 hover:text-primary transition-colors font-light">Private Sales</Link>
              <Link to="/journal" className="text-sm text-foreground/70 hover:text-primary transition-colors font-light">Journal</Link>
              <Link to="/about" className="text-sm text-foreground/70 hover:text-primary transition-colors font-light">About</Link>
            </div>
          </div>
          <div>
            <h4 className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground mb-4">Trust</h4>
            <div className="flex flex-col gap-3 text-sm text-foreground/70 font-light">
              <span>Authenticated & Verified</span>
              <span>Insured Logistics</span>
              <span>Provenance Guaranteed</span>
              <Link to="/inquire" className="text-primary hover:text-primary/80 transition-colors">Contact Us</Link>
            </div>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-border/20 text-center text-[11px] text-muted-foreground tracking-widest uppercase">
          © 2026 VAULT — Curated Tangible Investments
        </div>
      </div>
    </footer>
  );
}

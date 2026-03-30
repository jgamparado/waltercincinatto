import { Instagram, BookOpen } from "lucide-react";

const FooterSection = () => {
  return (
    <footer className="py-12 bg-footer relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <div className="container mx-auto px-6 text-center">
        <p className="font-display font-black text-foreground text-xl mb-1 tracking-tight">
          Walter Cincinatto
        </p>
        <p className="text-muted-foreground text-xs mb-5 uppercase tracking-widest font-medium">
          Vendedor Memorável · Método VENCER
        </p>

        <div className="flex items-center justify-center gap-6 mb-6">
          <a
            href="https://instagram.com/waltercincinatto"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors text-sm"
          >
            <Instagram className="w-4 h-4" />
            @waltercincinatto
          </a>
          <span className="w-px h-4 bg-border" />
          <span className="inline-flex items-center gap-2 text-muted-foreground text-sm">
            <BookOpen className="w-4 h-4" style={{ color: "rgba(255,107,53,0.6)" }} />
            O Vendedor Memorável
          </span>
        </div>

        <div className="section-divider mx-auto mb-5" style={{ maxWidth: "200px", opacity: 0.4 }} />

        <p className="text-muted-foreground/50 text-xs">
          © 2026 Walter Cincinatto. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
};

export default FooterSection;

import { Instagram } from "lucide-react";

const FooterSection = () => {
  return (
    <footer className="py-10 bg-footer relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <div className="container mx-auto px-6 text-center">
        <p className="font-display font-bold text-foreground text-lg mb-3">
          Walter Cincinatto
        </p>
        <a
          href="https://instagram.com/waltercincinatto"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors text-sm"
        >
          <Instagram className="w-4 h-4" />
          @waltercincinatto
        </a>
        <p className="text-muted-foreground/60 text-xs mt-4">
          © 2026 Walter Cincinatto. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
};

export default FooterSection;
import walterProfile from "@/assets/walter-profile.jpg";

const Home = () => {
  return (
    <main className="min-h-screen bg-background flex flex-col items-center relative overflow-hidden">
      {/* Background ambient lights */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-primary/8 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 -left-32 w-[300px] h-[400px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[250px] h-[350px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Profile Section */}
      <div className="flex items-center justify-center gap-4 pt-14 pb-6 px-6 w-full max-w-md relative z-10 animate-fade-in">
        {/* Avatar with glowing orange ring */}
        <div className="relative shrink-0">
          <div className="absolute inset-0 rounded-full bg-primary/30 blur-xl scale-125" />
          <div className="relative w-16 h-16 rounded-full p-[2px] bg-gradient-to-tr from-primary via-primary/80 to-primary/40 shadow-[0_0_30px_rgba(224,103,60,0.35)]">
            <img
              src={walterProfile}
              alt="Walter Cincinatto"
              className="w-full h-full rounded-full object-cover border-2 border-background"
            />
          </div>
        </div>

        {/* Username */}
        <p className="text-foreground font-display font-bold text-xl tracking-wide">
          @waltercincinatto
        </p>
      </div>

      {/* Bio placeholder */}
      <div className="px-6 w-full max-w-md text-center mb-6 relative z-10">
        <p className="text-muted-foreground text-sm leading-relaxed">
          {/* Bio será adicionada */}
        </p>
      </div>

      {/* Divider label */}
      <div className="flex items-center gap-2 mb-8 relative z-10 animate-fade-in" style={{ animationDelay: "0.15s" }}>
        <span className="text-primary text-lg drop-shadow-[0_0_6px_rgba(224,103,60,0.5)]">✓</span>
        <span className="text-foreground font-display font-semibold text-sm">
          Links que podem te ajudar!
        </span>
      </div>

      {/* Link cards */}
      <div className="w-full max-w-md px-6 space-y-4 mb-8 relative z-10">
        <a
          href="/lp"
          className="group block w-full rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/30 backdrop-blur-md hover:border-primary/60 hover:shadow-[0_0_24px_rgba(224,103,60,0.2)] transition-all duration-300 overflow-hidden hover-scale animate-fade-in px-6 py-5 text-center"
          style={{ animationDelay: "0.3s" }}
        >
          <span className="text-foreground font-display font-bold text-base tracking-wide uppercase">
            🔥 Aplique para a Mentoria
          </span>
        </a>

        <a
          href="#"
          className="group block w-full rounded-xl bg-gradient-to-br from-card/70 to-card/40 border border-border/40 backdrop-blur-md hover:border-primary/50 hover:shadow-[0_0_20px_rgba(224,103,60,0.15)] transition-all duration-300 overflow-hidden hover-scale animate-fade-in px-6 py-5 text-center"
          style={{ animationDelay: "0.4s" }}
        >
          <span className="text-foreground font-display font-bold text-base tracking-wide uppercase">
            📘 Ebook
          </span>
        </a>

        <a
          href="#"
          className="group block w-full rounded-xl bg-gradient-to-br from-card/70 to-card/40 border border-border/40 backdrop-blur-md hover:border-primary/50 hover:shadow-[0_0_20px_rgba(224,103,60,0.15)] transition-all duration-300 overflow-hidden hover-scale animate-fade-in px-6 py-5 text-center"
          style={{ animationDelay: "0.5s" }}
        >
          <span className="text-foreground font-display font-bold text-base tracking-wide uppercase">
            🎓 Treinamentos
          </span>
        </a>
      </div>

      {/* Bottom gradient fade */}
      <div className="w-full max-w-md px-6 pb-12 relative z-10">
        <div className="h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      </div>
    </main>
  );
};

export default Home;

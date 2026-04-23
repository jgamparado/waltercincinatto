import { motion } from "framer-motion";
import { ArrowDown, Lock, Star, Users } from "lucide-react";

const trust = [
  { icon: Lock, label: "100% Seguro" },
  { icon: Star, label: "Personalizada" },
  { icon: Users, label: "Vagas Limitadas" },
];

const CTASection = () => {
  return (
    <section
      id="formulario"
      className="pt-10 pb-24 lg:pb-32 relative overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse at center, rgba(224,103,60,0.12) 0%, transparent 60%), #0B1929",
      }}
    >
      {/* Central glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "rgba(224,103,60,0.1)", filter: "blur(120px)" }} />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          className="max-w-3xl mx-auto text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          {/* Scarcity badge */}
          <motion.div
            className="flex justify-center mb-8"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-bold"
              style={{
                background: "rgba(255,107,53,0.15)",
                border: "1px solid rgba(255,107,53,0.35)",
                color: "#FF8C42",
                boxShadow: "0 0 20px rgba(255,107,53,0.15)",
              }}>
              <span className="w-2 h-2 rounded-full bg-primary inline-block animate-pulse" />
              Vagas abertas · Turma limitada
            </span>
          </motion.div>

          <h2
            className="font-display text-3xl md:text-4xl lg:text-5xl font-black mb-6 leading-tight text-foreground"
            style={{ letterSpacing: "-0.02em" }}
          >
            O mercado está cheio de vendedores que buscam o "ter".
            <br />
            Está na hora de você entender o{" "}
            <span className="gradient-text glow-text-inline">"ser"</span>.
          </h2>

          <div className="section-divider mx-auto mb-8" />

          <p className="text-muted-foreground text-lg md:text-xl mb-10">
            Preencha o Formulário da Mentoria e descubra o caminho para se tornar um{" "}
            <span className="text-foreground font-semibold">Vendedor Memorável</span>.
          </p>

          {/* CTA */}
          <div className="flex flex-col items-center gap-5">
            <ArrowDown className="w-5 h-5 text-primary animate-bounce" />
            <motion.a
              href="https://form.respondi.app/8b3lZmVc"
              target="_blank"
              rel="noopener noreferrer"
              className="glow-btn inline-block text-primary-foreground font-display font-bold text-xl px-14 py-5 rounded-xl uppercase tracking-wide w-full sm:w-auto"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                if (typeof window !== "undefined" && (window as any).fbq) {
                  (window as any).fbq("track", "Lead");
                }
              }}
            >
              Quero minha mentoria
            </motion.a>

            {/* Trust row */}
            <div className="flex items-center justify-center gap-6 mt-2">
              {trust.map(({ icon: Icon, label }, i) => (
                <div key={i} className="flex items-center gap-1.5">
                  <Icon className="w-3.5 h-3.5" style={{ color: "rgba(255,107,53,0.7)" }} />
                  <span className="text-xs text-muted-foreground">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;

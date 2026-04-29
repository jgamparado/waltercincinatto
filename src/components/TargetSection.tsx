import { motion } from "framer-motion";
import { Check } from "lucide-react";

const targets = [
  "É vendedor ou empreendedor que quer ir além das técnicas superficiais",
  "Quer parar de competir por preço e ser escolhido pela conexão",
  "Busca previsibilidade nos resultados e autoridade no mercado",
  "Está pronto para uma virada de chave na carreira",
  "Quer construir um legado, não apenas bater metas",
];

const TargetSection = () => {
  return (
    <section className="pt-24 pb-12 md:py-24 lg:py-32 relative overflow-hidden" style={{ background: "#14243B" }}>
      <div className="orb orb-orange w-[300px] h-[300px] top-10 -left-20" />
      <div className="orb orb-blue w-[200px] h-[200px] bottom-10 -right-10" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Eyebrow */}
        <motion.div
          className="flex justify-center mb-6"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest"
            style={{
              background: "rgba(255,107,53,0.12)",
              border: "1px solid rgba(255,107,53,0.25)",
              color: "#FF8C42",
            }}>
            <span className="w-1.5 h-1.5 rounded-full bg-primary inline-block" />
            Perfil Ideal
          </span>
        </motion.div>

        <motion.h2
          className="font-display text-3xl md:text-4xl lg:text-5xl font-black text-center mb-4 text-foreground"
          style={{ letterSpacing: "-0.02em" }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Esta mentoria é <span className="gradient-text glow-text-inline">para você</span> se...
        </motion.h2>

        <div className="section-divider mx-auto mt-5 mb-14" />

        <div className="max-w-3xl mx-auto space-y-3">
          {targets.map((item, i) => (
            <motion.div
              key={i}
              className="glass-card-hover flex items-center gap-4 p-5 group"
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.09 }}
            >
              {/* Number + Check */}
              <div className="flex-shrink-0 relative">
                <div className="w-9 h-9 rounded-full flex items-center justify-center"
                  style={{
                    background: "linear-gradient(135deg, #FF6B35, #E05A1C)",
                    boxShadow: "0 0 18px rgba(224,103,60,0.35)",
                  }}>
                  <Check className="w-4 h-4 text-white" strokeWidth={3} />
                </div>
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-black"
                  style={{ background: "rgba(255,107,53,0.2)", color: "#FF8C42", border: "1px solid rgba(255,107,53,0.3)" }}>
                  {i + 1}
                </span>
              </div>
              <p className="text-foreground text-base font-medium leading-snug">{item}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="flex justify-center mt-10"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <a
            href="#formulario"
            className="glow-btn inline-block text-primary-foreground font-display font-bold text-xl lg:text-2xl px-14 lg:px-20 py-5 lg:py-7 rounded-xl uppercase tracking-wide"
          >
            Quero minha mentoria
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default TargetSection;

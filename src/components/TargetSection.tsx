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
      <div className="orb orb-orange w-[250px] h-[250px] top-10 -left-20" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.h2
          className="font-display text-3xl md:text-4xl lg:text-5xl font-black text-center mb-16 text-foreground"
          style={{ letterSpacing: "-0.02em" }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Esta consultoria é <span className="gradient-text glow-text-inline">para você</span> se...
        </motion.h2>

        <div className="max-w-3xl mx-auto space-y-4">
          {targets.map((item, i) => (
            <motion.div
              key={i}
              className="glass-card-hover flex items-center gap-5 p-5"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-[hsl(12,78%,48%)] flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(224,103,60,0.4)]">
                <Check className="w-4 h-4 text-primary-foreground" />
              </div>
              <p className="text-foreground text-lg">{item}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TargetSection;

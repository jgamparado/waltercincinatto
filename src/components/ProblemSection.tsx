import { motion } from "framer-motion";
import { XCircle } from "lucide-react";

const problems = [
  "Preso no ciclo de bater meta sem realização",
  "Compete por preço porque não sabe se diferenciar",
  "Usa scripts e técnicas, mas as vendas não fluem",
  "Fecha vendas, mas não constrói relacionamentos",
  "Sabe que poderia mais, mas não encontra o caminho",
];

const ProblemSection = () => {
  return (
    <section className="py-24 lg:py-32 relative overflow-hidden section-light">
      {/* Subtle warm orb */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(255,107,53,0.05) 0%, transparent 70%)" }} />

      <div className="container mx-auto px-6 relative z-10">
        {/* Eyebrow */}
        <motion.div
          className="flex justify-center mb-6"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest"
            style={{
              background: "rgba(255,107,53,0.1)",
              border: "1px solid rgba(255,107,53,0.2)",
              color: "#E0673C",
            }}>
            <span className="w-1.5 h-1.5 rounded-full bg-primary inline-block" />
            O Diagnóstico
          </span>
        </motion.div>

        <motion.h2
          className="font-display text-3xl md:text-4xl lg:text-5xl font-black text-center mb-4 tracking-tight"
          style={{ color: "#1a1a2e" }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Você se identifica com <span className="gradient-text">isso</span>?
        </motion.h2>

        <motion.p
          className="text-center text-base mb-14 max-w-lg mx-auto"
          style={{ color: "#7a8292" }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          Esses são os padrões que travam a maioria dos vendedores, e que o Método VENCER foi criado para quebrar.
        </motion.p>

        <div className="max-w-3xl mx-auto space-y-3">
          {problems.map((problem, i) => (
            <motion.div
              key={i}
              className="flex items-center gap-5 p-5 rounded-2xl group transition-all duration-300 hover:-translate-y-0.5"
              style={{
                background: "rgba(255,255,255,0.85)",
                backdropFilter: "blur(16px)",
                border: "1px solid rgba(0,0,0,0.06)",
                boxShadow: "0 2px 4px rgba(0,0,0,0.04), 0 8px 16px rgba(0,0,0,0.05)",
              }}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.09 }}
            >
              <XCircle
                className="w-5 h-5 shrink-0 transition-colors duration-200"
                style={{ color: "rgba(224,103,60,0.7)" }}
              />
              <p className="text-base font-medium" style={{ color: "#2a2a3e" }}>{problem}</p>
            </motion.div>
          ))}
        </div>

        {/* Divider */}
        <div className="section-divider mx-auto mt-14 mb-10" />

        <motion.p
          className="text-center text-lg font-medium max-w-2xl mx-auto"
          style={{ color: "#4a5568" }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          Se disse "sim" para uma dessas, você está no{" "}
          <span className="gradient-text font-bold">Ponto A</span>. Existe um
          caminho claro para o{" "}
          <span className="gradient-text font-bold">Ponto B</span>.
        </motion.p>
      </div>
    </section>
  );
};

export default ProblemSection;

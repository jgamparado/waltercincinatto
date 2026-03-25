import { motion } from "framer-motion";

const problems = [
  "Preso no ciclo de bater meta sem realização",
  "Compete por preço porque não sabe se diferenciar",
  "Usa scripts e técnicas, mas as vendas não fluem",
  "Fecha vendas, mas não constrói relacionamentos",
  "Sabe que poderia mais, mas não encontra o caminho",
];

const ProblemSection = () => {
  return (
    <section className="py-24 lg:py-32 relative overflow-hidden bg-[#F8F6F3]">
      <div className="container mx-auto px-6 relative z-10">
        <motion.h2
          className="font-display text-3xl md:text-4xl lg:text-5xl font-black text-center mb-16"
          style={{ letterSpacing: "-0.02em", color: "#1a1a2e" }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Você se identifica com <span className="gradient-text">isso</span>?
        </motion.h2>

        <div className="max-w-3xl mx-auto space-y-4">
          {problems.map((problem, i) => (
            <motion.div
              key={i}
              className="flex items-center gap-5 p-5 rounded-2xl transition-all duration-300 hover:-translate-y-1"
              style={{
                background: "rgba(255,255,255,0.7)",
                backdropFilter: "blur(16px)",
                border: "1px solid rgba(0,0,0,0.06)",
                boxShadow: "0 4px 6px rgba(0,0,0,0.04), 0 10px 20px rgba(0,0,0,0.06)",
              }}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="w-3.5 h-3.5 rounded-full bg-primary shrink-0 shadow-[0_0_12px_rgba(224,103,60,0.5)]" />
              <p className="text-lg" style={{ color: "#1a1a2e" }}>{problem}</p>
            </motion.div>
          ))}
        </div>

        <motion.p
          className="text-center text-lg mt-14 max-w-2xl mx-auto"
          style={{ color: "#5a6272" }}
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

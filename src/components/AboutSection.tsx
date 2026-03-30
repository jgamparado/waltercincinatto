import { motion } from "framer-motion";
import { BookOpen, Building2, TrendingUp } from "lucide-react";
import walterImg from "@/assets/walter-2.jpg";

const stats = [
  { icon: TrendingUp, value: "+20", label: "Anos de Resultados" },
  { icon: Building2, value: "1ª", label: "Geração Fortaleza Móveis" },
  { icon: BookOpen, value: "Livro", label: "O Vendedor Memorável" },
];

const AboutSection = () => {
  return (
    <section className="py-24 lg:py-32 relative overflow-hidden section-light">
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(255,107,53,0.04) 0%, transparent 70%)" }} />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          className="text-center mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex justify-center mb-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest"
              style={{
                background: "rgba(255,107,53,0.1)",
                border: "1px solid rgba(255,107,53,0.2)",
                color: "#E0673C",
              }}>
              <span className="w-1.5 h-1.5 rounded-full bg-primary inline-block" />
              Sobre o Mentor
            </span>
          </div>
          <h2
            className="font-display text-3xl md:text-4xl lg:text-5xl font-black tracking-tight"
            style={{ color: "#1a1a2e", letterSpacing: "-0.02em" }}
          >
            Quem vai guiar sua <span className="gradient-text">transformação</span>
          </h2>
        </motion.div>

        <div className="section-divider mx-auto mb-16" />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center max-w-5xl mx-auto">
          {/* Photo */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="absolute -inset-8 bg-primary/8 rounded-full blur-3xl" />
            <div className="expert-photo-wrapper relative z-10 shadow-2xl">
              <img
                src={walterImg}
                alt="Walter Cincinatto"
                className="w-full aspect-[3/4] object-cover rounded-2xl relative z-10"
              />
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <h3 className="font-display text-2xl md:text-3xl font-black mb-1 tracking-tight" style={{ color: "#1a1a2e" }}>
              Walter Cincinatto
            </h3>
            <p className="text-primary font-semibold mb-1 text-sm">
              Especialista em Vendas · Empresário · Palestrante
            </p>
            <p className="text-sm mb-6" style={{ color: "#7a8292" }}>
              CEO @fortalezamoveisrusticos · Autor de "O Vendedor Memorável"
            </p>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-3 mb-7">
              {stats.map(({ icon: Icon, value, label }, i) => (
                <motion.div
                  key={i}
                  className="flex flex-col items-center text-center p-3 rounded-xl transition-all duration-200 hover:-translate-y-0.5"
                  style={{
                    background: "rgba(255,255,255,0.8)",
                    border: "1px solid rgba(255,107,53,0.15)",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                  }}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.4 + i * 0.1 }}
                >
                  <Icon className="w-4 h-4 mb-1" style={{ color: "#E0673C" }} />
                  <span className="font-display font-black text-lg leading-none gradient-text">{value}</span>
                  <span className="text-[10px] font-medium mt-0.5 leading-tight" style={{ color: "#7a8292" }}>{label}</span>
                </motion.div>
              ))}
            </div>

            <p className="text-base leading-relaxed mb-8" style={{ color: "#5a6272" }}>
              Walter Cincinatto é empresário, palestrante e especialista em vendas com
              mais de 20 anos de experiência real no campo. CEO da Fortaleza Móveis
              Rústicos e autor do livro "O Vendedor Memorável", ele desenvolveu o
              Método VENCER após descobrir que o verdadeiro sucesso começa de dentro
              pra fora.
            </p>

            {/* Quote */}
            <div
              className="relative p-6 rounded-2xl"
              style={{
                background: "rgba(255,255,255,0.75)",
                backdropFilter: "blur(16px)",
                border: "1px solid rgba(255,107,53,0.12)",
                boxShadow: "0 4px 6px rgba(0,0,0,0.04), 0 12px 24px rgba(0,0,0,0.06)",
              }}
            >
              <div className="absolute top-0 left-0 right-0 h-[2px] rounded-t-2xl"
                style={{ background: "linear-gradient(90deg, transparent, rgba(255,107,53,0.4), transparent)" }} />
              <span className="quote-mark" style={{ color: "rgba(224,103,60,0.2)" }}>"</span>
              <p className="text-base italic pl-8 pt-3 leading-relaxed" style={{ fontFamily: "'Georgia', serif", color: "#1a1a2e" }}>
                A verdadeira venda acontece quando você desperta desejo onde
                antes existia apenas necessidade.
              </p>
              <p className="text-xs font-semibold mt-3 pl-8" style={{ color: "#E0673C" }}>
                — Walter Cincinatto
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

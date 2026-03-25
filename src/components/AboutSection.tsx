import { motion } from "framer-motion";
import walterImg from "@/assets/walter-2.jpg";

const AboutSection = () => {
  return (
    <section className="py-24 lg:py-32 relative overflow-hidden bg-[#F8F6F3]">
      <div className="container mx-auto px-6 relative z-10">
        <motion.h2
          className="font-display text-3xl md:text-4xl lg:text-5xl font-black text-center mb-4"
          style={{ letterSpacing: "-0.02em", color: "#1a1a2e" }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Quem vai guiar sua <span className="gradient-text">transformação</span>
        </motion.h2>

        <div className="section-divider mx-auto mb-16" />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center max-w-5xl mx-auto">
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="absolute -inset-8 bg-primary/10 rounded-full blur-3xl" />
            <div className="expert-photo-wrapper relative z-10 shadow-2xl">
              <img
                src={walterImg}
                alt="Walter Cincinatto"
                className="w-full aspect-[3/4] object-cover rounded-2xl relative z-10"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <h3 className="font-display text-2xl md:text-3xl font-black mb-2 tracking-tight" style={{ color: "#1a1a2e" }}>
              Walter Cincinatto
            </h3>
            <p className="text-primary font-semibold mb-1 text-sm">
              Especialista em Vendas | +20 anos de resultados reais
            </p>
            <p className="text-sm mb-6" style={{ color: "#5a6272" }}>
              CEO @fortalezamoveisrusticos • Autor de "O Vendedor Memorável"
            </p>
            <p className="text-lg leading-relaxed mb-8" style={{ color: "#5a6272" }}>
              Walter Cincinatto é empresário, palestrante e especialista em vendas com
              mais de 20 anos de experiência real no campo. CEO da Fortaleza Móveis
              Rústicos e autor do livro "O Vendedor Memorável", ele desenvolveu o
              Método VENCER após descobrir que o verdadeiro sucesso começa de dentro
              pra fora.
            </p>

            <div
              className="relative p-6 rounded-2xl"
              style={{
                background: "rgba(255,255,255,0.7)",
                backdropFilter: "blur(16px)",
                border: "1px solid rgba(0,0,0,0.06)",
                boxShadow: "0 4px 6px rgba(0,0,0,0.04), 0 10px 20px rgba(0,0,0,0.06)",
              }}
            >
              <span className="quote-mark" style={{ color: "rgba(224,103,60,0.25)" }}>"</span>
              <p className="font-display text-lg italic pl-8 pt-3" style={{ color: "#1a1a2e" }}>
                A verdadeira venda acontece quando você desperta desejo onde
                antes existia apenas necessidade.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

import { motion } from "framer-motion";
import { Eye, Ear, Handshake, MessageSquare, Sparkles, Trophy } from "lucide-react";
import viradaIcon from "@/assets/icone-virada.png";

const pillars = [
  { icon: Eye, letter: "V", title: "isão", desc: "Mentalidade, propósito e marca pessoal" },
  { icon: null, customIcon: viradaIcon, letter: "V", title: "irada de Chave", desc: "O momento da decisão consciente" },
  { icon: Ear, letter: "E", title: "studo do Cliente", desc: "Escuta ativa e perguntas poderosas" },
  { icon: Handshake, letter: "N", title: "egociação de Abordagem", desc: "Respeitar ritmos, não forçar portas" },
  { icon: MessageSquare, letter: "C", title: "omunicação do Produto", desc: "Da descrição à transformação" },
  { icon: Sparkles, letter: "E", title: "ncantamento", desc: "Quando a venda vira experiência" },
  { icon: Trophy, letter: "R", title: "esultado Marcante", desc: "O impacto que permanece" },
];

const MethodSection = () => {
  return (
    <section className="py-24 lg:py-32 hero-gradient relative overflow-hidden">
      <div className="orb orb-orange w-[400px] h-[400px] -bottom-40 -right-40 animate-float" style={{ animationDelay: "3s" }} />
      <div className="orb orb-blue w-[350px] h-[350px] -top-20 -left-20" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2
            className="font-display text-3xl md:text-4xl lg:text-5xl font-black mb-4"
            style={{ letterSpacing: "-0.02em" }}
          >
            O Método <span className="gradient-text">VENCER</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            7 pilares para parar de vender e começar a transformar
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {pillars.map((pillar, i) => (
            <motion.div
              key={i}
              className="glass-card-hover p-6 group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <div className="w-12 h-12 rounded-xl glass-card flex items-center justify-center mb-4 transition-shadow">
                {pillar.customIcon ? (
                  <img src={pillar.customIcon} alt={pillar.title} className="w-6 h-6 transition-all" />
                ) : (
                  <pillar.icon className="w-6 h-6 text-foreground transition-colors" />
                )}
              </div>
              <h3 className="font-display text-xl font-bold mb-2">
                <span className="gradient-text text-2xl font-black">{pillar.letter}</span>
                {pillar.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{pillar.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.p
          className="text-center text-muted-foreground text-lg mt-14 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          Não é mais um curso de técnicas. É uma filosofia que integra
          estratégia, sensibilidade e propósito. Você vai aprender a{" "}
          <span className="gradient-text font-bold">conduzir decisões</span>.
        </motion.p>
      </div>
    </section>
  );
};

export default MethodSection;
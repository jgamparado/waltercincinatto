import { motion } from "framer-motion";
import { Eye, Ear, Handshake, MessageSquare, Sparkles, Trophy } from "lucide-react";
import viradaIcon from "@/assets/icone-virada.png";

const pillars = [
  { icon: Eye, customIcon: null, letter: "V", title: "isão", desc: "Mentalidade, propósito e marca pessoal", color: "#FF6B35" },
  { icon: null, customIcon: viradaIcon, letter: "V", title: "irada de Chave", desc: "O momento da decisão consciente", color: "#FF8C42" },
  { icon: Ear, customIcon: null, letter: "E", title: "studo do Cliente", desc: "Escuta ativa e perguntas poderosas", color: "#FF6B35" },
  { icon: Handshake, customIcon: null, letter: "N", title: "egociação de Abordagem", desc: "Respeitar ritmos, não forçar portas", color: "#FF8C42" },
  { icon: MessageSquare, customIcon: null, letter: "C", title: "omunicação do Produto", desc: "Da descrição à transformação", color: "#FF6B35" },
  { icon: Sparkles, customIcon: null, letter: "E", title: "ncantamento", desc: "Quando a venda vira experiência", color: "#FF8C42" },
  { icon: Trophy, customIcon: null, letter: "R", title: "esultado Marcante", desc: "O impacto que permanece", color: "#FF6B35" },
];

const PillarCard = ({ pillar, i }: { pillar: typeof pillars[0]; i: number }) => (
  <motion.div
    className="glass-card-hover p-6 group relative overflow-hidden"
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: i * 0.07 }}
  >
    {/* Top accent line */}
    <div className="absolute top-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      style={{ background: "linear-gradient(90deg, transparent, rgba(255,107,53,0.6), transparent)" }} />

    {/* Step number background */}
    <span className="absolute top-4 right-5 font-display font-black text-5xl leading-none select-none pointer-events-none"
      style={{ color: "rgba(255,107,53,0.06)" }}>
      {i + 1}
    </span>

    <div className="w-11 h-11 rounded-xl glass-card flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200"
      style={{ border: "1px solid rgba(255,107,53,0.2)" }}>
      {pillar.customIcon ? (
        <img src={pillar.customIcon} alt={pillar.title} className="w-5 h-5" />
      ) : (
        <pillar.icon className="w-5 h-5 text-primary" />
      )}
    </div>

    <h3 className="font-display text-lg font-bold mb-2 leading-tight">
      <span className="gradient-text text-2xl font-black">{pillar.letter}</span>
      {pillar.title}
    </h3>
    <p className="text-muted-foreground text-sm leading-relaxed">{pillar.desc}</p>
  </motion.div>
);

const MethodSection = () => {
  return (
    <section className="py-24 lg:py-32 hero-gradient relative overflow-hidden">
      <div className="orb orb-orange w-[400px] h-[400px] -bottom-40 -right-40" style={{ animationDelay: "3s" }} />
      <div className="orb orb-blue w-[350px] h-[350px] -top-20 -left-20" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="flex justify-center mb-6"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest"
              style={{
                background: "rgba(255,107,53,0.12)",
                border: "1px solid rgba(255,107,53,0.25)",
                color: "#FF8C42",
              }}>
              <span className="w-1.5 h-1.5 rounded-full bg-primary inline-block animate-pulse" />
              Metodologia Exclusiva
            </span>
          </motion.div>

          <h2
            className="font-display text-3xl md:text-4xl lg:text-5xl font-black mb-4"
            style={{ letterSpacing: "-0.02em" }}
          >
            O Método <span className="gradient-text">VENCER</span>
          </h2>
          <div className="section-divider mx-auto mt-5 mb-6" />
          <p className="text-muted-foreground text-lg">
            7 pilares para parar de vender e começar a transformar
          </p>
        </motion.div>

        {/* First 6 cards — 3-col grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {pillars.slice(0, 6).map((pillar, i) => (
            <PillarCard key={i} pillar={pillar} i={i} />
          ))}
        </div>

        {/* 7th card — centered below */}
        <div className="flex justify-center mt-5 max-w-5xl mx-auto">
          <div className="w-full md:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)]">
            <PillarCard pillar={pillars[6]} i={6} />
          </div>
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

export default MethodSection;

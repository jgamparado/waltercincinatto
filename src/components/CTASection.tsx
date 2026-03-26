import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

const CTASection = () => {
  return (
    <section
      id="formulario"
      className="py-24 lg:py-32 relative overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse at center, rgba(224, 103, 60, 0.12) 0%, transparent 60%), #0B1929",
      }}
    >
      {/* Central glow orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full pointer-events-none" style={{ background: "rgba(224, 103, 60, 0.15)", filter: "blur(100px)" }} />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          className="max-w-3xl mx-auto text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2
            className="font-display text-3xl md:text-4xl lg:text-5xl font-black mb-6 leading-tight text-foreground"
            style={{ letterSpacing: "-0.02em" }}
          >
            O mercado está cheio de vendedores que buscam o "ter".
            <br />
            Está na hora de você entender o{" "}
            <span className="gradient-text glow-text-inline">"ser"</span>.
          </h2>

          <p className="text-muted-foreground text-lg md:text-xl mb-10">
            Preencha o Formulário da Mentoria e descubra o caminho para se tornar um{" "}
            <span className="text-foreground font-semibold">Vendedor Memorável</span>.
          </p>

          <div className="flex flex-col items-center gap-4">
            <ArrowDown className="w-6 h-6 text-primary animate-bounce" />
            <motion.a
              href="https://form.respondi.app/8b3lZmVc"
              target="_blank"
              rel="noopener noreferrer"
              className="glow-btn inline-block text-primary-foreground font-display font-bold text-xl px-14 py-5 rounded-xl uppercase tracking-wide w-full sm:w-auto"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              Quero minha mentoria
            </motion.a>
          </div>

          <p className="text-muted-foreground text-sm mt-8">
            Vagas limitadas · Mentoria personalizada
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;

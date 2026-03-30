import { motion, useReducedMotion } from "framer-motion";
import { TrendingUp, CheckCircle, Zap, Wallet } from "lucide-react";

const cards = [
  {
    icon: TrendingUp,
    title: "Mais faturamento",
    description: "Sem aumentar equipe ou investir mais em ads",
  },
  {
    icon: CheckCircle,
    title: "Método validado",
    description: "Aplicado e testado por Walter em empresas reais",
  },
  {
    icon: Zap,
    title: "Resultado rápido",
    description: "Primeiros resultados ainda nas primeiras semanas",
  },
  {
    icon: Wallet,
    title: "Zero em publicidade",
    description: "Mais faturamento sem gastar mais um real em anúncios",
  },
];

const subtitleBlocks = [
  { text: "O Método VENCER fez Walter Cincinatto faturar", highlight: false },
  { text: "mais de R$ 200K/mês", highlight: true },
  { text: "e está fazendo empresas como a sua", highlight: false },
  { text: "crescerem até 30%", highlight: true },
  { text: "sem contratar ninguém novo e sem investir mais em ads.", highlight: false },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

const lineVariants = {
  hidden: { scaleX: 0, opacity: 0 },
  visible: { scaleX: 1, opacity: 1, transition: { duration: 0.5, ease: "easeOut" } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
};

const PreCTASection = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="pt-24 pb-8 relative overflow-hidden"
      style={{ background: "#0B1929" }}
    >
      {/* Ambient glow blobs */}
      {!reduceMotion && (
        <>
          <motion.div
            aria-hidden
            className="pointer-events-none absolute"
            style={{
              width: 520,
              height: 520,
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(224,103,60,0.13) 0%, transparent 70%)",
              top: "10%",
              left: "50%",
              translateX: "-50%",
              filter: "blur(40px)",
            }}
            animate={{ scale: [1, 1.08, 1], opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            aria-hidden
            className="pointer-events-none absolute"
            style={{
              width: 280,
              height: 280,
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(224,103,60,0.08) 0%, transparent 70%)",
              bottom: "5%",
              left: "10%",
              filter: "blur(60px)",
            }}
            animate={{ y: [0, -18, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
        </>
      )}

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          className="flex flex-col items-center text-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {/* Decorative line — animates width from 0 */}
          <motion.div
            variants={lineVariants}
            style={{
              width: 48,
              height: 2,
              background: "#E0673C",
              borderRadius: 2,
              marginBottom: 20,
              transformOrigin: "left center",
            }}
          />

          {/* Label */}
          <motion.span
            variants={itemVariants}
            className="font-bold mb-5"
            style={{
              color: "#E0673C",
              fontSize: "0.75rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
            }}
          >
            O QUE NINGUÉM TE CONTOU
          </motion.span>

          {/* Title */}
          <motion.h2
            variants={itemVariants}
            className="font-black mb-6"
            style={{
              fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
              lineHeight: 1.25,
              color: "#FFFFFF",
            }}
          >
            Seu time não vende mais porque{" "}
            <span style={{ color: "#E0673C" }}>falta método.</span>
            <br />
            Não porque falta cliente.
          </motion.h2>

          {/* Subtitle blocks */}
          <div
            className="flex flex-col items-center gap-3 mb-12"
            style={{ maxWidth: 680 }}
          >
            {subtitleBlocks.map(({ text, highlight }, i) =>
              highlight ? (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 14, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: 0.3 + i * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{
                    display: "inline-block",
                    color: "#E0673C",
                    fontWeight: 800,
                    fontSize: "clamp(1.6rem, 3.5vw, 2.2rem)",
                    lineHeight: 1.15,
                    letterSpacing: "-0.01em",
                    textShadow: "0 0 32px rgba(224,103,60,0.35)",
                  }}
                >
                  {text}
                </motion.span>
              ) : (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.45,
                    delay: 0.25 + i * 0.1,
                    ease: "easeOut",
                  }}
                  style={{
                    display: "inline-block",
                    color: "#CBD5E1",
                    fontWeight: 400,
                    fontSize: "clamp(0.95rem, 1.5vw, 1.1rem)",
                    lineHeight: 1.6,
                  }}
                >
                  {text}
                </motion.span>
              )
            )}
          </div>

          {/* Benefit cards */}
          <div
            className="w-full flex flex-col md:flex-row gap-6 justify-center"
            style={{ maxWidth: 900 }}
          >
            {cards.map(({ icon: Icon, title, description }, i) => (
              <motion.div
                key={i}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                whileHover={
                  reduceMotion
                    ? {}
                    : {
                        y: -6,
                        boxShadow: "0 0 28px rgba(224,103,60,0.2), 0 8px 32px rgba(0,0,0,0.3)",
                        borderColor: "rgba(224,103,60,0.3)",
                        transition: { duration: 0.25 },
                      }
                }
                className="flex flex-col items-center text-center cursor-default"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 12,
                  padding: 24,
                  flex: 1,
                  transition: "border-color 0.25s",
                }}
              >
                <motion.div
                  whileHover={reduceMotion ? {} : { scale: 1.15, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300, damping: 15 }}
                  style={{ marginBottom: 12 }}
                >
                  <Icon size={28} style={{ color: "#E0673C" }} />
                </motion.div>
                <p
                  className="font-bold mb-2"
                  style={{ color: "#FFFFFF", fontSize: "1rem" }}
                >
                  {title}
                </p>
                <p style={{ color: "#94A3B8", fontSize: "0.875rem" }}>
                  {description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PreCTASection;

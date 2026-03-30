import { motion } from "framer-motion";

const quotes = [
  "O vendedor comum tira pedidos. O vendedor memorável desperta possibilidades.",
  "Não existe venda sem história. Não existe história sem gente.",
  "A venda que transforma o cliente também transforma o vendedor.",
  "Quando você marca um cliente, você marca um mercado.",
];

const QuotesSection = () => {
  return (
    <section className="py-24 lg:py-32 relative overflow-hidden section-light">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[2px]"
        style={{ background: "linear-gradient(90deg, transparent, rgba(255,107,53,0.2), transparent)" }} />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-14"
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
              Pensamentos que Transformam
            </span>
          </div>
          <h2 className="font-display text-2xl md:text-3xl font-black tracking-tight" style={{ color: "#1a1a2e" }}>
            A filosofia por trás do{" "}
            <span className="gradient-text">Método VENCER</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5 max-w-4xl mx-auto">
          {quotes.map((quote, i) => (
            <motion.blockquote
              key={i}
              className="p-7 relative rounded-2xl transition-all duration-300 hover:-translate-y-1 group"
              style={{
                background: "rgba(255,255,255,0.85)",
                backdropFilter: "blur(16px)",
                border: "1px solid rgba(0,0,0,0.06)",
                boxShadow: "0 2px 4px rgba(0,0,0,0.04), 0 8px 20px rgba(0,0,0,0.06)",
              }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              {/* Hover accent */}
              <div className="absolute top-0 left-0 right-0 h-[2px] rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: "linear-gradient(90deg, transparent, rgba(255,107,53,0.5), transparent)" }} />

              <span className="quote-mark" style={{ color: "rgba(224,103,60,0.18)" }}>"</span>
              <p className="italic text-base pl-8 pt-4 leading-relaxed"
                style={{ fontFamily: "'Georgia', serif", color: "#2a2a3e" }}>
                {quote}
              </p>
              <p className="text-xs font-bold mt-4 pl-8" style={{ color: "#E0673C" }}>
                — Walter Cincinatto
              </p>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
};

export default QuotesSection;

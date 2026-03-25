import { motion } from "framer-motion";

const quotes = [
  "O vendedor comum tira pedidos. O vendedor memorável desperta possibilidades.",
  "Não existe venda sem história. Não existe história sem gente.",
  "A venda que transforma o cliente também transforma o vendedor.",
  "Quando você marca um cliente, você marca um mercado.",
];

const QuotesSection = () => {
  return (
    <section className="py-24 lg:py-32 relative overflow-hidden bg-[#F8F6F3]">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {quotes.map((quote, i) => (
            <motion.blockquote
              key={i}
              className="p-7 relative rounded-2xl transition-all duration-300 hover:-translate-y-1"
              style={{
                background: "rgba(255,255,255,0.7)",
                backdropFilter: "blur(16px)",
                border: "1px solid rgba(0,0,0,0.06)",
                boxShadow: "0 4px 6px rgba(0,0,0,0.04), 0 10px 20px rgba(0,0,0,0.06)",
              }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
            >
              <span className="quote-mark" style={{ color: "rgba(224,103,60,0.25)" }}>"</span>
              <p className="font-display italic text-lg pl-8 pt-4 leading-relaxed" style={{ color: "#1a1a2e" }}>
                {quote}
              </p>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
};

export default QuotesSection;

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const videos = [
  {
    id: "GEwX6HoJApw",
    url: "https://www.youtube.com/embed/GEwX6HoJApw",
    name: "Depoimento 1",
    role: "Empresário",
    result: "Resultados reais",
  },
  {
    id: "bHdYlsu_Tuk",
    url: "https://www.youtube.com/embed/bHdYlsu_Tuk",
    name: "Depoimento 2",
    role: "Empresário",
    result: "Resultados reais",
  },
  {
    id: "AeKqdKaj8h8",
    url: "https://www.youtube.com/embed/AeKqdKaj8h8",
    name: "Depoimento 3",
    role: "Empresário",
    result: "Resultados reais",
  },
];

const VideoTestimonialsSection = () => {
  return (
    <section className="py-24 lg:py-32 section-deep relative overflow-hidden">
      <div className="orb orb-orange w-[500px] h-[500px] -right-48 top-10" />
      <div className="orb orb-blue w-[400px] h-[400px] -left-28 bottom-10" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex justify-center mb-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest"
              style={{
                background: "rgba(255,107,53,0.12)",
                border: "1px solid rgba(255,107,53,0.25)",
                color: "#FF8C42",
              }}>
              <span className="w-1.5 h-1.5 rounded-full bg-primary inline-block" />
              Depoimentos
            </span>
          </div>

          <h2
            className="font-display text-3xl md:text-4xl lg:text-5xl font-black mb-4"
            style={{ letterSpacing: "-0.02em" }}
          >
            O que dizem os{" "}
            <span className="gradient-text">empresários</span> que passaram
            pelo método
          </h2>

          <div className="section-divider mx-auto mt-6 mb-5" />

          {/* Stars */}
          <div className="flex justify-center gap-1 mb-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-primary text-primary" />
            ))}
          </div>

          <p className="text-muted-foreground text-base font-light">
            Resultados reais de quem aplicou o Método VENCER
          </p>
        </motion.div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 max-w-5xl mx-auto mt-12">
          {videos.map((video, i) => (
            <motion.div
              key={video.id}
              className="group relative flex flex-col"
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: i * 0.12,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
            >
              {/* Glow */}
              <div
                className="absolute -inset-1 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"
                style={{
                  background: "linear-gradient(135deg, rgba(224,103,60,0.2), rgba(59,130,246,0.1))",
                }}
              />

              {/* Card */}
              <div className="relative glass-card overflow-hidden group-hover:border-primary/40 transition-all duration-500 flex flex-col">
                {/* Top accent */}
                <div className="h-[2px] w-full"
                  style={{ background: "linear-gradient(90deg, transparent, hsl(var(--primary) / 0.5), transparent)" }} />

                {/* Video */}
                <div className="relative w-full" style={{ aspectRatio: "9/16" }}>
                  <iframe
                    src={video.url}
                    title={video.name}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 w-full h-full"
                    loading="lazy"
                  />
                </div>

              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VideoTestimonialsSection;

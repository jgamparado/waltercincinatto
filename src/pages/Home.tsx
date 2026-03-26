import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import walterProfile from "@/assets/walter-profile.jpg";
import { ArrowRight } from "lucide-react";
import slide1 from "@/assets/slide-1.png";
import slide2 from "@/assets/slide-2.png";
import slide3 from "@/assets/slide-3.png";
import slide4 from "@/assets/slide-4.png";

const slideshowImages = [slide1, slide2, slide3, slide4];

const links = [
  {
    href: "/lp",
    emoji: "🔥",
    label: "Mentoria Vendedor Memorável",
    highlight: true,
  },
  {
    href: "#",
    emoji: "📘",
    label: "Ebook",
    highlight: false,
  },
  {
    href: "#",
    emoji: "🎓",
    label: "Treinamentos",
    highlight: false,
  },
];

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slideshowImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="min-h-screen bg-background flex flex-col items-center relative overflow-hidden">
      {/* Slideshow Background */}
      <div className="fixed inset-0 z-0">
        {slideshowImages.map((src, index) => (
          <div
            key={index}
            className="absolute inset-0 transition-opacity duration-[1500ms] ease-in-out"
            style={{ opacity: currentSlide === index ? 1 : 0 }}
          >
            <img
              src={src}
              alt=""
              className="w-full h-full object-cover"
              style={{
                animation: currentSlide === index ? "kenburns 5s ease-in-out forwards" : "none",
              }}
            />
          </div>
        ))}
        {/* Dark overlay */}
        <div className="absolute inset-0" style={{ backgroundColor: "rgba(15, 20, 40, 0.78)" }} />
      </div>
      {/* Background ambient lights */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute top-1/2 -left-32 w-[300px] h-[400px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[250px] h-[350px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Profile Section */}
      <motion.div
        className="flex flex-col items-center pt-16 pb-2 px-6 w-full max-w-md relative z-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Avatar */}
        <div className="relative mb-4">
          <div className="absolute inset-0 rounded-full blur-2xl scale-150" style={{ background: "conic-gradient(from 45deg, #f9ce34, #ee2a7b, #6228d7, #f9ce34)" , opacity: 0.35 }} />
          <div className="relative w-24 h-24 rounded-full p-[3px] shadow-[0_0_40px_rgba(238,42,123,0.35)]" style={{ background: "conic-gradient(from 45deg, #f9ce34, #ee2a7b, #6228d7, #f9ce34)" }}>
            <img
              src={walterProfile}
              alt="Walter Cincinatto"
              className="w-full h-full rounded-full object-cover border-[3px] border-background"
            />
          </div>
        </div>

        <p className="text-foreground font-bold text-xl tracking-wide mb-1" style={{ fontFamily: "'Montserrat', sans-serif" }}>
          @waltercincinatto
        </p>
        <p className="text-muted-foreground font-display text-sm">
          Vendedor Memorável
        </p>
      </motion.div>

      {/* Divider label */}
      <motion.div
        className="flex items-center gap-3 my-8 relative z-10"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <div className="h-px w-8 bg-gradient-to-r from-transparent to-primary/40" />
        <span className="text-foreground font-display font-semibold text-xs uppercase tracking-[0.2em]">
          Links que podem te ajudar
        </span>
        <div className="h-px w-8 bg-gradient-to-l from-transparent to-primary/40" />
      </motion.div>

      {/* Link cards */}
      <div className="w-full max-w-md px-6 space-y-3 mb-10 relative z-10">
        {links.map((link, i) => (
          <motion.a
            key={link.label}
            href={link.href}
            className={`group relative flex items-center gap-4 w-full rounded-2xl backdrop-blur-md transition-all duration-300 px-5 py-4 overflow-hidden ${
              link.highlight
                ? "bg-gradient-to-r from-primary/20 via-primary/10 to-transparent border border-primary/40 shadow-[0_0_20px_rgba(224,103,60,0.1)] hover:border-primary/70 hover:shadow-[0_0_35px_rgba(224,103,60,0.25)]"
                : "bg-card/40 border border-border/30 hover:border-primary/40 hover:shadow-[0_0_25px_rgba(224,103,60,0.12)] hover:bg-card/60"
            }`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            {/* Hover shimmer */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-transparent via-white/[0.04] to-transparent pointer-events-none" />

            <span className="text-2xl shrink-0">{link.emoji}</span>
            <span className="text-foreground font-display font-extrabold text-sm tracking-wide uppercase flex-1">
              {link.label}
            </span>
            <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all duration-300" />
          </motion.a>
        ))}
      </div>

      {/* Bottom gradient fade */}
      <div className="w-full max-w-md px-6 pb-12 relative z-10">
        <div className="h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      </div>
    </main>
  );
};

export default Home;

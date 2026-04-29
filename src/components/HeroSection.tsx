import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import capaImg from "@/assets/capa-landing-page.png";
import walterMobile from "@/assets/walter-mobile.png";
import logoVertical from "@/assets/logo-vertical.png";

const HeroSection = () => {
  return (
    <section className="relative w-full overflow-hidden">
      {/* ── MOBILE: image + gradient fade into text ── */}
      <div className="block lg:hidden">
        <div className="relative">
          <img
            src={walterMobile}
            alt="Walter Cincinatto"
            className="w-full h-auto object-contain"
          />
          {/* Gradient fade from chest area down */}
          <div className="absolute bottom-0 left-0 right-0 h-[55%] bg-gradient-to-t from-background via-background/90 to-transparent" />
        </div>

        <div className="relative -mt-32 z-10 px-6 pb-10 text-center">
          <motion.img
            src={logoVertical}
            alt="Logo"
            className="mx-auto w-48 mb-4 opacity-90"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 0.9, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          />
          <motion.span
            className="inline-block text-primary font-display font-bold tracking-[0.3em] uppercase text-xs mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Walter Cincinatto
          </motion.span>

          <motion.h1
            className="font-display text-3xl font-black leading-[1.08] mb-6 tracking-tight text-foreground"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            Quando você vira referência,{" "}
            a{" "}
            <span className="text-primary">VENDA</span>{" "}
            vira consequência!
          </motion.h1>

          <motion.p
            className="text-lg text-muted-foreground leading-relaxed mb-10"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
          >
            "Não é sobre falar mais. É sobre ser inesquecível."
          </motion.p>

          <motion.div
            className="flex items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <a
              href="#formulario"
              className="hero-cta inline-block text-primary-foreground font-display font-bold text-base lg:text-xl px-10 lg:px-16 py-4 lg:py-6 rounded-xl uppercase tracking-wide"
            >
              Quero minha mentoria
            </a>
          </motion.div>

          <motion.div
            className="mt-8 flex items-center justify-center gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.2 }}
          >
            <ArrowDown className="w-4 h-4 animate-bounce text-primary" />
            <span className="text-sm text-muted-foreground">Role para descobrir</span>
          </motion.div>
        </div>
      </div>

      {/* ── DESKTOP: background image + text ── */}
      <div className="hidden lg:block relative w-full h-[900px]">
        <img
          src={capaImg}
          alt="Walter Cincinatto"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Subtle left-side overlay for text readability only */}
        <div className="absolute inset-0 bg-gradient-to-r from-background/70 via-transparent to-transparent w-1/2" />

        {/* Text content */}
        <div className="container relative z-20 mx-auto px-6 h-full flex items-center">
          <div className="max-w-xl lg:max-w-2xl">
            <motion.img
              src={logoVertical}
              alt="Logo"
              className="w-56 mb-4 opacity-90"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 0.9, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            />
            <motion.span
              className="inline-block text-primary font-display font-bold tracking-[0.3em] uppercase text-xs mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Walter Cincinatto
            </motion.span>

            <motion.h1
              className="font-display text-4xl md:text-5xl lg:text-[3.5rem] xl:text-[4rem] font-black leading-[1.08] mb-6 tracking-tight text-foreground"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              Quando você vira referência,{" "}
              <br className="hidden md:block" />
              a{" "}
              <span className="text-primary">VENDA</span>{" "}
              vira consequência!
            </motion.h1>

            <motion.p
              className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-10 max-w-lg"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
            >
              "Não é sobre falar mais. É sobre ser inesquecível."
            </motion.p>

            <motion.div
              className="flex items-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <a
                href="#formulario"
                className="hero-cta inline-block text-primary-foreground font-display font-bold text-base lg:text-xl px-10 lg:px-16 py-4 lg:py-6 rounded-xl uppercase tracking-wide"
              >
                Quero minha mentoria
              </a>
            </motion.div>

            <motion.div
              className="mt-8 flex items-center gap-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 1.2 }}
            >
              <ArrowDown className="w-4 h-4 animate-bounce text-primary" />
              <span className="text-sm text-muted-foreground">Role para descobrir</span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

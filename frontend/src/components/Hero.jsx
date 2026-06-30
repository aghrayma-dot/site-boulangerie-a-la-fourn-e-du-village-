import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Star, MapPin, Croissant, ArrowRight } from "lucide-react";
import { BAKERY, IMAGES } from "../data";

export const Hero = () => {
  const [offset, setOffset] = useState(0);
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  const rating = BAKERY.rating.toString().replace(".", ",");

  useEffect(() => {
    const onScroll = () => setOffset(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const badges = [
    { icon: Star, label: `${rating}/5 · ${BAKERY.reviewsCount} avis` },
    { icon: MapPin, label: "Gennevilliers" },
    { icon: Croissant, label: "Sur place ou à emporter" },
  ];

  const ease = [0.22, 1, 0.36, 1];

  return (
    <section id="accueil" data-testid="hero-section" className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={IMAGES.hero}
          alt="Pains frais"
          className="w-full h-[125%] object-cover"
          style={{ transform: `translateY(${offset * 0.22}px) scale(1.08)` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
      </div>

      <div className="relative z-10 max-w-[1280px] mx-auto px-6 md:px-10 w-full pt-28">
        <motion.span
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }}
          className="inline-block uppercase text-[0.7rem] tracking-[0.28em] font-semibold text-white/70"
        >
          Boulangerie artisanale — Gennevilliers
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.08, ease }}
          className="font-heading font-light text-[2.75rem] sm:text-6xl lg:text-7xl xl:text-[5.5rem] leading-[0.98] text-white max-w-4xl mt-5"
        >
          La Fournée<br />du Village
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.18, ease }}
          className="mt-7 text-base md:text-lg leading-relaxed text-white/75 max-w-md font-light"
        >
          Pain artisanal, viennoiseries et pâtisseries préparés chaque jour à Gennevilliers.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.28, ease }}
          className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3"
        >
          {badges.map((b) => (
            <div key={b.label} className="flex items-center gap-2 text-white/75 text-[13px]">
              <b.icon className="w-4 h-4 text-white/55" strokeWidth={1.75} /> {b.label}
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.38, ease }}
          className="mt-10 flex flex-wrap items-center gap-3"
        >
          <button data-testid="hero-products-button" onClick={() => go("produits")} className="btn-light group">
            Voir nos produits
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" strokeWidth={2} />
          </button>
          <a href={BAKERY.mapsUrl} target="_blank" rel="noopener noreferrer" data-testid="hero-directions-button" className="btn-ghost-light">
            Itinéraire
          </a>
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-px h-12 bg-gradient-to-b from-white/0 to-white/40" />
    </section>
  );
};

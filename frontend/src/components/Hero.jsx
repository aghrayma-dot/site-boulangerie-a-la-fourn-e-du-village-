import { Star, MapPin, ArrowRight } from "lucide-react";
import { BAKERY, IMAGES } from "../data";

export const Hero = () => {
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="accueil" data-testid="hero-section" className="relative pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div style={{ animation: "fadeUp 0.8s ease-out both" }}>
          <span className="inline-block uppercase text-xs tracking-[0.25em] text-[#C57B43] font-medium mb-5">
            {BAKERY.tagline} · Gennevilliers
          </span>
          <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-semibold leading-[0.95] tracking-tight text-[#2A2624]">
            Le goût du pain<br />fait maison
          </h1>
          <p className="mt-6 text-base md:text-lg leading-relaxed text-[#5C5652] max-w-md">
            Chaque jour, nous pétrissons, façonnons et cuisons sur place pour vous offrir des
            pains, viennoiseries et pâtisseries d'exception.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              data-testid="hero-products-button"
              onClick={() => go("produits")}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#C57B43] text-white font-medium hover:bg-[#8B5A33] hover:-translate-y-0.5 transition-all"
            >
              Découvrir nos produits <ArrowRight className="w-4 h-4" />
            </button>
            <button
              data-testid="hero-contact-button"
              onClick={() => go("contact")}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#C57B43] text-[#8B5A33] font-medium hover:bg-[#F4EDE3] transition-all"
            >
              Nous trouver
            </button>
          </div>

          <div className="mt-9 flex items-center gap-6">
            <div className="flex items-center gap-2" data-testid="hero-rating">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className={`w-4 h-4 ${i <= Math.round(BAKERY.rating) ? "fill-[#C57B43] text-[#C57B43]" : "text-[#E5D9C5]"}`} />
                ))}
              </div>
              <span className="text-sm text-[#5C5652]"><strong className="text-[#2A2624]">{BAKERY.rating}</strong> · {BAKERY.reviewsCount} avis</span>
            </div>
            <div className="hidden sm:flex items-center gap-1.5 text-sm text-[#5C5652]">
              <MapPin className="w-4 h-4 text-[#C57B43]" /> Gennevilliers
            </div>
          </div>
        </div>

        <div className="relative" style={{ animation: "fadeUp 1s ease-out both" }}>
          <div className="relative rounded-[2rem] overflow-hidden aspect-[4/5] shadow-xl">
            <img src={IMAGES.hero} alt="Pains frais" className="w-full h-full object-cover" />
          </div>
          <div className="absolute -bottom-6 -left-6 hidden md:block bg-[#FAF7F2] border border-[#E5D9C5] rounded-2xl px-6 py-4 shadow-lg">
            <p className="font-heading text-3xl font-semibold text-[#C57B43]">100%</p>
            <p className="text-sm text-[#5C5652]">Fait maison</p>
          </div>
        </div>
      </div>
    </section>
  );
};

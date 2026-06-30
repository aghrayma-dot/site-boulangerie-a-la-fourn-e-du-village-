import { IMAGES, BAKERY } from "../data";
import { Reveal } from "./Reveal";

const features = [
  { k: "Fait maison", v: "Pétri et cuit sur place chaque jour." },
  { k: "Toute la journée", v: "Des fournées régulières du matin au soir." },
  { k: "Sur place", v: BAKERY.amenity },
];

export const About = () => {
  return (
    <section id="apropos" data-testid="about-section" className="py-24 md:py-32">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <Reveal className="relative lg:col-span-6 order-2 lg:order-1">
          <div className="rounded-[20px] overflow-hidden aspect-[4/5]">
            <img src={IMAGES.about} alt="Notre atelier" className="w-full h-full object-cover hover:scale-[1.04] transition-transform duration-[900ms]" />
          </div>
          <div className="absolute -bottom-8 -right-3 md:-right-10 w-40 h-52 rounded-[16px] overflow-hidden border-[5px] border-white shadow-[0_24px_60px_-28px_rgba(0,0,0,0.3)] hidden sm:block">
            <img src={IMAGES.interior} alt="Notre boutique" className="w-full h-full object-cover" />
          </div>
        </Reveal>

        <Reveal delay={0.12} className="lg:col-span-6 order-1 lg:order-2">
          <span className="label-eyebrow">À propos</span>
          <h2 className="font-heading font-light text-4xl md:text-5xl lg:text-[3.5rem] leading-[1.04] text-[#1E1A17] mt-4">
            Une boulangerie de village au cœur de Gennevilliers
          </h2>
          <p className="mt-6 text-[#6B635C] text-base md:text-lg leading-relaxed max-w-xl">
            À La Fournée du Village, nous perpétuons les gestes de la boulangerie artisanale.
            Du choix des farines au façonnage à la main, chaque produit est le fruit d'un
            travail passionné. Installez-vous dans notre coin places assises pour savourer
            une viennoiserie tout juste sortie du four, dans une ambiance chaleureuse.
          </p>

          <div className="mt-10 grid sm:grid-cols-3 gap-x-8 gap-y-8 border-t border-[#ECE4D8] pt-8">
            {features.map((f) => (
              <div key={f.k} data-testid={`about-feature-${f.k}`}>
                <h3 className="font-heading text-lg font-medium text-[#1E1A17]">{f.k}</h3>
                <p className="text-sm text-[#6B635C] mt-1.5 leading-relaxed">{f.v}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

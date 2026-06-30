import { Wheat, Coffee, MapPin, Star, ChefHat, Smile } from "lucide-react";
import { Reveal } from "./Reveal";

const reasons = [
  { icon: Wheat, title: "Préparé chaque jour", text: "Pétris, façonnés et cuits sur place du matin au soir." },
  { icon: Coffee, title: "Places assises", text: "Installez-vous pour savourer une viennoiserie au chaud." },
  { icon: MapPin, title: "Au cœur de Gennevilliers", text: "63 rue Pierre Timbaud, facile d'accès dans le quartier." },
  { icon: Star, title: "Plus de 350 avis", text: "Une note de 4,1/5 sur 354 avis Google." },
  { icon: ChefHat, title: "Savoir-faire artisanal", text: "Des gestes traditionnels et des recettes maison." },
  { icon: Smile, title: "Accueil chaleureux", text: "Un service souriant et de proximité, chaque jour." },
];

export const WhyUs = () => {
  return (
    <section data-testid="whyus-section" className="py-24 md:py-32 bg-[#FAF7F3]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <Reveal className="max-w-2xl mb-14 md:mb-20">
          <span className="label-eyebrow">Nos engagements</span>
          <h2 className="font-heading font-light text-4xl md:text-5xl lg:text-[3.5rem] leading-[1.02] text-[#1E1A17] mt-4">
            Pourquoi nous choisir
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
          {reasons.map((r, idx) => (
            <Reveal key={r.title} delay={(idx % 3) * 0.07}>
              <div data-testid={`whyus-card-${idx}`} className="group">
                <r.icon className="w-6 h-6 text-[#B07A4B] transition-transform duration-400 group-hover:-translate-y-0.5" strokeWidth={1.5} />
                <h3 className="font-heading text-xl font-medium text-[#1E1A17] mt-5">{r.title}</h3>
                <p className="mt-2 text-[#6B635C] text-sm leading-relaxed max-w-xs">{r.text}</p>
                <div className="mt-5 h-px w-10 bg-[#E3D8C8] group-hover:w-16 transition-all duration-500" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

import { Wheat, Clock, Armchair } from "lucide-react";
import { IMAGES, BAKERY } from "../data";

const features = [
  { icon: Wheat, title: "Fait maison", text: "Pétri et cuit sur place chaque jour." },
  { icon: Clock, title: "Frais toute la journée", text: "Des fournées régulières du matin au soir." },
  { icon: Armchair, title: "Sur place", text: BAKERY.amenity },
];

export const About = () => {
  return (
    <section id="apropos" data-testid="about-section" className="py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-14 items-center">
        <div className="relative">
          <div className="rounded-[2rem] overflow-hidden aspect-square shadow-xl">
            <img src={IMAGES.about} alt="Notre atelier" className="w-full h-full object-cover" />
          </div>
          <div className="absolute -bottom-6 -right-6 w-40 h-40 rounded-2xl overflow-hidden border-4 border-[#FAF7F2] shadow-lg hidden md:block">
            <img src={IMAGES.interior} alt="Notre boutique" className="w-full h-full object-cover" />
          </div>
        </div>

        <div>
          <span className="uppercase text-xs tracking-[0.25em] text-[#C57B43] font-medium">À propos</span>
          <h2 className="font-heading text-4xl md:text-5xl font-semibold tracking-tight text-[#2A2624] mt-3">
            Une boulangerie de village au cœur de Gennevilliers
          </h2>
          <p className="mt-5 text-[#5C5652] text-lg leading-relaxed">
            À la Fournée du Village, nous perpétuons les gestes de la boulangerie artisanale.
            Du choix des farines au façonnage à la main, chaque produit est le fruit d'un
            travail passionné. Installez-vous dans notre coin places assises pour savourer
            une viennoiserie tout juste sortie du four.
          </p>

          <div className="mt-9 grid sm:grid-cols-3 gap-6">
            {features.map((f) => (
              <div key={f.title} data-testid={`about-feature-${f.title}`} className="">
                <f.icon className="w-7 h-7 text-[#C57B43]" strokeWidth={1.5} />
                <h3 className="font-heading text-xl font-semibold text-[#2A2624] mt-3">{f.title}</h3>
                <p className="text-sm text-[#5C5652] mt-1">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

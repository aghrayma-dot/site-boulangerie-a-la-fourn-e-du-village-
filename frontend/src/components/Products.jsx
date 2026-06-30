import { ArrowUpRight } from "lucide-react";
import { PRODUCTS } from "../data";
import { Reveal } from "./Reveal";

export const Products = () => {
  return (
    <section id="produits" data-testid="products-section" className="py-24 md:py-32">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-20">
          <div className="max-w-xl">
            <span className="label-eyebrow">Notre vitrine</span>
            <h2 className="font-heading font-light text-4xl md:text-5xl lg:text-[3.5rem] leading-[1.02] text-[#1E1A17] mt-4">
              Nos produits
            </h2>
          </div>
          <p className="text-[#6B635C] text-base leading-relaxed max-w-sm md:text-right">
            Des recettes traditionnelles, des ingrédients sélectionnés et une cuisson sur place tout au long de la journée.
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {PRODUCTS.map((p, idx) => (
            <Reveal key={p.title} delay={(idx % 3) * 0.08}>
              <article
                data-testid={`product-card-${idx}`}
                className="group relative rounded-[18px] overflow-hidden aspect-[4/5] cursor-pointer"
              >
                <img
                  src={p.img}
                  alt={p.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.06] transition-transform duration-[900ms] ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <div className="flex items-center justify-between">
                    <h3 className="font-heading text-2xl font-medium text-white">{p.title}</h3>
                    <span className="w-9 h-9 rounded-full border border-white/25 flex items-center justify-center group-hover:bg-white group-hover:border-white transition-all duration-400">
                      <ArrowUpRight className="w-4 h-4 text-white group-hover:text-[#1E1A17] transition-colors" strokeWidth={1.75} />
                    </span>
                  </div>
                  <p className="mt-2 text-white/75 text-[13px] leading-relaxed max-w-xs opacity-0 group-hover:opacity-100 translate-y-1.5 group-hover:translate-y-0 transition-all duration-500">
                    {p.desc}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

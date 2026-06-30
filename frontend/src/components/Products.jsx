import { Check } from "lucide-react";
import { PRODUCTS } from "../data";

export const Products = () => {
  return (
    <section id="produits" data-testid="products-section" className="py-24 bg-[#F4EDE3]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="max-w-2xl mb-16">
          <span className="uppercase text-xs tracking-[0.25em] text-[#C57B43] font-medium">Notre savoir-faire</span>
          <h2 className="font-heading text-4xl md:text-5xl font-semibold tracking-tight text-[#2A2624] mt-3">
            Nos produits
          </h2>
          <p className="mt-4 text-[#5C5652] text-lg">
            Des recettes traditionnelles, des ingrédients sélectionnés et une cuisson sur place tout au long de la journée.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {PRODUCTS.map((p, idx) => (
            <article
              key={p.title}
              data-testid={`product-card-${idx}`}
              className="group bg-[#FAF7F2] rounded-2xl overflow-hidden border border-[#E5D9C5] hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img src={p.img} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-7">
                <h3 className="font-heading text-2xl font-semibold text-[#2A2624]">{p.title}</h3>
                <p className="mt-2 text-[#5C5652] text-sm leading-relaxed">{p.desc}</p>
                <ul className="mt-5 space-y-2">
                  {p.items.map((it) => (
                    <li key={it} className="flex items-center gap-2 text-sm text-[#2A2624]">
                      <Check className="w-4 h-4 text-[#C57B43]" /> {it}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

import { Star, Quote } from "lucide-react";
import { REVIEWS, BAKERY } from "../data";

export const Reviews = () => {
  return (
    <section id="avis" data-testid="reviews-section" className="py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-xl">
            <span className="uppercase text-xs tracking-[0.25em] text-[#C57B43] font-medium">Ils nous adorent</span>
            <h2 className="font-heading text-4xl md:text-5xl font-semibold tracking-tight text-[#2A2624] mt-3">
              Avis de nos clients
            </h2>
          </div>
          <div data-testid="reviews-summary" className="flex items-center gap-4 bg-[#F4EDE3] border border-[#E5D9C5] rounded-2xl px-6 py-4">
            <p className="font-heading text-5xl font-semibold text-[#C57B43]">{BAKERY.rating}</p>
            <div>
              <div className="flex">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className={`w-4 h-4 ${i <= Math.round(BAKERY.rating) ? "fill-[#C57B43] text-[#C57B43]" : "text-[#E5D9C5]"}`} />
                ))}
              </div>
              <p className="text-sm text-[#5C5652] mt-1">{BAKERY.reviewsCount} avis Google</p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {REVIEWS.map((r, idx) => (
            <article
              key={idx}
              data-testid={`review-card-${idx}`}
              className="bg-[#FAF7F2] border border-[#E5D9C5] rounded-2xl p-6 hover:-translate-y-1 hover:shadow-lg transition-all"
            >
              <Quote className="w-8 h-8 text-[#C57B43]/30" />
              <div className="flex mt-3 mb-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className={`w-4 h-4 ${i <= r.rating ? "fill-[#C57B43] text-[#C57B43]" : "text-[#E5D9C5]"}`} />
                ))}
              </div>
              <p className="text-[#2A2624] text-sm leading-relaxed">"{r.text}"</p>
              <p className="mt-4 font-medium text-[#8B5A33]">{r.name}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

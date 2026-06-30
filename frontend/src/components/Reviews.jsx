import { Star, Quote } from "lucide-react";
import { REVIEWS, BAKERY } from "../data";
import { Reveal } from "./Reveal";

const Stars = ({ n, cls = "w-3.5 h-3.5" }) => (
  <div className="flex gap-0.5">
    {[1, 2, 3, 4, 5].map((i) => (
      <Star key={i} className={`${cls} ${i <= Math.round(n) ? "fill-[#B07A4B] text-[#B07A4B]" : "text-[#E3D8C8]"}`} strokeWidth={1.5} />
    ))}
  </div>
);

export const Reviews = () => {
  const rating = BAKERY.rating.toString().replace(".", ",");
  return (
    <section id="avis" data-testid="reviews-section" className="py-24 md:py-32">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14 md:mb-16">
          <div>
            <span className="label-eyebrow">Témoignages</span>
            <h2 className="font-heading font-light text-4xl md:text-5xl lg:text-[3.5rem] leading-[1.02] text-[#1E1A17] mt-4">
              Avis de nos clients
            </h2>
          </div>
          <div data-testid="reviews-summary" className="flex items-center gap-4">
            <span className="font-heading text-5xl font-light text-[#1E1A17]">{rating}</span>
            <div>
              <Stars n={BAKERY.rating} cls="w-4 h-4" />
              <p className="text-sm text-[#6B635C] mt-1.5">sur {BAKERY.reviewsCount} avis Google</p>
            </div>
          </div>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {REVIEWS.map((r, idx) => (
            <Reveal key={idx} delay={(idx % 4) * 0.07}>
              <article data-testid={`review-card-${idx}`} className="card-soft h-full p-6 hover:-translate-y-1">
                <Quote className="w-7 h-7 text-[#E3D8C8]" />
                <div className="mt-4 mb-3"><Stars n={r.rating} /></div>
                <p className="text-[#403A34] text-sm leading-relaxed">"{r.text}"</p>
                <p className="mt-5 text-[13px] font-semibold text-[#1E1A17]">{r.name}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

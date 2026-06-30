import { IMAGES } from "../data";
import { Reveal } from "./Reveal";

export const Gallery = () => {
  const spans = [
    "md:col-span-2 md:row-span-2",
    "md:col-span-1",
    "md:col-span-1",
    "md:col-span-1",
    "md:col-span-1",
    "md:col-span-2",
  ];
  return (
    <section id="galerie" data-testid="gallery-section" className="py-24 md:py-32 bg-[#FAF7F3]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <Reveal className="max-w-xl mb-12 md:mb-16">
          <span className="label-eyebrow">En images</span>
          <h2 className="font-heading font-light text-4xl md:text-5xl lg:text-[3.5rem] leading-[1.02] text-[#1E1A17] mt-4">
            Galerie
          </h2>
          <p className="mt-4 text-[#6B635C] text-base leading-relaxed">Un aperçu de notre boutique et de nos créations gourmandes.</p>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[170px] md:auto-rows-[230px] gap-3 md:gap-4">
          {IMAGES.gallery.map((src, i) => (
            <Reveal
              key={i}
              delay={(i % 4) * 0.06}
              data-testid={`gallery-image-${i}`}
              className={`group relative rounded-[14px] overflow-hidden ${spans[i] || ""}`}
            >
              <img
                src={src}
                alt={`Galerie ${i + 1}`}
                className="w-full h-full object-cover group-hover:scale-[1.07] transition-transform duration-[900ms] ease-out"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

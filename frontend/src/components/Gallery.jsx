import { IMAGES } from "../data";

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
    <section id="galerie" data-testid="gallery-section" className="py-24 bg-[#F4EDE3]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="uppercase text-xs tracking-[0.25em] text-[#C57B43] font-medium">En images</span>
          <h2 className="font-heading text-4xl md:text-5xl font-semibold tracking-tight text-[#2A2624] mt-3">
            Galerie
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] md:auto-rows-[200px] gap-4">
          {IMAGES.gallery.map((src, i) => (
            <div
              key={i}
              data-testid={`gallery-image-${i}`}
              className={`group relative rounded-xl overflow-hidden ${spans[i] || ""}`}
            >
              <img
                src={src}
                alt={`Galerie ${i + 1}`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

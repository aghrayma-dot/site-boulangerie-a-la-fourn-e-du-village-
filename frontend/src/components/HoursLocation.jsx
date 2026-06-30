import { Clock, MapPin, Phone, ArrowRight, Sunrise } from "lucide-react";
import { BAKERY } from "../data";
import { Reveal } from "./Reveal";

export const HoursLocation = () => {
  const today = new Date().getDay();
  const map = [6, 0, 1, 2, 3, 4, 5];
  const todayIdx = map[today];

  return (
    <section id="horaires" data-testid="hours-section" className="py-24 md:py-32 bg-[#FAF7F3]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 grid lg:grid-cols-2 gap-12 lg:gap-16 items-stretch">
        <Reveal>
          <span className="label-eyebrow">Infos pratiques</span>
          <h2 className="font-heading font-light text-4xl md:text-5xl lg:text-[3.5rem] leading-[1.02] text-[#1E1A17] mt-4">
            Horaires & accès
          </h2>
          <p className="mt-5 flex items-start gap-2.5 text-[#6B635C] text-base leading-relaxed max-w-md">
            <Sunrise className="w-5 h-5 text-[#B07A4B] shrink-0 mt-0.5" strokeWidth={1.5} />
            Ouvert tôt le matin pour vous accueillir dès le début de la journée.
          </p>

          <div className="mt-8 card-soft p-7">
            <div className="flex items-center gap-2 mb-5 text-[#1E1A17]">
              <Clock className="w-4 h-4 text-[#B07A4B]" strokeWidth={1.75} />
              <h3 className="font-heading text-lg font-medium">Nos horaires</h3>
            </div>
            <ul className="divide-y divide-[#F0E9DD]">
              {BAKERY.hours.map((h, i) => (
                <li
                  key={h.day}
                  data-testid={`hours-row-${i}`}
                  className={`flex justify-between py-2.5 text-sm ${i === todayIdx ? "font-semibold text-[#1E1A17]" : "text-[#5C544C]"}`}
                >
                  <span>{h.day}{i === todayIdx ? " · Aujourd'hui" : ""}</span>
                  <span className={h.closed ? "text-[#B0563F]" : ""}>{h.time}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5 grid sm:grid-cols-2 gap-3">
            <a href={BAKERY.phoneHref} data-testid="phone-link" className="card-soft flex items-center gap-3 p-4 hover:-translate-y-0.5">
              <Phone className="w-4 h-4 text-[#B07A4B]" strokeWidth={1.75} />
              <div>
                <p className="text-[11px] uppercase tracking-wider text-[#9A9088]">Téléphone</p>
                <p className="font-medium text-[#1E1A17] text-sm">{BAKERY.phone}</p>
              </div>
            </a>
            <a href={BAKERY.mapsUrl} target="_blank" rel="noopener noreferrer" data-testid="address-link" className="card-soft flex items-center gap-3 p-4 hover:-translate-y-0.5">
              <MapPin className="w-4 h-4 text-[#B07A4B]" strokeWidth={1.75} />
              <div>
                <p className="text-[11px] uppercase tracking-wider text-[#9A9088]">Adresse</p>
                <p className="font-medium text-[#1E1A17] text-sm leading-snug">{BAKERY.address}</p>
              </div>
            </a>
          </div>

          <a href={BAKERY.mapsUrl} target="_blank" rel="noopener noreferrer" data-testid="directions-button" className="btn-dark mt-5 group">
            Obtenir l'itinéraire
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" strokeWidth={2} />
          </a>
        </Reveal>

        <Reveal delay={0.12} className="rounded-[18px] overflow-hidden border border-[#ECE4D8] min-h-[460px]">
          <iframe
            title="Localisation"
            data-testid="map-iframe"
            src="https://www.google.com/maps?q=63+rue+Pierre+Timbaud+Gennevilliers&output=embed"
            className="w-full h-full min-h-[460px] grayscale-[0.15]"
            style={{ border: 0 }}
            loading="lazy"
          />
        </Reveal>
      </div>
    </section>
  );
};

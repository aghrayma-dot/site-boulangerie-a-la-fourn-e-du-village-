import { Clock, MapPin, Phone } from "lucide-react";
import { BAKERY } from "../data";

export const HoursLocation = () => {
  const today = new Date().getDay(); // 0 Sun .. 6 Sat
  const map = [6, 0, 1, 2, 3, 4, 5]; // index in BAKERY.hours for JS day
  const todayIdx = map[today];

  return (
    <section id="horaires" data-testid="hours-section" className="py-24 bg-[#F4EDE3]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-10">
        <div>
          <span className="uppercase text-xs tracking-[0.25em] text-[#C57B43] font-medium">Infos pratiques</span>
          <h2 className="font-heading text-4xl md:text-5xl font-semibold tracking-tight text-[#2A2624] mt-3">
            Horaires & accès
          </h2>

          <div className="mt-8 bg-[#FAF7F2] border border-[#E5D9C5] rounded-2xl p-7">
            <div className="flex items-center gap-2 mb-5">
              <Clock className="w-5 h-5 text-[#C57B43]" />
              <h3 className="font-heading text-2xl font-semibold text-[#2A2624]">Nos horaires</h3>
            </div>
            <ul className="divide-y divide-[#E5D9C5]">
              {BAKERY.hours.map((h, i) => (
                <li
                  key={h.day}
                  data-testid={`hours-row-${i}`}
                  className={`flex justify-between py-2.5 text-sm ${i === todayIdx ? "font-semibold text-[#C57B43]" : "text-[#2A2624]"}`}
                >
                  <span>{h.day}{i === todayIdx ? " · Aujourd'hui" : ""}</span>
                  <span className={h.closed ? "text-[#b04a3a]" : ""}>{h.time}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 grid sm:grid-cols-2 gap-4">
            <a href={BAKERY.phoneHref} data-testid="phone-link" className="flex items-center gap-3 bg-[#FAF7F2] border border-[#E5D9C5] rounded-xl p-4 hover:border-[#C57B43] transition-colors">
              <Phone className="w-5 h-5 text-[#C57B43]" />
              <div>
                <p className="text-xs text-[#5C5652]">Téléphone</p>
                <p className="font-medium text-[#2A2624]">{BAKERY.phone}</p>
              </div>
            </a>
            <a
              href="https://www.google.com/maps/search/?api=1&query=63+rue+Pierre+Timbaud+Gennevilliers"
              target="_blank" rel="noopener noreferrer"
              data-testid="address-link"
              className="flex items-center gap-3 bg-[#FAF7F2] border border-[#E5D9C5] rounded-xl p-4 hover:border-[#C57B43] transition-colors"
            >
              <MapPin className="w-5 h-5 text-[#C57B43]" />
              <div>
                <p className="text-xs text-[#5C5652]">Adresse</p>
                <p className="font-medium text-[#2A2624] text-sm">{BAKERY.address}</p>
              </div>
            </a>
          </div>
        </div>

        <div className="rounded-2xl overflow-hidden border border-[#E5D9C5] min-h-[420px]">
          <iframe
            title="Localisation"
            data-testid="map-iframe"
            src="https://www.google.com/maps?q=63+rue+Pierre+Timbaud+Gennevilliers&output=embed"
            className="w-full h-full min-h-[420px]"
            style={{ border: 0 }}
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
};

import { Croissant, MapPin, Phone, Clock } from "lucide-react";
import { BAKERY } from "../data";

export const Footer = () => {
  return (
    <footer data-testid="footer" className="bg-[#2A2624] text-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 grid md:grid-cols-3 gap-10">
        <div>
          <div className="flex items-center gap-2">
            <Croissant className="w-6 h-6 text-[#C57B43]" strokeWidth={1.5} />
            <span className="font-heading text-xl font-semibold">{BAKERY.name}</span>
          </div>
          <p className="mt-4 text-sm text-[#C9C1B8] leading-relaxed max-w-xs">
            Boulangerie artisanale à Gennevilliers. Pains, viennoiseries et pâtisseries faits maison.
          </p>
        </div>

        <div>
          <h4 className="uppercase text-xs tracking-[0.2em] text-[#C57B43] font-medium mb-4">Contact</h4>
          <ul className="space-y-3 text-sm text-[#C9C1B8]">
            <li className="flex items-start gap-2"><MapPin className="w-4 h-4 text-[#C57B43] mt-0.5" /> {BAKERY.address}</li>
            <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-[#C57B43]" /> <a href={BAKERY.phoneHref} className="hover:text-white">{BAKERY.phone}</a></li>
          </ul>
        </div>

        <div>
          <h4 className="uppercase text-xs tracking-[0.2em] text-[#C57B43] font-medium mb-4 flex items-center gap-2"><Clock className="w-4 h-4" /> Horaires</h4>
          <ul className="space-y-1.5 text-sm text-[#C9C1B8]">
            {BAKERY.hours.map((h) => (
              <li key={h.day} className="flex justify-between">
                <span>{h.day}</span>
                <span className={h.closed ? "text-[#e0a08f]" : ""}>{h.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-6 text-center text-sm text-[#9A938B]">
          © {new Date().getFullYear()} {BAKERY.name}. Tous droits réservés.
        </div>
      </div>
    </footer>
  );
};

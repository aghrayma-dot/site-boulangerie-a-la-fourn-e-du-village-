import { MapPin, Phone, Facebook, Instagram } from "lucide-react";
import { BAKERY } from "../data";

export const Footer = () => {
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  return (
    <footer data-testid="footer" className="bg-[#1B1815] text-white">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-16 md:py-20 grid md:grid-cols-12 gap-10">
        <div className="md:col-span-4">
          <span className="font-heading text-xl font-medium">La Fournée du Village</span>
          <p className="mt-4 text-sm text-white/55 leading-relaxed max-w-xs">
            Boulangerie artisanale à Gennevilliers. Pains, viennoiseries et pâtisseries faits maison chaque jour.
          </p>
          <div className="flex items-center gap-3 mt-6">
            <a href="#" data-testid="social-facebook" aria-label="Facebook" className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center hover:bg-white hover:text-[#1B1815] transition-colors">
              <Facebook className="w-4 h-4" strokeWidth={1.75} />
            </a>
            <a href="#" data-testid="social-instagram" aria-label="Instagram" className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center hover:bg-white hover:text-[#1B1815] transition-colors">
              <Instagram className="w-4 h-4" strokeWidth={1.75} />
            </a>
          </div>
        </div>

        <div className="md:col-span-3">
          <h4 className="text-[11px] uppercase tracking-[0.2em] text-white/40 mb-4">Contact</h4>
          <ul className="space-y-3 text-sm text-white/65">
            <li className="flex items-start gap-2"><MapPin className="w-4 h-4 text-white/40 mt-0.5 shrink-0" strokeWidth={1.75} /> {BAKERY.address}</li>
            <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-white/40" strokeWidth={1.75} /> <a href={BAKERY.phoneHref} className="hover:text-white transition-colors">{BAKERY.phone}</a></li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <h4 className="text-[11px] uppercase tracking-[0.2em] text-white/40 mb-4">Horaires</h4>
          <ul className="space-y-1.5 text-sm text-white/65">
            {BAKERY.hours.map((h) => (
              <li key={h.day} className="flex justify-between gap-6">
                <span>{h.day}</span>
                <span className={h.closed ? "text-white/35" : "text-white/80"}>{h.time}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          <h4 className="text-[11px] uppercase tracking-[0.2em] text-white/40 mb-4">Liens</h4>
          <ul className="space-y-2.5 text-sm text-white/65">
            <li><button onClick={() => go("produits")} className="hover:text-white transition-colors">Nos produits</button></li>
            <li><button onClick={() => go("avis")} className="hover:text-white transition-colors">Avis</button></li>
            <li><button onClick={() => go("contact")} className="hover:text-white transition-colors">Contact</button></li>
            <li><a href="#" className="hover:text-white transition-colors">Mentions légales</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Confidentialité</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/35">
          <span>© {new Date().getFullYear()} La Fournée du Village. Tous droits réservés.</span>
          <span>63 rue Pierre Timbaud, Gennevilliers</span>
        </div>
      </div>
    </footer>
  );
};

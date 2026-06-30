import { useState, useEffect } from "react";
import { Menu, X, Croissant } from "lucide-react";
import { BAKERY } from "../data";

const links = [
  { id: "accueil", label: "Accueil" },
  { id: "produits", label: "Nos Produits" },
  { id: "apropos", label: "À Propos" },
  { id: "galerie", label: "Galerie" },
  { id: "horaires", label: "Horaires" },
  { id: "avis", label: "Avis" },
  { id: "contact", label: "Contact" },
];

export const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <header
      data-testid="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "backdrop-blur-xl bg-[#FAF7F2]/85 border-b border-[#E5D9C5]/60 py-3" : "py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        <button data-testid="logo-button" onClick={() => go("accueil")} className="flex items-center gap-2 group">
          <Croissant className="w-6 h-6 text-[#C57B43]" strokeWidth={1.5} />
          <span className="font-heading text-xl md:text-2xl font-semibold tracking-tight text-[#2A2624]">
            {BAKERY.name}
          </span>
        </button>

        <nav className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <button
              key={l.id}
              data-testid={`nav-link-${l.id}`}
              onClick={() => go(l.id)}
              className="relative text-sm font-medium text-[#5C5652] hover:text-[#C57B43] transition-colors after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-[#C57B43] after:transition-all hover:after:w-full"
            >
              {l.label}
            </button>
          ))}
        </nav>

        <button
          data-testid="cta-call-button"
          onClick={() => go("contact")}
          className="hidden lg:inline-flex items-center px-5 py-2.5 rounded-full bg-[#C57B43] text-white text-sm font-medium hover:bg-[#8B5A33] hover:-translate-y-0.5 transition-all"
        >
          Nous contacter
        </button>

        <button data-testid="mobile-menu-toggle" className="lg:hidden text-[#2A2624]" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <nav data-testid="mobile-menu" className="lg:hidden mt-3 mx-6 rounded-2xl bg-[#FAF7F2] border border-[#E5D9C5] p-4 flex flex-col gap-1 shadow-lg">
          {links.map((l) => (
            <button
              key={l.id}
              data-testid={`mobile-nav-link-${l.id}`}
              onClick={() => go(l.id)}
              className="text-left px-4 py-3 rounded-lg text-[#2A2624] hover:bg-[#F4EDE3] transition-colors"
            >
              {l.label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
};

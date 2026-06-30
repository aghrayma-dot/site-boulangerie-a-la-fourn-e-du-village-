import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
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
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <header
      data-testid="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "backdrop-blur-xl bg-white/70 border-b border-black/[0.06] py-3" : "py-6"
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 flex items-center justify-between">
        <button
          data-testid="logo-button"
          onClick={() => go("accueil")}
          className={`font-heading text-lg md:text-xl font-medium tracking-tight transition-colors ${
            scrolled ? "text-[#1E1A17]" : "text-white"
          }`}
        >
          La Fournée du Village
        </button>

        <nav className="hidden lg:flex items-center gap-9">
          {links.map((l) => (
            <button
              key={l.id}
              data-testid={`nav-link-${l.id}`}
              onClick={() => go(l.id)}
              className={`relative text-[13px] font-medium tracking-wide transition-colors duration-300 after:absolute after:left-0 after:-bottom-1.5 after:h-px after:w-0 after:bg-current after:transition-all after:duration-300 hover:after:w-full ${
                scrolled ? "text-[#5C544C] hover:text-[#1E1A17]" : "text-white/80 hover:text-white"
              }`}
            >
              {l.label}
            </button>
          ))}
        </nav>

        <button
          data-testid="cta-call-button"
          onClick={() => go("contact")}
          className={scrolled ? "btn-dark hidden lg:inline-flex" : "btn-light hidden lg:inline-flex"}
        >
          Nous contacter
        </button>

        <button data-testid="mobile-menu-toggle" className={`lg:hidden ${scrolled ? "text-[#1E1A17]" : "text-white"}`} onClick={() => setOpen(!open)}>
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <nav data-testid="mobile-menu" className="lg:hidden mt-3 mx-5 rounded-2xl bg-white border border-black/[0.06] p-3 flex flex-col shadow-[0_24px_60px_-28px_rgba(0,0,0,0.25)]">
          {links.map((l) => (
            <button
              key={l.id}
              data-testid={`mobile-nav-link-${l.id}`}
              onClick={() => go(l.id)}
              className="text-left px-4 py-3 rounded-xl text-[#1E1A17] text-sm hover:bg-[#FAF7F3] transition-colors"
            >
              {l.label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
};

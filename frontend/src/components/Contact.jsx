import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { Send, Loader2, Phone, MapPin, Armchair } from "lucide-react";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { BAKERY } from "../data";
import { Reveal } from "./Reveal";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const info = [
  { icon: Phone, label: "Téléphone", value: BAKERY.phone, href: BAKERY.phoneHref },
  { icon: MapPin, label: "Adresse", value: BAKERY.address, href: BAKERY.mapsUrl },
  { icon: Armchair, label: "Sur place", value: "Places assises disponibles" },
];

const fieldCls = "mt-1.5 bg-white border-[#ECE4D8] rounded-[10px] focus-visible:ring-1 focus-visible:ring-[#B07A4B] focus-visible:border-[#B07A4B]";

export const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [loading, setLoading] = useState(false);
  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Merci de remplir les champs obligatoires.");
      return;
    }
    setLoading(true);
    try {
      const { data } = await axios.post(`${API}/contact`, form);
      toast.success(data.message || "Message envoyé !");
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch {
      toast.error("Une erreur est survenue. Réessayez ou appelez-nous.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" data-testid="contact-section" className="py-24 md:py-32">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <Reveal className="lg:col-span-5">
          <span className="label-eyebrow">Contact</span>
          <h2 className="font-heading font-light text-4xl md:text-5xl lg:text-[3.5rem] leading-[1.02] text-[#1E1A17] mt-4">
            Écrivez-nous
          </h2>
          <p className="mt-5 text-[#6B635C] text-base leading-relaxed max-w-sm">
            Une question, une commande spéciale ou un événement ? Laissez-nous un message, nous vous répondrons rapidement.
          </p>

          <div className="mt-9 space-y-1">
            {info.map((it) => {
              const Wrap = it.href ? "a" : "div";
              return (
                <Wrap
                  key={it.label}
                  {...(it.href ? { href: it.href, target: it.href.startsWith("http") ? "_blank" : undefined, rel: "noopener noreferrer" } : {})}
                  data-testid={`contact-info-${it.label}`}
                  className="flex items-center gap-3.5 py-3.5 border-b border-[#ECE4D8] group"
                >
                  <it.icon className="w-4 h-4 text-[#B07A4B]" strokeWidth={1.75} />
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#9A9088]">{it.label}</p>
                    <p className="font-medium text-[#1E1A17] text-sm group-hover:text-[#B07A4B] transition-colors">{it.value}</p>
                  </div>
                </Wrap>
              );
            })}
          </div>
        </Reveal>

        <Reveal delay={0.12} className="lg:col-span-7">
          <form onSubmit={submit} data-testid="contact-form" className="card-soft p-7 md:p-9 space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="text-[13px] font-medium text-[#403A34]">Nom *</label>
                <Input data-testid="contact-name-input" value={form.name} onChange={update("name")} placeholder="Votre nom" className={fieldCls} />
              </div>
              <div>
                <label className="text-[13px] font-medium text-[#403A34]">Email *</label>
                <Input data-testid="contact-email-input" type="email" value={form.email} onChange={update("email")} placeholder="vous@email.com" className={fieldCls} />
              </div>
            </div>
            <div>
              <label className="text-[13px] font-medium text-[#403A34]">Téléphone</label>
              <Input data-testid="contact-phone-input" value={form.phone} onChange={update("phone")} placeholder="06 ..." className={fieldCls} />
            </div>
            <div>
              <label className="text-[13px] font-medium text-[#403A34]">Message *</label>
              <Textarea data-testid="contact-message-input" value={form.message} onChange={update("message")} placeholder="Votre message..." rows={5} className={fieldCls} />
            </div>
            <button type="submit" data-testid="contact-submit-button" disabled={loading} className="btn-dark w-full sm:w-auto disabled:opacity-60">
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" strokeWidth={1.75} />}
              {loading ? "Envoi..." : "Envoyer le message"}
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
};

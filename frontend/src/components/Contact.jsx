import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { Send, Loader2 } from "lucide-react";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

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
    } catch (err) {
      toast.error("Une erreur est survenue. Réessayez ou appelez-nous.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" data-testid="contact-section" className="py-24">
      <div className="max-w-3xl mx-auto px-6 md:px-12 text-center">
        <span className="uppercase text-xs tracking-[0.25em] text-[#C57B43] font-medium">Écrivez-nous</span>
        <h2 className="font-heading text-4xl md:text-5xl font-semibold tracking-tight text-[#2A2624] mt-3">
          Contact
        </h2>
        <p className="mt-4 text-[#5C5652] text-lg">
          Une question, une commande spéciale ou un événement ? Laissez-nous un message.
        </p>

        <form onSubmit={submit} data-testid="contact-form" className="mt-10 text-left space-y-5">
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="text-sm font-medium text-[#2A2624]">Nom *</label>
              <Input data-testid="contact-name-input" value={form.name} onChange={update("name")} placeholder="Votre nom" className="mt-1.5 bg-[#FAF7F2] border-[#E5D9C5] focus-visible:ring-[#C57B43]" />
            </div>
            <div>
              <label className="text-sm font-medium text-[#2A2624]">Email *</label>
              <Input data-testid="contact-email-input" type="email" value={form.email} onChange={update("email")} placeholder="vous@email.com" className="mt-1.5 bg-[#FAF7F2] border-[#E5D9C5] focus-visible:ring-[#C57B43]" />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-[#2A2624]">Téléphone</label>
            <Input data-testid="contact-phone-input" value={form.phone} onChange={update("phone")} placeholder="06 ..." className="mt-1.5 bg-[#FAF7F2] border-[#E5D9C5] focus-visible:ring-[#C57B43]" />
          </div>
          <div>
            <label className="text-sm font-medium text-[#2A2624]">Message *</label>
            <Textarea data-testid="contact-message-input" value={form.message} onChange={update("message")} placeholder="Votre message..." rows={5} className="mt-1.5 bg-[#FAF7F2] border-[#E5D9C5] focus-visible:ring-[#C57B43]" />
          </div>
          <Button
            type="submit"
            data-testid="contact-submit-button"
            disabled={loading}
            className="w-full sm:w-auto px-8 py-6 rounded-full bg-[#C57B43] hover:bg-[#8B5A33] text-white text-base"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
            <span className="ml-2">{loading ? "Envoi..." : "Envoyer le message"}</span>
          </Button>
        </form>
      </div>
    </section>
  );
};

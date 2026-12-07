import { useState } from "react";
import type { FormEvent } from "react";
import { useTranslation } from "react-i18next";
import type { QuoteItem } from "../../types";
import { store } from "../../data/store";

interface Props {
  items: QuoteItem[];
  total: number;
}

export default function CustomerForm({ items, total }: Props) {
  const { t } = useTranslation();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<string[]>([]);
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const errs: string[] = [];
    if (items.length === 0) errs.push(t("quote.errEmpty"));
    if (name.trim().length < 3) errs.push(t("quote.errName"));
    if (!/^[0-9+\s-]{7,15}$/.test(phone.trim())) errs.push(t("quote.errPhone"));
    setErrors(errs);
    setSent(false);
    if (errs.length > 0) return;

    const lines = items.map(
      (i) =>
        `• ${i.product.name} x${i.qty} — Bs ${(i.product.price * i.qty).toLocaleString("es-BO")}`
    );
    const text = [
      "Hola, quiero cotizar los siguientes productos:",
      ...lines,
      `Total estimado: Bs ${total.toLocaleString("es-BO")}`,
      `Nombre: ${name.trim()}`,
      `Teléfono: ${phone.trim()}`,
      notes.trim() ? `Comentario: ${notes.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(`${store.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    setSent(true);
  };

  return (
    <form className="card form" onSubmit={submit} noValidate>
      <h2>{t("quote.customerTitle")}</h2>

      <div className="field">
        <label htmlFor="c-name">{t("quote.name")}</label>
        <input id="c-name" value={name} onChange={(e) => setName(e.target.value)} />
      </div>

      <div className="field">
        <label htmlFor="c-phone">{t("quote.phone")}</label>
        <input id="c-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
      </div>

      <div className="field">
        <label htmlFor="c-notes">{t("quote.notes")}</label>
        <textarea id="c-notes" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} />
      </div>

      {errors.map((er) => (
        <p key={er} className="error">{er}</p>
      ))}
      {sent && <p className="ok">{t("quote.sent")}</p>}

      <button type="submit" className="btn">{t("quote.send")}</button>
    </form>
  );
}
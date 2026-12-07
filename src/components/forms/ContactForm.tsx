import { useState } from "react";
import type { FormEvent } from "react";
import { useTranslation } from "react-i18next";
import { store } from "../../data/store";

export default function ContactForm() {
  const { t } = useTranslation();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<string[]>([]);
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const errs: string[] = [];
    if (name.trim().length < 3) errs.push(t("contact.errName"));
    if (!/^[0-9+\s-]{7,15}$/.test(phone.trim())) errs.push(t("contact.errPhone"));
    if (message.trim().length < 10) errs.push(t("contact.errMessage"));
    setErrors(errs);
    setSent(false);
    if (errs.length > 0) return;

    const text = [
      "Hola, quiero hacer una consulta:",
      message.trim(),
      `Nombre: ${name.trim()}`,
      `Teléfono: ${phone.trim()}`,
    ].join("\n");

    window.open(`${store.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    setSent(true);
    setMessage("");
  };

  return (
    <form className="card form" onSubmit={submit} noValidate>
      <h2>{t("contact.formTitle")}</h2>

      <div className="field">
        <label htmlFor="ct-name">{t("contact.name")}</label>
        <input id="ct-name" value={name} onChange={(e) => setName(e.target.value)} />
      </div>

      <div className="field">
        <label htmlFor="ct-phone">{t("contact.phone")}</label>
        <input id="ct-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
      </div>

      <div className="field">
        <label htmlFor="ct-message">{t("contact.message")}</label>
        <textarea id="ct-message" rows={5} value={message} onChange={(e) => setMessage(e.target.value)} />
      </div>

      {errors.map((er) => (
        <p key={er} className="error">{er}</p>
      ))}
      {sent && <p className="ok">{t("contact.sent")}</p>}

      <button type="submit" className="btn">{t("contact.send")}</button>
    </form>
  );
}
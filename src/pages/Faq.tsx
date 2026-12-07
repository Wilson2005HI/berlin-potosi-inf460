import { useState } from "react";
import { useTranslation } from "react-i18next";
import FaqItem from "../components/faq/FaqItem";

interface FaqEntry {
  q: string;
  a: string;
}

export default function Faq() {
  const { t } = useTranslation();
  const [open, setOpen] = useState<number | null>(0);
  const items = t("faq.items", { returnObjects: true }) as FaqEntry[];

  return (
    <>
      <h1>{t("faq.title")}</h1>
      <p className="muted">{t("faq.subtitle")}</p>

      <div className="faq-list">
        {items.map((item, i) => (
          <FaqItem
            key={item.q}
            question={item.q}
            answer={item.a}
            open={open === i}
            onToggle={() => setOpen(open === i ? null : i)}
          />
        ))}
      </div>
    </>
  );
}
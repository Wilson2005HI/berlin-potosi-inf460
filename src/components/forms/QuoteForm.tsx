import { useState } from "react";
import type { FormEvent } from "react";
import { useTranslation } from "react-i18next";
import { products } from "../../data/products";
import { groupsByCategory } from "../../data/groups";
import SmartImage from "../common/SmartImage";

interface Props {
  onAdd: (productId: number, qty: number) => void;
}

export default function QuoteForm({ onAdd }: Props) {
  const { t } = useTranslation();
  const [productId, setProductId] = useState("");
  const [qty, setQty] = useState(1);
  const [error, setError] = useState("");

  const selected = products.find((p) => p.id === Number(productId));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!selected) {
      setError(t("quote.errProduct"));
      return;
    }
    onAdd(selected.id, qty);
    setProductId("");
    setQty(1);
    setError("");
  };

  return (
    <form className="card form" onSubmit={submit} noValidate>
      <h2>{t("quote.addTitle")}</h2>

      <div className="field">
        <label htmlFor="q-product">{t("quote.product")}</label>
        <select id="q-product" value={productId} onChange={(e) => setProductId(e.target.value)}>
          <option value="">{t("quote.choose")}</option>
          {groupsByCategory.all.map((g) => (
            <optgroup key={g} label={t(`groups.${g}`)}>
              {products.filter((p) => p.group === g).map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} — Bs {p.price.toLocaleString("es-BO")}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </div>

      {selected && (
        <div className="quote-preview">
          <div className="quote-thumb">
            {selected.image ? (
              <SmartImage
                src={selected.image}
                alt={selected.name}
                fallback={<span>{selected.icon}</span>}
              />
            ) : (
              <span>{selected.icon}</span>
            )}
          </div>
          <div>
            <strong>{selected.name}</strong>
            <div className="muted">Bs {selected.price.toLocaleString("es-BO")}</div>
          </div>
        </div>
      )}

      <div className="field">
        <label htmlFor="q-qty">{t("quote.quantity")}</label>
        <input
          id="q-qty"
          type="number"
          min={1}
          max={10}
          value={qty}
          onChange={(e) => setQty(Math.min(10, Math.max(1, Number(e.target.value) || 1)))}
        />
      </div>

      {error && <p className="error">{error}</p>}

      <button type="submit" className="btn">{t("quote.add")}</button>
    </form>
  );
}
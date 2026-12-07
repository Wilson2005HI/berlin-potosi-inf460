import { useTranslation } from "react-i18next";
import type { QuoteItem } from "../../types";
import SmartImage from "../common/SmartImage";

interface Props {
  items: QuoteItem[];
  total: number;
  onRemove: (id: number) => void;
  onQty: (id: number, qty: number) => void;
  onClear: () => void;
}

export default function QuoteList({ items, total, onRemove, onQty, onClear }: Props) {
  const { t } = useTranslation();

  return (
    <section className="card">
      <h2>{t("quote.listTitle")}</h2>

      {items.length === 0 ? (
        <p className="muted">{t("quote.empty")}</p>
      ) : (
        <>
          <ul className="quote-items">
            {items.map(({ product, qty }) => (
              <li key={product.id} className="quote-item">
                <div className="quote-thumb">
                  {product.image ? (
                    <SmartImage
                      src={product.image}
                      alt={product.name}
                      fallback={<span>{product.icon}</span>}
                    />
                  ) : (
                    <span>{product.icon}</span>
                  )}
                </div>

                <div className="quote-info">
                  <strong>{product.name}</strong>
                  <span className="muted">
                    Bs {product.price.toLocaleString("es-BO")} {t("quote.unit")}
                  </span>
                </div>

                <input
                  className="quote-qty"
                  type="number"
                  min={1}
                  max={10}
                  value={qty}
                  aria-label={t("quote.quantity")}
                  onChange={(e) =>
                    onQty(product.id, Math.min(10, Math.max(1, Number(e.target.value) || 1)))
                  }
                />

                <div className="quote-sub">
                  Bs {(product.price * qty).toLocaleString("es-BO")}
                </div>

                <button className="chip" onClick={() => onRemove(product.id)}>
                  {t("quote.remove")}
                </button>
              </li>
            ))}
          </ul>

          <div className="quote-total">
            <span>{t("quote.total")}</span>
            <strong>Bs {total.toLocaleString("es-BO")}</strong>
          </div>
          <p className="muted">{t("quote.note")}</p>
          <button className="chip" onClick={onClear}>{t("quote.clear")}</button>
        </>
      )}
    </section>
  );
}
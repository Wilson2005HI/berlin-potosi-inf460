import { useState } from "react";
import { useTranslation } from "react-i18next";
import { products } from "../data/products";
import type { QuoteItem } from "../types";
import QuoteForm from "../components/forms/QuoteForm";
import QuoteList from "../components/forms/QuoteList";
import CustomerForm from "../components/forms/CustomerForm";

export default function Quote() {
  const { t } = useTranslation();
  const [items, setItems] = useState<QuoteItem[]>([]);

  const add = (productId: number, qty: number) => {
    const product = products.find((p) => p.id === productId);
    if (!product) return;
    setItems((prev) => {
      const exists = prev.find((i) => i.product.id === productId);
      if (exists) {
        return prev.map((i) =>
          i.product.id === productId ? { ...i, qty: Math.min(10, i.qty + qty) } : i
        );
      }
      return [...prev, { product, qty }];
    });
  };

  const remove = (id: number) => setItems((prev) => prev.filter((i) => i.product.id !== id));
  const changeQty = (id: number, qty: number) =>
    setItems((prev) => prev.map((i) => (i.product.id === id ? { ...i, qty } : i)));
  const clear = () => setItems([]);

  const total = items.reduce((sum, i) => sum + i.product.price * i.qty, 0);

  return (
    <>
      <h1>{t("quote.title")}</h1>
      <p className="muted">{t("quote.subtitle")}</p>

      <div className="quote-grid">
        <div className="quote-col">
          <QuoteForm onAdd={add} />
          <CustomerForm items={items} total={total} />
        </div>
        <QuoteList
          items={items}
          total={total}
          onRemove={remove}
          onQty={changeQty}
          onClear={clear}
        />
      </div>
    </>
  );
}
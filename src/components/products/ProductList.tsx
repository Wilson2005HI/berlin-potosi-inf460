import { useTranslation } from "react-i18next";
import type { Product } from "../../types";
import ProductCard from "./ProductCard";

interface Props {
  items: Product[];
  total: number;
}

export default function ProductList({ items, total }: Props) {
  const { t } = useTranslation();

  if (total === 0) {
    return <p className="muted">{t("catalog.noResults")}</p>;
  }
  return (
    <>
      <p className="muted">{items.length} / {total} {t("catalog.results")}</p>
      <div className="grid">
        {items.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </>
  );
}
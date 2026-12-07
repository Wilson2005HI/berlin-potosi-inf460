import { useTranslation } from "react-i18next";
import type { Product } from "../../types";
import { store } from "../../data/store";
import SmartImage from "../common/SmartImage";

export default function ProductCard({ product }: { product: Product }) {
  const { t } = useTranslation();
  const msg = encodeURIComponent(`Hola, quiero consultar por: ${product.name}`);

  return (
    <article className="card product">
      <div className="product-img">
      {product.image ? (
        <SmartImage
          src={product.image}
          alt={product.name}
          fallback={<span className="product-icon">{product.icon}</span>}
        />
      ) : (
        <span className="product-icon">{product.icon}</span>
      )}
    </div>
      <span className="badge">{t(`categories.${product.category}.title`)}</span>
      <h3>{product.name}</h3>
      <p className="price">Bs {product.price.toLocaleString("es-BO")}</p>
      <strong className="specs-title">{t("catalog.specs")}</strong>
      <ul className="specs">
        {product.specs.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      <a className="btn btn-small" href={`${store.whatsapp}?text=${msg}`}
         target="_blank" rel="noreferrer">
        {t("catalog.ask")}
      </a>
    </article>
  );
}
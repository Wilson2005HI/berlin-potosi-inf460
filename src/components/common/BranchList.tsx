import { useTranslation } from "react-i18next";
import { store } from "../../data/store";

export default function BranchList() {
  const { t } = useTranslation();
  return (
    <section>
      <h2>{t("branches.title")}</h2>
      <div className="grid">
        {store.branches.map((b) => (
          <article key={b.id} className="card">
            <h3>📍 {b.name}</h3>
            <p>{b.address}</p>
            <p>
              {t("branches.phone")}: <a href={`tel:${store.phone}`}>{store.phone}</a>
            </p>
            <a className="btn" href={store.whatsapp} target="_blank" rel="noreferrer">
              {t("branches.whatsapp")}
            </a>
            <a
              className="btn btn-outline"
              href={`https://www.google.com/maps/search/?api=1&query=${b.lat},${b.lng}`}
              target="_blank"
              rel="noreferrer"
            >
              {t("branches.directions")}
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
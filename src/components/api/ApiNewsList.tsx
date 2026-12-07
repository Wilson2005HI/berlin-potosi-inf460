import { useTranslation } from "react-i18next";
import { getNews } from "../../services/newsApi";
import { useFetch } from "../../hooks/useFetch";

export default function ApiNewsList() {
  const { t, i18n } = useTranslation();
  const { data, loading, error, reload } = useFetch(getNews);

  if (loading) {
    return (
      <div className="api-state">
        <div className="spinner" />
        <p className="muted">{t("news.loading")}</p>
      </div>
    );
  }

  if (error || !data || data.length === 0) {
    return (
      <div className="api-state">
        <p className="error">{t("news.error")}</p>
        <button className="btn" onClick={reload}>{t("news.retry")}</button>
      </div>
    );
  }

  const locale = i18n.language === "es" ? "es-BO" : "en-US";

  return (
    <>
      <div className="grid news-grid">
        {data.map((n) => (
          <article key={n.id} className="card news-card">
            <span className="badge">{t(`categories.${n.category}.title`)}</span>
            <h3 className="news-title">{n.title}</h3>
            <p className="muted news-meta">
              {n.source} ·{" "}
              {new Date(n.date).toLocaleDateString(locale, {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
            <a className="btn btn-small" href={n.url} target="_blank" rel="noreferrer">
              {t("news.read")}
            </a>
          </article>
        ))}
      </div>

      <p className="muted api-source">{t("news.source")}</p>
    </>
  );
}
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function NotFound() {
  const { t } = useTranslation();
  return (
    <section className="not-found">
      <p className="not-found-code">404</p>
      <h1>{t("notFound.title")}</h1>
      <p className="muted">{t("notFound.text")}</p>
      <Link to="/" className="btn">{t("notFound.back")}</Link>
    </section>
  );
}
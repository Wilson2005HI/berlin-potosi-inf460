import { useTranslation } from "react-i18next";
import ApiNewsList from "../components/api/ApiNewsList";

export default function News() {
  const { t } = useTranslation();
  return (
    <>
      <h1>{t("news.title")}</h1>
      <p className="muted">{t("news.subtitle")}</p>
      <ApiNewsList />
    </>
  );
}
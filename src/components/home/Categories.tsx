import { useTranslation } from "react-i18next";
import SmartImage from "../common/SmartImage";

const main = [
  { key: "apple", icon: "🍎", image: "/images/home/apple.jpg" },
  { key: "tech", icon: "🎮", image: "/images/home/tecnologia.jpg" },
];

export default function Categories() {
  const { t } = useTranslation();
  return (
    <section className="section">
      <h2>{t("home.categoriesTitle")}</h2>
      <p className="muted">{t("home.categoriesText")}</p>

      <div className="grid grid-2">
        {main.map((c) => (
          <article key={c.key} className="card card-big">
            <SmartImage
              src={c.image}
              alt={t(`categories.${c.key}.title`)}
              className="cat-img"
              fallback={<div className="cat-fallback">{c.icon}</div>}
            />
            <h3>{t(`categories.${c.key}.title`)}</h3>
            <p>{t(`categories.${c.key}.text`)}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
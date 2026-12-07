import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const slides = [
  { key: "s1", image: "/images/banner/banner1.jpg", to: "/catalogo" },
  { key: "s2", image: "/images/banner/banner2.jpg", to: "/catalogo" },
  { key: "s3", image: "/images/banner/banner3.jpg", to: "/ubicacion" },
];

export default function Banner() {
  const { t } = useTranslation();
  const [index, setIndex] = useState(0);

  // Avanza solo cada 5 s; se reinicia al cambiar manualmente
  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), 5000);
    return () => clearInterval(id);
  }, [index]);

  const prev = () => setIndex((index - 1 + slides.length) % slides.length);
  const next = () => setIndex((index + 1) % slides.length);

  return (
    <section className="banner" aria-roledescription="carousel">
      {slides.map((s, i) => (
        <div
          key={s.key}
          className={`slide ${i === index ? "active" : ""}`}
          style={{
            backgroundImage: `linear-gradient(90deg, rgba(0,0,0,.7), rgba(0,0,0,.1)), url(${s.image})`,
          }}
          aria-hidden={i !== index}
        >
          <div className="slide-content">
            <h2>{t(`banner.${s.key}.title`)}</h2>
            <p>{t(`banner.${s.key}.text`)}</p>
            <Link to={s.to} className="btn">{t(`banner.${s.key}.cta`)}</Link>
          </div>
        </div>
      ))}

      <button className="banner-arrow left" onClick={prev} aria-label={t("banner.prev")}>‹</button>
      <button className="banner-arrow right" onClick={next} aria-label={t("banner.next")}>›</button>

      <div className="dots">
        {slides.map((s, i) => (
          <button
            key={s.key}
            className={`dot ${i === index ? "active" : ""}`}
            onClick={() => setIndex(i)}
            aria-label={`${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
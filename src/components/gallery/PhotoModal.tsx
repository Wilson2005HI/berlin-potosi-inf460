import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import type { Photo } from "../../types";
import { photoSrc } from "../../data/photos";
import SmartImage from "../common/SmartImage";

interface Props {
  photo: Photo;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export default function PhotoModal({ photo, onClose, onPrev, onNext }: Props) {
  const { t } = useTranslation();
  const title = t(`gallery.items.${photo.id}.title`);
  const features = t(`gallery.items.${photo.id}.features`, {
    returnObjects: true,
  }) as string[];

  // Teclado: Esc cierra, flechas navegan
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, onPrev, onNext]);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal-close" onClick={onClose} aria-label={t("gallery.close")}>
          ✕
        </button>

        <div className="modal-img">
          <SmartImage
            src={photoSrc(photo.file)}
            alt={title}
            fallback={<span className="product-icon">{photo.icon}</span>}
          />
        </div>

        <div className="modal-body">
          <span className="badge">{t(`gallery.categories.${photo.category}`)}</span>
          <h2>{title}</h2>
          <p className="muted">{t(`gallery.items.${photo.id}.desc`)}</p>

          <strong>{t("gallery.features")}</strong>
          <ul className="specs">
            {features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>

          <div className="modal-nav">
            <button className="chip" onClick={onPrev}>‹ {t("gallery.prev")}</button>
            <button className="chip" onClick={onNext}>{t("gallery.next")} ›</button>
          </div>
        </div>
      </div>
    </div>
  );
}
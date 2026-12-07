import { useTranslation } from "react-i18next";
import type { Photo } from "../../types";
import { photoSrc } from "../../data/photos";
import SmartImage from "../common/SmartImage";

interface Props {
  photo: Photo;
  onOpen: () => void;
}

export default function PhotoCard({ photo, onOpen }: Props) {
  const { t } = useTranslation();
  const title = t(`gallery.items.${photo.id}.title`);

  return (
    <article
      className="card photo-card"
      role="button"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={(e) => e.key === "Enter" && onOpen()}
    >
      <div className="photo-thumb">
        <SmartImage
          src={photoSrc(photo.file)}
          alt={title}
          fallback={<span className="product-icon">{photo.icon}</span>}
        />
      </div>
      <div className="photo-info">
        <span className="badge">{t(`gallery.categories.${photo.category}`)}</span>
        <h3>{title}</h3>
        <p>{t(`gallery.items.${photo.id}.desc`)}</p>
      </div>
    </article>
  );
}
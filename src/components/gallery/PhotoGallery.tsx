import { useState } from "react";
import { useTranslation } from "react-i18next";
import type { PhotoCategory } from "../../types";
import { photos } from "../../data/photos";
import PhotoCard from "./PhotoCard";
import PhotoModal from "./PhotoModal";

const cats: (PhotoCategory | "all")[] = ["all", "store", "apple", "tech", "casa"];

export default function PhotoGallery() {
  const { t } = useTranslation();
  const [category, setCategory] = useState<PhotoCategory | "all">("all");
  const [selected, setSelected] = useState<number | null>(null);

  const list = photos.filter((p) => category === "all" || p.category === category);

  const close = () => setSelected(null);
  const prev = () =>
    setSelected((i) => (i === null ? null : (i - 1 + list.length) % list.length));
  const next = () =>
    setSelected((i) => (i === null ? null : (i + 1) % list.length));

  const changeCategory = (c: PhotoCategory | "all") => {
    setCategory(c);
    setSelected(null);
  };

  return (
    <>
      <div className="topbar-group filters">
        {cats.map((c) => (
          <button key={c} className={`chip ${category === c ? "active" : ""}`}
            onClick={() => changeCategory(c)}>
            {c === "all" ? t("gallery.all") : t(`gallery.categories.${c}`)}
          </button>
        ))}
      </div>

      <div className="grid">
        {list.map((photo, i) => (
          <PhotoCard key={photo.id} photo={photo} onOpen={() => setSelected(i)} />
        ))}
      </div>

      {selected !== null && list[selected] && (
        <PhotoModal photo={list[selected]} onClose={close} onPrev={prev} onNext={next} />
      )}
    </>
  );
}
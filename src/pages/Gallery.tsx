import { useTranslation } from "react-i18next";
import PhotoGallery from "../components/gallery/PhotoGallery";

export default function Gallery() {
  const { t } = useTranslation();
  return (
    <>
      <h1>{t("gallery.title")}</h1>
      <p className="muted">{t("gallery.subtitle")}</p>
      <PhotoGallery />
    </>
  );
}
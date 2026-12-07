import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { store } from "../../data/store";

const routes: Record<string, string> = {
  "/": "home",
  "/catalogo": "catalog",
  "/galeria": "gallery",
  "/nosotros": "about",
  "/ubicacion": "location",
  "/cotizar": "quote",
  "/novedades": "news",
  "/preguntas": "faq",
  "/contacto": "contact",
};

export default function RouteEffects() {
  const { pathname } = useLocation();
  const { t } = useTranslation();

  // Al cambiar de página, vuelve arriba
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  // Título de la pestaña según la página y el idioma
  useEffect(() => {
    const key = routes[pathname];
    const page = key ? t(`nav.${key}`) : t("notFound.title");
    document.title = `${page} | ${store.name}`;
  }, [pathname, t]);

  return null;
}
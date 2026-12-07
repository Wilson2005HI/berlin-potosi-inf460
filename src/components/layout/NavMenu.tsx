import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";

const links = [
  { to: "/", key: "home" },
  { to: "/catalogo", key: "catalog" },
  { to: "/galeria", key: "gallery" },
  { to: "/nosotros", key: "about" },
  { to: "/ubicacion", key: "location" },
  { to: "/cotizar", key: "quote" },
  { to: "/novedades", key: "news" },
  { to: "/preguntas", key: "faq" },
  { to: "/contacto", key: "contact" },
];

export default function NavMenu() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  return (
    <>
      <button className="burger" onClick={() => setOpen(!open)} aria-label="Menú">☰</button>
      <nav className={`nav ${open ? "open" : ""}`}>
        {links.map((l) => (
          <NavLink key={l.to} to={l.to} end={l.to === "/"} onClick={() => setOpen(false)}>
            {t(`nav.${l.key}`)}
          </NavLink>
        ))}
      </nav>
    </>
  );
}
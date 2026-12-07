import { useTranslation } from "react-i18next";
import { store } from "../../data/store";

export default function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="footer">
      <div className="container">
        <div>
          <strong>{store.name}</strong>
          {store.branches.map((b) => (
            <div key={b.id}>📍 {b.address}</div>
          ))}
          <div>📞 <a href={`tel:${store.phone}`}>{store.phone}</a></div>
        </div>
        <div>
          <a href={store.socials.facebook} target="_blank" rel="noreferrer">Facebook</a>{" · "}
          <a href={store.socials.instagram} target="_blank" rel="noreferrer">Instagram</a>{" · "}
          <a href={store.socials.tiktok} target="_blank" rel="noreferrer">TikTok</a>
        </div>
        <div>
          © {new Date().getFullYear()} · {t("footer.rights")} · {t("footer.author")}: Wilson Huallpa Ibarra
        </div>
      </div>
    </footer>
  );
}
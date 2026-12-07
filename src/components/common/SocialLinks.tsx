import { store } from "../../data/store";

const links = [
  { name: "Facebook", url: store.socials.facebook },
  { name: "Instagram", url: store.socials.instagram },
  { name: "TikTok", url: store.socials.tiktok },
];

export default function SocialLinks() {
  return (
    <div className="social-links">
      {links.map((l) => (
        <a key={l.name} className="chip" href={l.url} target="_blank" rel="noreferrer">
          {l.name}
        </a>
      ))}
    </div>
  );
}
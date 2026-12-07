import type { Photo } from "../types";

export const photos: Photo[] = [
  { id: "facade",   file: "fachada",  category: "store", icon: "🏬" },
  { id: "interior", file: "interior", category: "store", icon: "🛍️" },
  { id: "iphones",  file: "iphones",  category: "apple", icon: "📱" },
  { id: "watches",  file: "relojes",  category: "apple", icon: "⌚" },
  { id: "ps5",      file: "ps5",      category: "tech",  icon: "🎮" },
  { id: "audio",    file: "audio",    category: "tech",  icon: "🎧" },
  { id: "baby",     file: "baby",     category: "casa",  icon: "🍼" },
  { id: "delicias", file: "delicias", category: "casa",  icon: "🍦" },
];

export const photoSrc = (file: string) => `/images/gallery/${file}.jpg`;
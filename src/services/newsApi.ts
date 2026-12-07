import type { Category, NewsItem } from "../types";

interface Hit {
  objectID: string;
  title: string | null;
  url: string | null;
  created_at: string;
}

// Cambia las palabras de búsqueda y la cantidad si quieres otras noticias
const SOURCES: { category: Category; query: string; count: number }[] = [
  { category: "apple", query: "iphone", count: 2 },
  { category: "tech", query: "playstation", count: 1 },
];

function hostname(url: string): string {
  try {
    return new URL(url).hostname.replace("www.", "");
  } catch {
    return url;
  }
}

async function fetchCategory(
  category: Category,
  query: string,
  count: number
): Promise<NewsItem[]> {
  const endpoint =
    "https://hn.algolia.com/api/v1/search_by_date" +
    `?query=${encodeURIComponent(query)}` +
    "&tags=story" +
    `&numericFilters=${encodeURIComponent("points>30")}` +
    "&hitsPerPage=20";

  const res = await fetch(endpoint);
  if (!res.ok) throw new Error("Error al consultar la API");
  const data: { hits: Hit[] } = await res.json();

  return data.hits
    .filter((h) => h.title && h.url)
    .slice(0, count)
    .map((h) => ({
      id: h.objectID,
      title: h.title as string,
      url: h.url as string,
      source: hostname(h.url as string),
      date: h.created_at,
      category,
    }));
}

export async function getNews(): Promise<NewsItem[]> {
  const groups = await Promise.all(
    SOURCES.map((s) => fetchCategory(s.category, s.query, s.count))
  );
  const all = groups.flat();
  // Evita noticias repetidas
  return all.filter((n, i) => all.findIndex((m) => m.id === n.id) === i);
}
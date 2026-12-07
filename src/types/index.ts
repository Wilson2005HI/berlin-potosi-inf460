export type FontSize = "pequeno" | "medio" | "normal" | "grande" | "extragrande";
export type ThemeName = "titanio" | "oceano" | "noche";
export type Lang = "es" | "en";
export type Category = "apple" | "tech";

export type Group =
  | "iphone" | "ipad" | "mac" | "airpods" | "watch" | "accesorios" | "hogar"
  | "audifonos" | "parlantes" | "consolas";

export interface Product {
  id: number;
  name: string;
  category: Category;
  group: Group;
  price: number;      // en Bs
  icon: string;       // emoji de respaldo si no hay foto
  image?: string;
  specs: string[];
}

export type PhotoCategory = "store" | "apple" | "tech" | "casa";

export interface Photo {
  id: string;
  file: string;
  category: PhotoCategory;
  icon: string;
}

export interface QuoteItem {
  product: Product;
  qty: number;
}

export interface NewsItem {
  id: string;
  title: string;
  url: string;
  source: string;      // dominio de la noticia
  date: string;
  category: Category;  // "apple" | "tech"
}
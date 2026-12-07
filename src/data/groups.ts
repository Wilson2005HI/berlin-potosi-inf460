import type { Category, Group } from "../types";

export const groupsByCategory: Record<Category | "all", Group[]> = {
  all: ["iphone", "ipad", "mac", "airpods", "watch", "accesorios", "hogar",
        "audifonos", "parlantes", "consolas"],
  apple: ["iphone", "ipad", "mac", "airpods", "watch", "accesorios", "hogar"],
  tech: ["audifonos", "parlantes", "consolas"],
};
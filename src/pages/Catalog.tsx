import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { products } from "../data/products";
import type { Category, Group } from "../types";
import ProductFilter from "../components/products/ProductFilter";
import type { SortMode } from "../components/products/ProductFilter";
import ProductList from "../components/products/ProductList";

const PAGE = 12;

export default function Catalog() {
  const { t } = useTranslation();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<Category | "all">("all");
  const [group, setGroup] = useState<Group | "all">("all");
  const [sort, setSort] = useState<SortMode>("default");
  const [visible, setVisible] = useState(PAGE);

  const changeSearch = (v: string) => { setSearch(v); setVisible(PAGE); };
  const changeCategory = (v: Category | "all") => { setCategory(v); setGroup("all"); setVisible(PAGE); };
  const changeGroup = (v: Group | "all") => { setGroup(v); setVisible(PAGE); };
  const changeSort = (v: SortMode) => { setSort(v); setVisible(PAGE); };

  const filtered = useMemo(() => {
    let list = products.filter(
      (p) =>
        (category === "all" || p.category === category) &&
        (group === "all" || p.group === group) &&
        p.name.toLowerCase().includes(search.toLowerCase().trim())
    );
    if (sort === "asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "desc") list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [search, category, group, sort]);

  return (
    <>
      <h1>{t("catalog.title")}</h1>
      <p className="muted">{t("catalog.subtitle")}</p>

      <ProductFilter
        search={search} category={category} group={group} sort={sort}
        onSearch={changeSearch} onCategory={changeCategory}
        onGroup={changeGroup} onSort={changeSort}
      />

      <ProductList items={filtered.slice(0, visible)} total={filtered.length} />

      {visible < filtered.length && (
        <div className="more">
          <button className="btn" onClick={() => setVisible((v) => v + PAGE)}>
            {t("catalog.more")}
          </button>
        </div>
      )}
    </>
  );
}
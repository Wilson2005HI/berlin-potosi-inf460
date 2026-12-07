import { useTranslation } from "react-i18next";
import type { Category, Group } from "../../types";
import { groupsByCategory } from "../../data/groups";

export type SortMode = "default" | "asc" | "desc";

interface Props {
  search: string;
  category: Category | "all";
  group: Group | "all";
  sort: SortMode;
  onSearch: (v: string) => void;
  onCategory: (v: Category | "all") => void;
  onGroup: (v: Group | "all") => void;
  onSort: (v: SortMode) => void;
}

const cats: (Category | "all")[] = ["all", "apple", "tech"];

export default function ProductFilter(p: Props) {
  const { t } = useTranslation();
  const groups = groupsByCategory[p.category];

  return (
    <div className="filters">
      <input
        className="search"
        type="search"
        placeholder={t("catalog.search")}
        value={p.search}
        onChange={(e) => p.onSearch(e.target.value)}
      />

      <div className="topbar-group">
        {cats.map((c) => (
          <button key={c} className={`chip ${p.category === c ? "active" : ""}`}
            onClick={() => p.onCategory(c)}>
            {c === "all" ? t("catalog.all") : t(`categories.${c}.title`)}
          </button>
        ))}
      </div>

      <div className="topbar-group">
        <span>{t("catalog.sortBy")}</span>
        <select value={p.sort} onChange={(e) => p.onSort(e.target.value as SortMode)}>
          <option value="default">{t("catalog.sortDefault")}</option>
          <option value="asc">{t("catalog.sortAsc")}</option>
          <option value="desc">{t("catalog.sortDesc")}</option>
        </select>
      </div>

      <div className="topbar-group filters-groups">
        <button className={`chip ${p.group === "all" ? "active" : ""}`}
          onClick={() => p.onGroup("all")}>
          {t("catalog.all")}
        </button>
        {groups.map((g) => (
          <button key={g} className={`chip ${p.group === g ? "active" : ""}`}
            onClick={() => p.onGroup(g)}>
            {t(`groups.${g}`)}
          </button>
        ))}
      </div>
    </div>
  );
}
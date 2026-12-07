import { useTranslation } from "react-i18next";
import LocationMap from "../components/map/LocationMap";
import BranchList from "../components/common/BranchList";

export default function Location() {
  const { t } = useTranslation();
  return (
    <>
      <h1>{t("location.title")}</h1>
      <p className="muted">{t("location.subtitle")}</p>
      <LocationMap />
      <BranchList />
    </>
  );
}
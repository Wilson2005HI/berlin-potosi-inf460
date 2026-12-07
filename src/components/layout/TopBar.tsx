import FontSizeSelector from "../settings/FontSizeSelector";
import ThemeSelector from "../settings/ThemeSelector";
import LanguageSelector from "../settings/LanguageSelector";

export default function TopBar() {
  return (
    <div className="topbar">
      <div className="container">
        <FontSizeSelector />
        <ThemeSelector />
        <LanguageSelector />
      </div>
    </div>
  );
}
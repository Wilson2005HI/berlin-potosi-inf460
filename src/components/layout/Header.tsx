import { Link } from "react-router-dom";
import NavMenu from "./NavMenu";
import SmartImage from "../common/SmartImage";
import { store } from "../../data/store";

export default function Header() {
  return (
    <header className="header">
      <div className="container">
        <Link to="/" className="logo">
          <SmartImage
            src="/images/logo.png"
            alt={store.name}
            className="logo-img"
            fallback={<span>📱</span>}
          />
          {store.name}
        </Link>
        <NavMenu />
      </div>
    </header>
  );
}
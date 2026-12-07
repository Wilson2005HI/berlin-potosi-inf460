import { Outlet } from "react-router-dom";
import TopBar from "./TopBar";
import Header from "./Header";
import Footer from "./Footer";
import RouteEffects from "./RouteEffects";

export default function Layout() {
  return (
    <>
      <RouteEffects />
      <TopBar />
      <Header />
      <main>
        <div className="container">
          <Outlet />
        </div>
      </main>
      <Footer />
    </>
  );
}
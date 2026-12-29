
import { Outlet } from "react-router-dom";
import Header from "../components/layout/Header/Header";
import Footer from "../components/layout/Footer/Footer";

export default function MainLayout() {
  return (
    <>
      <a className="skipLink" href="#main">Skip to content</a>
      <Header />

      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>

      <Footer />
    </>
  );
}

import { Outlet } from "react-router-dom";
import Navbar from "../../components/Navbar.jsx";
import Footer from "../../components/Footer.jsx";
import BootLoader from "../../components/BootLoader.jsx";

export default function MainLayout() {
  return (
    <div className="app-shell">
      <BootLoader />
      <div className="bg-shader" aria-hidden="true" />
      <div className="scanlines" aria-hidden="true" />
      <Navbar />
      <main className="page-main">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

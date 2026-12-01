import { Outlet } from "react-router-dom";
import { Navbar, Footer, BackgroundDecor } from "../components";

export default function MainLayout() {
  return (
    <div className="relative isolate min-h-screen bg-paper text-body">
      <BackgroundDecor />

      <div className="relative z-10">
        <Navbar />

        <main>
          <Outlet />
        </main>

        <Footer />
      </div>
    </div>
  );
}

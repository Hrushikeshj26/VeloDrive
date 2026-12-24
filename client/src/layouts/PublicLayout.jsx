import { Outlet } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

export default function PublicLayout() {
  return (
    <div className="flex min-h-screen items-center justify-center flex-col bg-bg text-ink transition-colors duration-200">
      <Navbar />
      <main className="justify-between flex-1 px-4 sm:px-6 lg:px-8">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

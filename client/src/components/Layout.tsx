import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

// Layout wraps every page. The <Outlet /> is where the
// active page component renders. Header and Footer appear
// on all pages without re-mounting on navigation.
export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

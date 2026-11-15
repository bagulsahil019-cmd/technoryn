import { Routes, Route } from "react-router-dom";
import Layout from "@/components/Layout";
import HomePage from "@/pages/HomePage";
import LaptopListingPage from "@/pages/LaptopListingPage";
import LaptopDetailPage from "@/pages/LaptopDetailPage";
import ComparePage from "@/pages/ComparePage";
import NotFoundPage from "@/pages/NotFoundPage";

// All routes are defined here — one place to see the entire
// URL structure of the application.
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="laptops" element={<LaptopListingPage />} />
        <Route path="laptops/:slug" element={<LaptopDetailPage />} />
        <Route path="compare" element={<ComparePage />} />
        <Route path="compare/:slug1/:slug2" element={<ComparePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

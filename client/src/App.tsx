import { Routes, Route } from "react-router-dom";
import Layout from "@/components/Layout";
import HomePage from "@/pages/HomePage";
import LaptopListingPage from "@/pages/LaptopListingPage";
import LaptopDetailPage from "@/pages/LaptopDetailPage";
import ComparePage from "@/pages/ComparePage";
import NotFoundPage from "@/pages/NotFoundPage";
import { CompareProvider } from "@/context/CompareContext";

export default function App() {
  return (
    <CompareProvider>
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
    </CompareProvider>
  );
}

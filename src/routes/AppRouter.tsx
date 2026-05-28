import { Route, Routes } from "react-router-dom";
import { Layout } from "../components/Layouts";
import { HomePage } from "../app/Pages/HomePage";
import { CatalogPage } from "../app/Pages/CatalogPage";
import { CartPage } from "../app/Pages/CartPage";
import { FavoritesPage } from "../app/Pages/FavoritesPage";
import { AboutPage } from "../app/Pages/AboutPage";
import { NotFaundPage } from "../app/Pages/NotFaundPage";

export function AppRouter() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/catalog" element={<CatalogPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/favorites" element={<FavoritesPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="*" element={<NotFaundPage />} />
      </Routes>
    </Layout>
  );
}

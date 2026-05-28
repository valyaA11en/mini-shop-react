import { Link } from "react-router-dom";

export function HomePage() {
  return (
    <section className="hero">
      <div className="container hero__inner">
        <div className="hero__content">
          <p className="hero_label">Новый учебный проект</p>

          <h1>Добро пожаловать в наш магазин</h1>

          <p className="hero__text">
            {" "}
            MiniShop — небольшой интернет-магазин с каталогом, корзиной,
            избранным, фильтрами и несколькими страницами.
          </p>

          <Link to="/catalog" className="button">
            Перейти к каталогу
          </Link>
        </div>
        <div className="hero__card">
          <h2>Что будет в проекте</h2>
          <ul>
            <li>React Router для страниц</li>
            <li>Redux Toolkit для корзины</li>
            <li>Фильтры и поиск товаров</li>
            <li>Избранное и localStorage</li>
            <li>Аккуратная структура проекта</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

import { Link } from "react-router-dom";
export function NotFaundPage() {
  return (
    <section className="page not-found">
      <div className="container">
        <p className="page__label">404</p>
        <h1>Страница не найдена</h1>
        <p>
          Такой страницы не сущетсвует. Возможно, адресс был введен не верно
        </p>
        <Link to="/" className="button">
          Вернуться на главную
        </Link>
      </div>
    </section>
  );
}

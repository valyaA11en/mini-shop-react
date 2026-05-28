import { NavLink } from "react-router-dom";

export function Header() {
  return (
    <header className="header">
      <div className="container header__inner">
        <NavLink to="/" className="logo">
          Mini Shop
        </NavLink>
        <nav className="nav">
          <NavLink to="/" className="nav__Link">
            Главная
          </NavLink>
        </nav>
        <nav className="nav">
          <NavLink to="/catalog" className="nav__Link">
            Каталог
          </NavLink>
          <nav className="nav">
            <NavLink to="/favorites" className="nav__Link">
              Избранное
            </NavLink>
            <NavLink to="/favorites" className="nav__Link">
              Избранное
            </NavLink>
          </nav>
        </nav>
      </div>
    </header>
  );
}

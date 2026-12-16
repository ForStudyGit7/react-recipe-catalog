import { Link, NavLink } from 'react-router-dom';

interface HeaderProps {
  favoriteCount: number;
}

export default function Header({ favoriteCount }: HeaderProps) {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link className="brand" to="/" aria-label="Recipe Catalog home">
          <span className="brand__mark" aria-hidden="true">
            RC
          </span>
          <span>Recipe Catalog</span>
        </Link>
        <nav className="primary-nav" aria-label="Main navigation">
          <NavLink end to="/" className="primary-nav__link">
            Catalog
          </NavLink>
        </nav>
        <div
          className="favorite-count"
          aria-label={`${favoriteCount} saved favorite recipes`}
        >
          <span>Favorites</span>
          <span className="favorite-count__badge" aria-hidden="true">
            {favoriteCount}
          </span>
        </div>
      </div>
    </header>
  );
}

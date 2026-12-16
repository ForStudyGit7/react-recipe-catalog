import { Link, NavLink } from 'react-router-dom';

export type Theme = 'light' | 'dark';

interface HeaderProps {
  favoriteCount: number;
  showOnlyFavorites: boolean;
  onToggleFavorites: () => void;
  theme: Theme;
  onToggleTheme: () => void;
}

export default function Header({
  favoriteCount,
  showOnlyFavorites,
  onToggleFavorites,
  theme,
  onToggleTheme,
}: HeaderProps) {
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
        <button
          className="favorite-count"
          type="button"
          aria-pressed={showOnlyFavorites}
          aria-label={`${showOnlyFavorites ? 'Show all recipes' : 'Show favorites only'}; ${favoriteCount} saved`}
          onClick={onToggleFavorites}
        >
          <span>{showOnlyFavorites ? 'All recipes' : 'Favorites'}</span>
          <span className="favorite-count__badge" aria-hidden="true">
            {favoriteCount}
          </span>
        </button>
        <button
          className="theme-toggle"
          type="button"
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
          onClick={onToggleTheme}
        >
          <span className="theme-toggle__icon" aria-hidden="true">
            {theme === 'light' ? '☾' : '☀'}
          </span>
          <span>{theme === 'light' ? 'Dark' : 'Light'}</span>
        </button>
      </div>
    </header>
  );
}

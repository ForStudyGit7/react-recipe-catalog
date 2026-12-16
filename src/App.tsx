import { useEffect, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import Footer from './components/Footer';
import Header, { type Theme } from './components/Header';
import CatalogPage from './pages/CatalogPage';
import NotFoundPage from './pages/NotFoundPage';
import RecipePage from './pages/RecipePage';
import './App.css';

function readFavoriteIds(): number[] {
  try {
    const storedFavorites: unknown = JSON.parse(
      window.localStorage.getItem('recipe-catalog:favorites') ?? '[]'
    );
    if (!Array.isArray(storedFavorites)) {
      return [];
    }
    return storedFavorites.filter(
      (favoriteId): favoriteId is number =>
        typeof favoriteId === 'number' && Number.isInteger(favoriteId)
    );
  } catch {
    return [];
  }
}

function readTheme(): Theme {
  try {
    const savedTheme = window.localStorage.getItem('recipe-catalog:theme');
    if (savedTheme === 'light' || savedTheme === 'dark') {
      return savedTheme;
    }
  } catch {
    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

function App() {
  const [favoriteIds, setFavoriteIds] = useState<number[]>(readFavoriteIds);
  const [theme, setTheme] = useState<Theme>(readTheme);
  const [showOnlyFavorites, setShowOnlyFavorites] = useState(false);

  useEffect(() => {
    window.localStorage.setItem(
      'recipe-catalog:favorites',
      JSON.stringify(favoriteIds)
    );
  }, [favoriteIds]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem('recipe-catalog:theme', theme);
    } catch {
      // The selected theme still applies when storage is unavailable.
    }
  }, [theme]);

  function toggleFavorite(recipeId: number) {
    setFavoriteIds((currentFavorites) =>
      currentFavorites.includes(recipeId)
        ? currentFavorites.filter((id) => id !== recipeId)
        : [...currentFavorites, recipeId]
    );
  }

  return (
    <div className="app-shell">
      <Header
        favoriteCount={favoriteIds.length}
        showOnlyFavorites={showOnlyFavorites}
        onToggleFavorites={() =>
          setShowOnlyFavorites((showingFavorites) => !showingFavorites)
        }
        theme={theme}
        onToggleTheme={() =>
          setTheme((currentTheme) =>
            currentTheme === 'light' ? 'dark' : 'light'
          )
        }
      />
      <main className="site-main">
        <Routes>
          <Route
            path="/"
            element={
              <CatalogPage
                favoriteIds={favoriteIds}
                onToggleFavorite={toggleFavorite}
                showOnlyFavorites={showOnlyFavorites}
              />
            }
          />
          <Route
            path="/recipe/:id"
            element={
              <RecipePage
                favoriteIds={favoriteIds}
                onToggleFavorite={toggleFavorite}
              />
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;

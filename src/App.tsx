import { useEffect, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import Footer from './components/Footer';
import Header from './components/Header';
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

function App() {
  const [favoriteIds, setFavoriteIds] = useState<number[]>(readFavoriteIds);

  useEffect(() => {
    window.localStorage.setItem(
      'recipe-catalog:favorites',
      JSON.stringify(favoriteIds)
    );
  }, [favoriteIds]);

  function toggleFavorite(recipeId: number) {
    setFavoriteIds((currentFavorites) =>
      currentFavorites.includes(recipeId)
        ? currentFavorites.filter((id) => id !== recipeId)
        : [...currentFavorites, recipeId]
    );
  }

  return (
    <div className="app-shell">
      <Header favoriteCount={favoriteIds.length} />
      <main className="site-main">
        <Routes>
          <Route
            path="/"
            element={
              <CatalogPage
                favoriteIds={favoriteIds}
                onToggleFavorite={toggleFavorite}
              />
            }
          />
          <Route path="/recipe/:id" element={<RecipePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;

import { useEffect, useState } from 'react';
import RequestStatus from '../components/RequestStatus';
import RecipeList from '../components/RecipeList';
import SearchForm, { type DifficultyFilter } from '../components/SearchForm';
import { fetchRecipes } from '../api/recipes';
import type { Recipe } from '../types/recipe';

interface CatalogPageProps {
  favoriteIds: number[];
  onToggleFavorite: (recipeId: number) => void;
  showOnlyFavorites: boolean;
}

type CatalogRequest =
  { key: string; recipes: Recipe[] } | { key: string; error: string };

function getSavedQuery() {
  try {
    return window.localStorage.getItem('recipe-catalog:last-query') ?? '';
  } catch {
    return '';
  }
}

export default function CatalogPage({
  favoriteIds,
  onToggleFavorite,
  showOnlyFavorites,
}: CatalogPageProps) {
  const [query, setQuery] = useState(getSavedQuery);
  const [difficulty, setDifficulty] = useState<DifficultyFilter>('All');
  const [request, setRequest] = useState<CatalogRequest | null>(null);
  const [retryCount, setRetryCount] = useState(0);
  const requestKey = JSON.stringify([query, retryCount]);

  useEffect(() => {
    document.title = 'Recipe Catalog | Discover recipes';
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    fetchRecipes(query.trim(), controller.signal)
      .then((results) => {
        if (!controller.signal.aborted) {
          setRequest({ key: requestKey, recipes: results });
        }
      })
      .catch((requestError: unknown) => {
        if (!controller.signal.aborted) {
          setRequest({
            key: requestKey,
            error:
              requestError instanceof Error
                ? requestError.message
                : 'Unable to load recipes. Please try again.',
          });
        }
      });

    return () => controller.abort();
  }, [query, requestKey]);

  const activeRequest = request?.key === requestKey ? request : null;
  const isLoading = activeRequest === null;
  const error =
    activeRequest && 'error' in activeRequest ? activeRequest.error : null;
  const recipes =
    activeRequest && 'recipes' in activeRequest ? activeRequest.recipes : [];

  const difficultyFilteredRecipes =
    difficulty === 'All'
      ? recipes
      : recipes.filter((recipe) => recipe.difficulty === difficulty);
  const visibleRecipes = showOnlyFavorites
    ? difficultyFilteredRecipes.filter((recipe) =>
        favoriteIds.includes(recipe.id)
      )
    : difficultyFilteredRecipes;

  return (
    <div className="catalog-page">
      <section className="catalog-intro" aria-labelledby="catalog-title">
        <p className="eyebrow">A little inspiration goes a long way</p>
        <h1 id="catalog-title">Find your next favorite.</h1>
        <p className="catalog-intro__description">
          Browse dishes from around the world, then save the ones you want to
          make.
        </p>
      </section>

      <SearchForm
        query={query}
        difficulty={difficulty}
        onQueryChange={setQuery}
        onDifficultyChange={setDifficulty}
        onSubmit={() => setRetryCount((count) => count + 1)}
        onClear={() => {
          setQuery('');
          setDifficulty('All');
        }}
      />

      <section className="catalog-results" aria-label="Recipe results">
        <div className="catalog-results__heading">
          <div>
            <p className="eyebrow">The collection</p>
            <h2>
              {showOnlyFavorites
                ? 'Your saved recipes'
                : query
                  ? `Results for “${query}”`
                  : 'Recipes to explore'}
            </h2>
          </div>
          {!isLoading && !error && (
            <span className="catalog-results__count">
              {visibleRecipes.length}{' '}
              {visibleRecipes.length === 1 ? 'recipe' : 'recipes'}
            </span>
          )}
        </div>

        <RequestStatus
          isLoading={isLoading}
          error={error}
          isEmpty={!isLoading && !error && visibleRecipes.length === 0}
          onRetry={() => setRetryCount((count) => count + 1)}
        />

        {!isLoading && !error && visibleRecipes.length > 0 && (
          <RecipeList
            recipes={visibleRecipes}
            favoriteIds={favoriteIds}
            onToggleFavorite={onToggleFavorite}
          />
        )}
      </section>
    </div>
  );
}

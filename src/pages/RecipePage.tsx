import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import RequestStatus from '../components/RequestStatus';
import RecipeDetails from '../components/RecipeDetails';
import { fetchRecipeById } from '../api/recipes';
import type { Recipe } from '../types/recipe';

type RecipeRequest =
  { key: string; recipe: Recipe } | { key: string; error: string };

interface RecipePageProps {
  favoriteIds: number[];
  onToggleFavorite: (recipeId: number) => void;
}

export default function RecipePage({
  favoriteIds,
  onToggleFavorite,
}: RecipePageProps) {
  const { id } = useParams<{ id: string }>();
  const [request, setRequest] = useState<RecipeRequest | null>(null);
  const [retryCount, setRetryCount] = useState(0);
  const requestKey = JSON.stringify([id, retryCount]);
  const activeRequest = request?.key === requestKey ? request : null;
  const isLoading = Boolean(id) && activeRequest === null;
  const recipe =
    activeRequest && 'recipe' in activeRequest ? activeRequest.recipe : null;
  const error = !id
    ? 'A recipe ID was not provided.'
    : activeRequest && 'error' in activeRequest
      ? activeRequest.error
      : null;

  useEffect(() => {
    document.title = recipe
      ? `${recipe.name} | Recipe Catalog`
      : 'Recipe details | Recipe Catalog';
  }, [recipe]);

  useEffect(() => {
    if (!id) {
      return;
    }

    const controller = new AbortController();

    fetchRecipeById(id, controller.signal)
      .then((result) => {
        if (!controller.signal.aborted) {
          setRequest({ key: requestKey, recipe: result });
        }
      })
      .catch((requestError: unknown) => {
        if (!controller.signal.aborted) {
          setRequest({
            key: requestKey,
            error:
              requestError instanceof Error
                ? requestError.message
                : 'Unable to load this recipe. Please try again.',
          });
        }
      });

    return () => controller.abort();
  }, [id, requestKey]);

  return (
    <div className="recipe-page">
      <Link className="back-link" to="/">
        <span aria-hidden="true">←</span> Back to Catalog
      </Link>
      <RequestStatus
        isLoading={isLoading}
        error={error}
        isEmpty={!isLoading && !error && !recipe}
        onRetry={() => setRetryCount((count) => count + 1)}
      />
      {recipe && !isLoading && (
        <RecipeDetails
          recipe={recipe}
          isFavorite={favoriteIds.includes(recipe.id)}
          onToggleFavorite={onToggleFavorite}
        />
      )}
    </div>
  );
}

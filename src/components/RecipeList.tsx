import type { Recipe } from '../types/recipe';
import RecipeCard from './RecipeCard';

interface RecipeListProps {
  recipes: Recipe[];
  favoriteIds: number[];
  onToggleFavorite: (recipeId: number) => void;
}

export default function RecipeList({
  recipes,
  favoriteIds,
  onToggleFavorite,
}: RecipeListProps) {
  return (
    <ul className="recipe-grid" aria-label="Recipes">
      {recipes.map((recipe) => (
        <li key={recipe.id}>
          <RecipeCard
            recipe={recipe}
            isFavorite={favoriteIds.includes(recipe.id)}
            onToggleFavorite={onToggleFavorite}
          />
        </li>
      ))}
    </ul>
  );
}

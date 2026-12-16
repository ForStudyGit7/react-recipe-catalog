import { Link } from 'react-router-dom';
import type { Recipe } from '../types/recipe';

interface RecipeCardProps {
  recipe: Recipe;
  isFavorite: boolean;
  onToggleFavorite: (recipeId: number) => void;
}

export default function RecipeCard({
  recipe,
  isFavorite,
  onToggleFavorite,
}: RecipeCardProps) {
  const totalMinutes = recipe.prepTimeMinutes + recipe.cookTimeMinutes;

  return (
    <article className="recipe-card">
      <Link className="recipe-card__link" to={`/recipe/${recipe.id}`}>
        <div className="recipe-card__image-wrap">
          <img
            className="recipe-card__image"
            src={recipe.image}
            alt={`Prepared ${recipe.name}`}
            loading="lazy"
          />
          <span className="recipe-card__difficulty">{recipe.difficulty}</span>
        </div>
        <div className="recipe-card__content">
          <div className="recipe-card__eyebrow">
            <span>{recipe.cuisine}</span>
            <span
              className="recipe-card__rating"
              aria-label={`Rated ${recipe.rating} out of 5`}
            >
              <span aria-hidden="true">★</span> {recipe.rating.toFixed(1)}
            </span>
          </div>
          <h2>{recipe.name}</h2>
          <p className="recipe-card__time">
            {recipe.prepTimeMinutes} min prep
            <span aria-hidden="true">·</span>
            {recipe.cookTimeMinutes} min cook
          </p>
          <span className="recipe-card__total">{totalMinutes} min total</span>
        </div>
      </Link>
      <button
        className={`favorite-button${isFavorite ? ' is-favorite' : ''}`}
        type="button"
        aria-label={
          isFavorite
            ? `Remove ${recipe.name} from favorites`
            : `Add ${recipe.name} to favorites`
        }
        aria-pressed={isFavorite}
        onClick={(event) => {
          event.preventDefault();
          event.stopPropagation();
          onToggleFavorite(recipe.id);
        }}
      >
        {isFavorite ? 'Saved' : 'Save'}
      </button>
    </article>
  );
}

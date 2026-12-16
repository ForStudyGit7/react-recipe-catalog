import { useEffect, useState } from 'react';
import type { Recipe } from '../types/recipe';

interface RecipeDetailsProps {
  recipe: Recipe;
  isFavorite: boolean;
  onToggleFavorite: (recipeId: number) => void;
}

export default function RecipeDetails({
  recipe,
  isFavorite,
  onToggleFavorite,
}: RecipeDetailsProps) {
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    if (!feedback) {
      return;
    }
    const timeoutId = window.setTimeout(() => setFeedback(''), 2500);
    return () => window.clearTimeout(timeoutId);
  }, [feedback]);

  async function handleShare() {
    try {
      if (typeof navigator.share === 'function') {
        await navigator.share({
          title: recipe.name,
          text: `Take a look at this ${recipe.name} recipe.`,
          url: window.location.href,
        });
        return;
      }

      await navigator.clipboard.writeText(window.location.href);
      setFeedback('Link copied!');
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') {
        return;
      }
      setFeedback('Unable to share this recipe right now.');
    }
  }

  function handleDownload() {
    const recipeText = [
      recipe.name,
      '',
      `Prep time: ${recipe.prepTimeMinutes} minutes`,
      `Cook time: ${recipe.cookTimeMinutes} minutes`,
      '',
      'Ingredients:',
      ...recipe.ingredients.map((ingredient) => `- ${ingredient}`),
      '',
      'Instructions:',
      ...recipe.instructions.map(
        (instruction, index) => `${index + 1}. ${instruction}`
      ),
      '',
    ].join('\n');
    const file = new Blob([recipeText], { type: 'text/plain;charset=utf-8' });
    const downloadUrl = URL.createObjectURL(file);
    const downloadLink = document.createElement('a');
    const fileName =
      recipe.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '') || 'recipe';

    downloadLink.href = downloadUrl;
    downloadLink.download = `${fileName}.txt`;
    document.body.append(downloadLink);
    downloadLink.click();
    downloadLink.remove();
    window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
  }

  return (
    <article className="recipe-details">
      <div className="recipe-details__hero">
        <img
          className="recipe-details__image"
          src={recipe.image}
          alt={`Prepared ${recipe.name}`}
        />
        <div className="recipe-details__summary">
          <p className="eyebrow">{recipe.cuisine} cuisine</p>
          <h1>{recipe.name}</h1>
          <p className="recipe-details__rating">
            <span aria-hidden="true">★</span> {recipe.rating.toFixed(1)}
            <span className="muted">({recipe.reviewCount} reviews)</span>
          </p>
          <div className="recipe-details__tags" aria-label="Recipe tags">
            {recipe.tags.map((tag, index) => (
              <span className="tag" key={`${tag}-${index}`}>
                {tag}
              </span>
            ))}
          </div>
          <div className="recipe-details__actions">
            <button
              className="button button--detail-favorite"
              type="button"
              aria-pressed={isFavorite}
              onClick={() => onToggleFavorite(recipe.id)}
            >
              {isFavorite ? 'Saved to favorites' : 'Save to favorites'}
            </button>
            <button
              className="button button--detail-secondary"
              type="button"
              onClick={handleShare}
            >
              Share Recipe
            </button>
            <button
              className="button button--detail-secondary"
              type="button"
              onClick={handleDownload}
            >
              Download Recipe (.txt)
            </button>
          </div>
          <p
            className="recipe-details__feedback"
            role="status"
            aria-live="polite"
          >
            {feedback}
          </p>
        </div>
      </div>

      <dl className="recipe-facts">
        <div>
          <dt>Prep</dt>
          <dd>{recipe.prepTimeMinutes} min</dd>
        </div>
        <div>
          <dt>Cook</dt>
          <dd>{recipe.cookTimeMinutes} min</dd>
        </div>
        <div>
          <dt>Servings</dt>
          <dd>{recipe.servings}</dd>
        </div>
        <div>
          <dt>Calories</dt>
          <dd>{recipe.caloriesPerServing} per serving</dd>
        </div>
        <div>
          <dt>Difficulty</dt>
          <dd>{recipe.difficulty}</dd>
        </div>
      </dl>

      <p className="recipe-details__meal-types">
        <strong>Best for:</strong> {recipe.mealType.join(', ')}
      </p>

      <div className="recipe-details__body">
        <section
          className="recipe-section"
          aria-labelledby="ingredients-heading"
        >
          <p className="eyebrow">Gather these</p>
          <h2 id="ingredients-heading">Ingredients</h2>
          <ul className="ingredient-list">
            {recipe.ingredients.map((ingredient, index) => (
              <li key={`${ingredient}-${index}`}>{ingredient}</li>
            ))}
          </ul>
        </section>

        <section
          className="recipe-section"
          aria-labelledby="instructions-heading"
        >
          <p className="eyebrow">Make it happen</p>
          <h2 id="instructions-heading">Method</h2>
          <ol className="instruction-list">
            {recipe.instructions.map((instruction, index) => (
              <li key={`${instruction}-${index}`}>
                <span className="instruction-list__number" aria-hidden="true">
                  {index + 1}
                </span>
                <p>{instruction}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </article>
  );
}

import type { Recipe } from '../types/recipe';

interface RecipeDetailsProps {
  recipe: Recipe;
}

export default function RecipeDetails({ recipe }: RecipeDetailsProps) {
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

import type { Recipe, RecipesResponse } from '../types/recipe';

const RECIPES_URL = 'https://dummyjson.com/recipes';

export async function fetchRecipes(
  query?: string,
  signal?: AbortSignal
): Promise<Recipe[]> {
  const searchQuery = query?.trim();
  const url = searchQuery
    ? `${RECIPES_URL}/search?q=${encodeURIComponent(searchQuery)}`
    : `${RECIPES_URL}?limit=0`;
  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error(
      `Failed to fetch recipes: HTTP ${response.status} ${response.statusText}`
    );
  }

  const data = (await response.json()) as RecipesResponse;
  return data.recipes;
}

export async function fetchRecipeById(
  id: string,
  signal?: AbortSignal
): Promise<Recipe> {
  const response = await fetch(`${RECIPES_URL}/${encodeURIComponent(id)}`, {
    signal,
  });

  if (response.status === 404) {
    throw new Error(`Recipe with id "${id}" was not found (HTTP 404).`);
  }

  if (!response.ok) {
    throw new Error(
      `Failed to fetch recipe "${id}": HTTP ${response.status} ${response.statusText}`
    );
  }

  return (await response.json()) as Recipe;
}

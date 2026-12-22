const FAVORITES_KEY = 'flavorverse:favorites:v1';

export function getFavorites() {
  try {
    const raw = window.localStorage.getItem(FAVORITES_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function isFavoriteRecipe(idMeal) {
  return getFavorites().some((item) => item.idMeal === idMeal);
}

export function toggleFavoriteRecipe(recipe) {
  if (!recipe?.idMeal) return getFavorites();
  const current = getFavorites();
  const exists = current.some((item) => item.idMeal === recipe.idMeal);
  const next = exists
    ? current.filter((item) => item.idMeal !== recipe.idMeal)
    : [
        {
          idMeal: recipe.idMeal,
          strMeal: recipe.strMeal,
          strMealThumb: recipe.strMealThumb,
          strCategory: recipe.strCategory || '',
          strArea: recipe.strArea || '',
        },
        ...current,
      ];
  try {
    window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event('flavorverse:favorites-updated'));
  } catch {
    // Ignore storage quota errors
  }
  return next;
}

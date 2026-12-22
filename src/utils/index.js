const API_BASE = 'https://www.themealdb.com/api/json/v1/1';

export async function fetchRecipes(query) {
  if (!query) return [];
  const url = `${API_BASE}/search.php?s=${encodeURIComponent(query)}`;
  const response = await fetch(url);
  if (!response.ok) throw new Error('Failed to load recipes');
  const data = await response.json();
  return data.meals || [];
}

export async function fetchRecipe(id) {
  if (!id) return null;
  const url = `${API_BASE}/lookup.php?i=${encodeURIComponent(id)}`;
  const response = await fetch(url);
  if (!response.ok) throw new Error('Failed to load recipe');
  const data = await response.json();
  return data.meals ? data.meals[0] : null;
}

export async function fetchCategories() {
  const response = await fetch(`${API_BASE}/categories.php`);
  if (!response.ok) return [];
  const data = await response.json();
  return data.categories || [];
}

export async function fetchByCategory(category) {
  if (!category) return [];
  const response = await fetch(
    `${API_BASE}/filter.php?c=${encodeURIComponent(category)}`
  );
  if (!response.ok) throw new Error('Failed to filter by category');
  const data = await response.json();
  return (data.meals || []).map((meal) => ({
    ...meal,
    strCategory: category,
  }));
}

export async function fetchAreas() {
  const response = await fetch(`${API_BASE}/list.php?a=list`);
  if (!response.ok) return [];
  const data = await response.json();
  return (data.meals || []).map((item) => item.strArea).filter(Boolean);
}

export async function fetchByArea(area) {
  if (!area) return [];
  const response = await fetch(
    `${API_BASE}/filter.php?a=${encodeURIComponent(area)}`
  );
  if (!response.ok) throw new Error('Failed to filter by cuisine');
  const data = await response.json();
  return (data.meals || []).map((meal) => ({
    ...meal,
    strArea: area,
  }));
}

export async function fetchRandomRecipe() {
  const response = await fetch(`${API_BASE}/random.php`);
  if (!response.ok) throw new Error('Failed to load random recipe');
  const data = await response.json();
  return data.meals ? data.meals[0] : null;
}

export function extractYoutubeId(url) {
  if (!url) return '';
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes('youtu.be')) {
      return parsed.pathname.slice(1);
    }
    return parsed.searchParams.get('v') || '';
  } catch {
    return '';
  }
}

export async function translateStep(text, targetLang) {
  if (!text || targetLang === 'en') return text;
  const cacheKey = `fv:tr:${targetLang}:${text.slice(0, 60)}:${text.length}`;
  try {
    const cached = window.localStorage.getItem(cacheKey);
    if (cached) return cached;
  } catch {
    // Ignore
  }

  try {
    const chunk = text.slice(0, 480);
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
      chunk
    )}&langpair=en|${encodeURIComponent(targetLang)}`;
    const res = await fetch(url);
    if (!res.ok) return text;
    const data = await res.json();
    const translated = data?.responseData?.translatedText;
    if (translated && !translated.includes('MYMEMORY WARNING')) {
      try {
        window.localStorage.setItem(cacheKey, translated);
      } catch {
        // Ignore
      }
      return translated;
    }
  } catch {
    // Fallback to original
  }
  return text;
}

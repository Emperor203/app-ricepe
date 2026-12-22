import React, { useEffect, useState } from 'react';
import { BiSearchAlt2 } from 'react-icons/bi';
import Loading from './Loading';
import RecipeCard from './RecipeCard';
import {
  fetchAreas,
  fetchByArea,
  fetchByCategory,
  fetchCategories,
  fetchRecipes,
} from '../utils';
import { useLang } from '../utils/i18n';

const QUICK_CATEGORIES = [
  'All',
  'Breakfast',
  'Chicken',
  'Beef',
  'Pasta',
  'Seafood',
  'Vegetarian',
  'Dessert',
];

function Recipes() {
  const { t, tCategory } = useLang();
  const [allRecipes, setAllRecipes] = useState([]);
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeArea, setActiveArea] = useState('');
  const [areas, setAreas] = useState([]);
  const [categories, setCategories] = useState(QUICK_CATEGORIES);
  const [limit, setLimit] = useState(12);
  const [loading, setLoading] = useState(false);

  // Load available cuisines & categories once
  useEffect(() => {
    fetchAreas()
      .then((list) => {
        if (list.length) setAreas(list);
      })
      .catch(() => {});
    fetchCategories()
      .then((list) => {
        if (list.length) {
          const names = list.map((c) => c.strCategory).slice(0, 10);
          setCategories(['All', ...names]);
        }
      })
      .catch(() => {});
  }, []);

  const loadDefault = async () => {
    setLoading(true);
    try {
      const data = await fetchRecipes('a');
      setAllRecipes(data || []);
    } catch {
      setAllRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDefault();
  }, []);

  const handleSearch = async (e) => {
    e?.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      setActiveCategory('All');
      setActiveArea('');
      loadDefault();
      return;
    }
    setLoading(true);
    setActiveCategory('');
    setActiveArea('');
    setLimit(12);
    try {
      const data = await fetchRecipes(trimmed);
      setAllRecipes(data || []);
    } catch {
      setAllRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryClick = async (cat) => {
    setActiveCategory(cat);
    setActiveArea('');
    setQuery('');
    setLimit(12);
    if (cat === 'All') {
      loadDefault();
      return;
    }
    setLoading(true);
    try {
      const data = await fetchByCategory(cat);
      setAllRecipes(data || []);
    } catch {
      setAllRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  const handleAreaChange = async (area) => {
    setActiveArea(area);
    setActiveCategory('');
    setQuery('');
    setLimit(12);
    if (!area) {
      setActiveCategory('All');
      loadDefault();
      return;
    }
    setLoading(true);
    try {
      const data = await fetchByArea(area);
      setAllRecipes(data || []);
    } catch {
      setAllRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  const displayedRecipes = allRecipes.slice(0, limit);

  return (
    <div className="w-full py-10">
      {/* Search + Cuisine Filter Bar */}
      <div className="mx-auto flex max-w-4xl flex-col gap-3 sm:flex-row">
        <form onSubmit={handleSearch} className="relative flex flex-1">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="fv-surface h-12 w-full rounded-full pl-5 pr-12 text-sm text-[var(--fv-ink)] placeholder:text-[var(--fv-ink-dim)] outline-none transition focus:border-[var(--fv-accent)]"
          />
          <button
            type="submit"
            aria-label="Search"
            className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[var(--fv-accent)] text-black transition hover:brightness-110"
          >
            <BiSearchAlt2 size={18} />
          </button>
        </form>

        <select
          value={activeArea}
          onChange={(e) => handleAreaChange(e.target.value)}
          aria-label="Filter by world cuisine"
          className="fv-surface h-12 cursor-pointer rounded-full px-4 text-sm text-[var(--fv-ink)] outline-none focus:border-[var(--fv-accent)] sm:w-52"
        >
          <option value="">{t.allCuisines}</option>
          {areas.map((area) => (
            <option key={area} value={area}>
              {area}
            </option>
          ))}
        </select>
      </div>

      {/* Category Chips */}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
        {categories.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => handleCategoryClick(cat)}
              className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                isActive
                  ? 'bg-[var(--fv-accent)] text-black shadow-sm'
                  : 'fv-surface text-[var(--fv-ink-dim)] hover:border-[var(--fv-accent)] hover:text-[var(--fv-ink)]'
              }`}
            >
              {tCategory(cat)}
            </button>
          );
        })}
      </div>

      {/* Results Count */}
      <div className="mt-6 flex items-center justify-between text-xs text-[var(--fv-ink-dim)]">
        <span>
          {activeArea
            ? `${activeArea} • ${t.cuisineSuffix}`
            : activeCategory && activeCategory !== 'All'
              ? `${tCategory(activeCategory)} • ${t.recipesSuffix}`
              : query
                ? `${t.searchPrefix}: "${query}"`
                : t.featuredRecipes}
        </span>
        <span>
          {allRecipes.length} {t.dishes}
        </span>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="flex justify-center py-20">
          <Loading />
        </div>
      ) : displayedRecipes.length > 0 ? (
        <>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {displayedRecipes.map((recipe) => (
              <RecipeCard key={recipe.idMeal} recipe={recipe} />
            ))}
          </div>

          {limit < allRecipes.length && (
            <div className="mt-10 flex justify-center">
              <button
                type="button"
                onClick={() => setLimit((prev) => prev + 12)}
                className="cursor-pointer rounded-full bg-[var(--fv-accent)] px-7 py-2.5 text-sm font-bold text-black transition hover:brightness-110"
              >
                {t.showMore} ({allRecipes.length - limit} {t.left})
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="fv-surface mt-8 rounded-2xl p-12 text-center text-[var(--fv-ink-dim)]">
          {t.noRecipes}
        </div>
      )}
    </div>
  );
}

export default Recipes;

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AiFillHeart } from 'react-icons/ai';
import RecipeCard from '../components/RecipeCard';
import { getFavorites } from '../utils/favorites';
import { useLang } from '../utils/i18n';

const Favorites = () => {
  const { t } = useLang();
  const [favorites, setFavorites] = useState(() => getFavorites());

  useEffect(() => {
    const sync = () => setFavorites(getFavorites());
    window.addEventListener('flavorverse:favorites-updated', sync);
    return () => window.removeEventListener('flavorverse:favorites-updated', sync);
  }, []);

  return (
    <div className="mx-auto min-h-[70vh] max-w-[1440px] px-4 py-10 md:px-10 lg:px-16">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-rose-500">
            <AiFillHeart /> {t.personalCookbook}
          </span>
          <h1 className="mt-1 text-3xl font-extrabold text-[var(--fv-ink)]">
            {t.savedRecipes} ({favorites.length})
          </h1>
        </div>

        <Link
          to="/"
          className="rounded-full bg-[var(--fv-accent)] px-5 py-2 text-xs font-bold text-black transition hover:brightness-110"
        >
          {t.exploreMore}
        </Link>
      </div>

      {favorites.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {favorites.map((recipe) => (
            <RecipeCard key={recipe.idMeal} recipe={recipe} />
          ))}
        </div>
      ) : (
        <div className="fv-surface mt-10 rounded-3xl p-14 text-center">
          <p className="text-base font-semibold text-[var(--fv-ink)]">
            {t.cookbookEmpty}
          </p>
          <p className="mt-2 text-sm text-[var(--fv-ink-dim)]">
            {t.cookbookHint}
          </p>
          <Link
            to="/"
            className="mt-6 inline-block rounded-full bg-[var(--fv-accent)] px-6 py-2.5 text-sm font-bold text-black"
          >
            {t.browseRecipes}
          </Link>
        </div>
      )}
    </div>
  );
};

export default Favorites;

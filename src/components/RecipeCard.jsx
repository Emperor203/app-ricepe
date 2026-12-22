import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AiFillHeart, AiOutlineHeart } from 'react-icons/ai';
import { isFavoriteRecipe, toggleFavoriteRecipe } from '../utils/favorites';

const RecipeCard = ({ recipe }) => {
  const [fav, setFav] = useState(() => isFavoriteRecipe(recipe?.idMeal));

  useEffect(() => {
    const sync = () => setFav(isFavoriteRecipe(recipe?.idMeal));
    window.addEventListener('flavorverse:favorites-updated', sync);
    return () => window.removeEventListener('flavorverse:favorites-updated', sync);
  }, [recipe?.idMeal]);

  const handleToggleFav = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavoriteRecipe(recipe);
    setFav((prev) => !prev);
  };

  return (
    <div className="fv-surface group relative flex flex-col overflow-hidden rounded-2xl shadow-md transition duration-200 hover:-translate-y-1 hover:border-[var(--fv-accent)] hover:shadow-xl">
      <button
        type="button"
        onClick={handleToggleFav}
        aria-label={fav ? 'Remove from favorites' : 'Save to favorites'}
        className="absolute right-3 top-3 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-black/60 text-lg backdrop-blur-sm transition hover:scale-110"
      >
        {fav ? (
          <AiFillHeart className="text-rose-500" />
        ) : (
          <AiOutlineHeart className="text-white" />
        )}
      </button>

      <Link to={`/recipes/${recipe.idMeal}`} className="flex flex-1 flex-col">
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-black/20">
          <img
            src={recipe.strMealThumb}
            alt={recipe.strMeal}
            loading="lazy"
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        </div>

        <div className="flex flex-1 flex-col justify-between p-4">
          <h3 className="line-clamp-2 text-base font-bold text-[var(--fv-ink)] transition group-hover:text-[var(--fv-accent)]">
            {recipe.strMeal}
          </h3>

          {(recipe.strCategory || recipe.strArea) && (
            <div className="mt-3 flex flex-wrap gap-1.5 text-[11px] font-semibold">
              {recipe.strCategory && (
                <span className="rounded-full bg-[var(--fv-accent)]/15 px-2.5 py-0.5 text-[var(--fv-accent)]">
                  {recipe.strCategory}
                </span>
              )}
              {recipe.strArea && (
                <span className="rounded-full bg-[var(--fv-accent-warm)]/15 px-2.5 py-0.5 text-[var(--fv-accent-warm)]">
                  {recipe.strArea}
                </span>
              )}
            </div>
          )}
        </div>
      </Link>
    </div>
  );
};

export default RecipeCard;

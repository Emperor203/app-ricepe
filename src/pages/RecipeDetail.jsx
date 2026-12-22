import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AiFillHeart, AiOutlineHeart, AiOutlineCheck } from 'react-icons/ai';
import { FiArrowLeft, FiClock, FiPlay, FiPause, FiRotateCcw, FiShare2 } from 'react-icons/fi';
import { extractYoutubeId, fetchByCategory, fetchRecipe, translateStep } from '../utils';
import { isFavoriteRecipe, toggleFavoriteRecipe } from '../utils/favorites';
import Loading from '../components/Loading';
import RecipeCard from '../components/RecipeCard';
import { useLang } from '../utils/i18n';

function formatTimer(totalSec) {
  const mins = Math.floor(totalSec / 60)
    .toString()
    .padStart(2, '0');
  const secs = (totalSec % 60).toString().padStart(2, '0');
  return `${mins}:${secs}`;
}

const RecipeDetail = () => {
  const { id } = useParams();
  const { lang, t, tCategory } = useLang();
  const [recipe, setRecipe] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fav, setFav] = useState(false);
  const [checkedItems, setCheckedItems] = useState({});
  const [copied, setCopied] = useState(false);
  const [translatedSteps, setTranslatedSteps] = useState([]);
  const [translating, setTranslating] = useState(false);

  // Built-in cooking timer
  const [timerSec, setTimerSec] = useState(600);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setCheckedItems({});
    setTimerRunning(false);
    setTimerSec(600);

    const getRecipe = async () => {
      setLoading(true);
      try {
        const data = await fetchRecipe(id);
        setRecipe(data);
        setFav(isFavoriteRecipe(data?.idMeal));

        if (data?.strCategory) {
          const rec = await fetchByCategory(data.strCategory);
          setRecommendations(
            rec.filter((r) => r.idMeal !== data.idMeal).slice(0, 4)
          );
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    getRecipe();
  }, [id]);

  useEffect(() => {
    if (!timerRunning) return;
    if (timerSec <= 0) {
      setTimerRunning(false);
      return;
    }
    const interval = setInterval(() => {
      setTimerSec((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => clearInterval(interval);
  }, [timerRunning, timerSec]);

  const ingredients = useMemo(() => {
    if (!recipe) return [];
    const list = [];
    for (let i = 1; i <= 20; i += 1) {
      const ing = recipe[`strIngredient${i}`]?.trim();
      const measure = recipe[`strMeasure${i}`]?.trim();
      if (ing) {
        list.push({ name: ing, measure: measure || '' });
      }
    }
    return list;
  }, [recipe]);

  const steps = useMemo(() => {
    if (!recipe?.strInstructions) return [];
    return recipe.strInstructions
      .split(/\r?\n+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 3);
  }, [recipe]);

  // Auto-translate instructions when language is RU or UZ
  useEffect(() => {
    if (!steps.length) {
      setTranslatedSteps([]);
      return;
    }
    if (lang === 'en') {
      setTranslatedSteps(steps);
      setTranslating(false);
      return;
    }

    let cancelled = false;
    setTranslating(true);
    setTranslatedSteps(steps);

    Promise.all(steps.map((step) => translateStep(step, lang)))
      .then((res) => {
        if (!cancelled) {
          setTranslatedSteps(res);
          setTranslating(false);
        }
      })
      .catch(() => {
        if (!cancelled) setTranslating(false);
      });

    return () => {
      cancelled = true;
    };
  }, [steps, lang]);

  const youtubeId = useMemo(
    () => extractYoutubeId(recipe?.strYoutube),
    [recipe?.strYoutube]
  );

  const checkedCount = Object.values(checkedItems).filter(Boolean).length;

  const handleToggleFav = () => {
    if (!recipe) return;
    toggleFavoriteRecipe(recipe);
    setFav((prev) => !prev);
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return (
      <div className="flex h-[75vh] w-full items-center justify-center">
        <Loading />
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <p className="text-lg font-semibold text-[var(--fv-ink)]">{t.recipeNotFound}</p>
        <Link
          to="/"
          className="mt-4 inline-flex items-center gap-2 rounded-full bg-[var(--fv-accent)] px-5 py-2 text-sm font-bold text-black"
        >
          <FiArrowLeft /> {t.backHome}
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-8 md:px-10 lg:px-16">
      {/* Top Bar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/"
          className="fv-surface inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-[var(--fv-ink)] transition hover:border-[var(--fv-accent)]"
        >
          <FiArrowLeft /> {t.allRecipes}
        </Link>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleShare}
            className="fv-surface inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-[var(--fv-ink)] transition hover:border-[var(--fv-accent)]"
          >
            <FiShare2 />
            {copied ? t.linkCopied : t.share}
          </button>
          <button
            type="button"
            onClick={handleToggleFav}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition ${
              fav
                ? 'bg-rose-500 text-white'
                : 'fv-surface text-[var(--fv-ink)] hover:border-rose-500'
            }`}
          >
            {fav ? <AiFillHeart /> : <AiOutlineHeart />}
            {fav ? t.saved : t.saveRecipe}
          </button>
        </div>
      </div>

      {/* Hero Split */}
      <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
        <div className="fv-surface overflow-hidden rounded-3xl">
          <img
            src={recipe.strMealThumb}
            alt={recipe.strMeal}
            className="aspect-[4/3] w-full object-cover"
          />
        </div>

        <div className="flex flex-col gap-5">
          <div>
            <div className="flex flex-wrap gap-2 text-xs font-bold">
              {recipe.strCategory && (
                <span className="rounded-full bg-[var(--fv-accent)]/15 px-3 py-1 text-[var(--fv-accent)]">
                  {tCategory(recipe.strCategory)}
                </span>
              )}
              {recipe.strArea && (
                <span className="rounded-full bg-[var(--fv-accent-warm)]/15 px-3 py-1 text-[var(--fv-accent-warm)]">
                  {recipe.strArea} • {t.cuisineSuffix}
                </span>
              )}
            </div>
            <h1 className="mt-3 text-3xl font-extrabold leading-tight text-[var(--fv-ink)] sm:text-4xl">
              {recipe.strMeal}
            </h1>
          </div>

          {/* Interactive Cooking Timer */}
          <div className="fv-surface rounded-2xl p-4">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--fv-accent)]">
                <FiClock /> {t.cookingTimer}
              </span>
              <span
                className={`font-mono text-2xl font-extrabold ${
                  timerSec === 0 ? 'text-rose-500 animate-pulse' : 'text-[var(--fv-ink)]'
                }`}
              >
                {formatTimer(timerSec)}
              </span>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {[5, 10, 15, 30].map((min) => (
                  <button
                    key={min}
                    type="button"
                    onClick={() => {
                      setTimerRunning(false);
                      setTimerSec(min * 60);
                    }}
                    className="fv-surface-hi cursor-pointer rounded-full px-3 py-1 text-xs font-semibold text-[var(--fv-ink-dim)] hover:text-[var(--fv-ink)]"
                  >
                    {min}m
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setTimerRunning((v) => !v)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[var(--fv-accent)] px-4 py-1.5 text-xs font-bold text-black"
                >
                  {timerRunning ? <FiPause /> : <FiPlay />}
                  {timerRunning ? t.pause : t.start}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTimerRunning(false);
                    setTimerSec(600);
                  }}
                  aria-label="Reset timer"
                  className="fv-surface-hi flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[var(--fv-ink)]"
                >
                  <FiRotateCcw size={14} />
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Ingredients Checklist */}
          <div className="fv-surface rounded-2xl p-5">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-lg font-bold text-[var(--fv-ink)]">
                {t.ingredientsChecklist}
              </h2>
              <span className="text-xs font-semibold text-[var(--fv-accent)]">
                {checkedCount} / {ingredients.length} {t.ready}
              </span>
            </div>

            <ul className="grid gap-2 sm:grid-cols-2">
              {ingredients.map((item, idx) => {
                const isDone = Boolean(checkedItems[idx]);
                return (
                  <li key={`${item.name}-${idx}`}>
                    <button
                      type="button"
                      onClick={() =>
                        setCheckedItems((prev) => ({ ...prev, [idx]: !prev[idx] }))
                      }
                      className={`flex w-full cursor-pointer items-center gap-2.5 rounded-xl border px-3 py-2 text-left text-xs transition ${
                        isDone
                          ? 'border-[var(--fv-accent)]/40 bg-[var(--fv-accent)]/10 text-[var(--fv-ink-dim)] line-through'
                          : 'border-[var(--fv-border)] bg-[var(--fv-surface-hi)] text-[var(--fv-ink)] hover:border-[var(--fv-accent)]'
                      }`}
                    >
                      <span
                        className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                          isDone
                            ? 'border-[var(--fv-accent)] bg-[var(--fv-accent)] text-black'
                            : 'border-[var(--fv-ink-dim)]'
                        }`}
                      >
                        {isDone && <AiOutlineCheck size={11} />}
                      </span>
                      <span className="flex-1 font-medium">{item.name}</span>
                      {item.measure && (
                        <span className="shrink-0 text-[11px] text-[var(--fv-ink-dim)]">
                          {item.measure}
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>

      {/* Step-by-step Instructions + Video */}
      <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="fv-surface rounded-3xl p-6">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-xl font-bold text-[var(--fv-ink)]">
              {t.instructions}
            </h2>
            {translating && (
              <span className="text-xs font-semibold text-[var(--fv-accent)] animate-pulse">
                {lang === 'uz' ? 'Tarjima qilinmoqda...' : 'Перевод...'}
              </span>
            )}
          </div>
          <ol className="mt-5 space-y-4">
            {(translatedSteps.length ? translatedSteps : steps).map((step, idx) => (
              <li key={idx} className="flex gap-3.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--fv-accent)]/15 text-xs font-extrabold text-[var(--fv-accent)]">
                  {idx + 1}
                </span>
                <p className="text-sm leading-relaxed text-[var(--fv-ink-dim)]">
                  {step}
                </p>
              </li>
            ))}
          </ol>
        </div>

        {youtubeId && (
          <div className="fv-surface h-fit rounded-3xl p-6">
            <h2 className="mb-4 text-xl font-bold text-[var(--fv-ink)]">
              {t.videoTutorial}
            </h2>
            <div className="aspect-video w-full overflow-hidden rounded-2xl bg-black">
              <iframe
                src={`https://www.youtube.com/embed/${youtubeId}`}
                title={`${recipe.strMeal} video tutorial`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          </div>
        )}
      </div>

      {/* Smart Recommendations */}
      {recommendations.length > 0 && (
        <div className="mt-12">
          <h2 className="mb-5 text-2xl font-bold text-[var(--fv-ink)]">
            {t.moreDishes} ({tCategory(recipe.strCategory)})
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {recommendations.map((rec) => (
              <RecipeCard key={rec.idMeal} recipe={rec} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default RecipeDetail;

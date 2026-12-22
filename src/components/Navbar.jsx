import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Logo from '../images/logo.png';
import { HiMenuAlt3 } from 'react-icons/hi';
import { AiOutlineClose, AiFillHeart } from 'react-icons/ai';
import { FiSun, FiMoon, FiShuffle } from 'react-icons/fi';
import { getFavorites } from '../utils/favorites';
import { fetchRandomRecipe } from '../utils';
import { useLang } from '../utils/i18n';

const THEME_KEY = 'flavorverse:theme';
const LANGS = [
  { id: 'ru', label: 'RU' },
  { id: 'uz', label: 'UZ' },
  { id: 'en', label: 'EN' },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [favCount, setFavCount] = useState(0);
  const [theme, setTheme] = useState('dark');
  const [rolling, setRolling] = useState(false);
  const navigate = useNavigate();
  const { lang, setLang, t } = useLang();

  useEffect(() => {
    const syncFavs = () => setFavCount(getFavorites().length);
    syncFavs();
    window.addEventListener('flavorverse:favorites-updated', syncFavs);
    window.addEventListener('storage', syncFavs);
    return () => {
      window.removeEventListener('flavorverse:favorites-updated', syncFavs);
      window.removeEventListener('storage', syncFavs);
    };
  }, []);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(THEME_KEY) || 'dark';
      setTheme(saved);
      document.documentElement.setAttribute('data-theme', saved);
    } catch {
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
    try {
      window.localStorage.setItem(THEME_KEY, next);
    } catch {
      // Ignore
    }
  };

  const handleRandomRecipe = async () => {
    if (rolling) return;
    setRolling(true);
    try {
      const meal = await fetchRandomRecipe();
      if (meal?.idMeal) {
        setOpen(false);
        navigate(`/recipes/${meal.idMeal}`);
      }
    } catch {
      // Ignore
    } finally {
      setRolling(false);
    }
  };

  return (
    <header className="sticky top-0 z-30 w-full border-b border-[var(--fv-border)] bg-[var(--fv-bg)]/90 backdrop-blur-md">
      <nav className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-3 md:px-10 lg:px-16">
        <Link
          to="/"
          className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-[var(--fv-ink)]"
        >
          <img src={Logo} alt="FlavorVerse" className="h-9 w-9 rounded-lg object-contain" />
          <span>
            Flavor<span className="text-[var(--fv-accent)]">Verse</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-7 text-sm font-medium text-[var(--fv-ink-dim)] md:flex">
          <li>
            <Link to="/" className="transition hover:text-[var(--fv-ink)]">
              {t.home}
            </Link>
          </li>
          <li>
            <a href="/#recipes" className="transition hover:text-[var(--fv-ink)]">
              {t.explore}
            </a>
          </li>
          <li>
            <Link
              to="/favorites"
              className="inline-flex items-center gap-1.5 transition hover:text-[var(--fv-ink)]"
            >
              <AiFillHeart className="text-rose-500" />
              {t.favorites}
              {favCount > 0 && (
                <span className="rounded-full bg-[var(--fv-accent)] px-2 py-0.5 text-[11px] font-bold text-black">
                  {favCount}
                </span>
              )}
            </Link>
          </li>
        </ul>

        <div className="hidden items-center gap-2.5 md:flex">
          {/* Language switcher: RU / UZ / EN */}
          <div className="fv-surface flex items-center rounded-full p-0.5 text-[11px] font-bold">
            {LANGS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLang(item.id)}
                className={`cursor-pointer rounded-full px-2.5 py-1 transition ${
                  lang === item.id
                    ? 'bg-[var(--fv-accent)] text-black'
                    : 'text-[var(--fv-ink-dim)] hover:text-[var(--fv-ink)]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleRandomRecipe}
            disabled={rolling}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[var(--fv-accent)] px-4 py-2 text-xs font-bold text-black transition hover:brightness-110 disabled:opacity-60"
          >
            <FiShuffle className={rolling ? 'animate-spin' : ''} />
            {rolling ? t.picking : t.surpriseMe}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="fv-surface flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[var(--fv-ink)] transition hover:border-[var(--fv-accent)]"
          >
            {theme === 'dark' ? <FiSun size={16} /> : <FiMoon size={16} />}
          </button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="fv-surface flex h-9 w-9 items-center justify-center rounded-full text-[var(--fv-ink)]"
          >
            {theme === 'dark' ? <FiSun size={16} /> : <FiMoon size={16} />}
          </button>
          <button
            type="button"
            className="p-1.5 text-2xl text-[var(--fv-ink)]"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Menu"
          >
            {open ? <AiOutlineClose /> : <HiMenuAlt3 />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="flex flex-col gap-4 border-t border-[var(--fv-border)] bg-[var(--fv-surface)] px-6 py-5 text-sm font-medium text-[var(--fv-ink)] md:hidden">
          <div className="flex items-center gap-1.5">
            {LANGS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLang(item.id)}
                className={`rounded-full px-3 py-1 text-xs font-bold ${
                  lang === item.id
                    ? 'bg-[var(--fv-accent)] text-black'
                    : 'fv-surface-hi text-[var(--fv-ink-dim)]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <Link to="/" onClick={() => setOpen(false)}>
            {t.home}
          </Link>
          <a href="/#recipes" onClick={() => setOpen(false)}>
            {t.explore}
          </a>
          <Link to="/favorites" onClick={() => setOpen(false)} className="flex items-center gap-2">
            <AiFillHeart className="text-rose-500" />
            {t.favorites} ({favCount})
          </Link>
          <button
            type="button"
            onClick={handleRandomRecipe}
            className="inline-flex w-fit items-center gap-2 rounded-full bg-[var(--fv-accent)] px-4 py-2 text-xs font-bold text-black"
          >
            <FiShuffle />
            {t.surpriseMe}
          </button>
        </div>
      )}
    </header>
  );
};

export default Navbar;

import { Link } from 'react-router-dom';
import { useLang } from '../utils/i18n';

const Footer = () => {
  const { t } = useLang();
  return (
    <footer className="mt-16 border-t border-[var(--fv-border)] bg-[var(--fv-surface)] text-[var(--fv-ink-dim)]">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-4 px-4 py-8 text-xs md:flex-row md:px-10 lg:px-16">
        <p className="text-base font-bold text-[var(--fv-ink)]">
          Flavor<span className="text-[var(--fv-accent)]">Verse</span>
        </p>

        <div className="flex flex-wrap items-center gap-5 font-medium">
          <Link to="/" className="transition hover:text-[var(--fv-ink)]">
            {t.home}
          </Link>
          <a href="/#recipes" className="transition hover:text-[var(--fv-ink)]">
            {t.explore}
          </a>
          <Link to="/favorites" className="transition hover:text-[var(--fv-ink)]">
            {t.favorites}
          </Link>
        </div>

        <span>{t.poweredBy}</span>
      </div>
    </footer>
  );
};

export default Footer;

import React, { useMemo } from 'react';
import { Banner1, Banner2, Banner3, Banner4, Banner5 } from '../images';
import { useLang } from '../utils/i18n';

const images = [Banner1, Banner2, Banner3, Banner4, Banner5];

const Header = ({ title, image, type }) => {
  const { t } = useLang();
  const heroImage = useMemo(
    () => image ?? images[Math.floor(Math.random() * images.length)],
    [image]
  );

  return (
    <div className="relative h-[68vh] min-h-[420px] max-h-[680px] w-full overflow-hidden">
      <img
        src={heroImage}
        alt="Culinary hero"
        className="h-full w-full object-cover"
      />

      <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-t from-[var(--fv-bg)] via-black/55 to-black/35 px-4 text-center">
        <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400 backdrop-blur-sm">
          {t.heroBadge}
        </span>

        <h1 className="max-w-3xl text-4xl font-extrabold leading-tight text-white drop-shadow-lg sm:text-5xl md:text-6xl">
          {title || (
            <>
              {t.heroTitle1}
              <br /> {t.heroTitle2}
            </>
          )}
        </h1>

        {type && (
          <p className="mt-5 max-w-xl rounded-2xl border border-white/15 bg-black/55 px-6 py-3.5 text-sm text-stone-200 backdrop-blur-md sm:text-base">
            {t.heroDesc}
          </p>
        )}

        <a
          href="#recipes"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3 text-sm font-bold text-black shadow-lg shadow-emerald-950/40 transition hover:scale-105 hover:bg-emerald-400"
        >
          {t.startCooking}
        </a>
      </div>
    </div>
  );
};

export default Header;

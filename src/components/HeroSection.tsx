import { useState } from 'react';
import { ArrowDown, MapPin } from 'lucide-react';
import { DistrictReading, Language } from '../types/airQuality';
import { getAqiMeta, getCitySummary } from '../data/airQualityData';
import { getCopy } from '../i18n/translations';

interface HeroSectionProps {
  lang: Language;
  districts: DistrictReading[];
}

const HERO_IMAGE = '/src/assets/images/hero_mongolia_mountains_1797393426916.jpg';

export function HeroSection({ lang, districts }: HeroSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const t = getCopy(lang);
  const summary = getCitySummary(districts);
  const aqiMeta = getAqiMeta(summary.aqi);
  const cleanest = [...districts].sort((a, b) => a.aqi - b.aqi)[0];

  return (
    <section id="top" className="relative overflow-hidden bg-[#16331D]">
      {/* Background Mongolian Landscape + Contrast Scrim */}
      <div className="absolute inset-0">
        {!imgFailed ? (
          <img
            src={HERO_IMAGE}
            alt={
              lang === 'mn'
                ? 'Монголын ногоон уулс ба цэлмэг хөх тэнгэр'
                : 'Green Mongolian mountains under a clear blue sky'
            }
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover object-center"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#1B5E20] via-[#2E7D32] to-[#81C784]" />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0F2414]/88 via-[#15351C]/68 to-[#0F2414]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0F2414]/75 via-transparent to-transparent"
        />
      </div>

      {/* Main Content */}
      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 pt-16 pb-12 sm:pt-24 sm:pb-16 lg:pt-28 lg:pb-20">
        <div className="max-w-2xl">
          <p className="text-xs sm:text-sm font-medium tracking-wide text-[#E8F5E9]/90 mb-4">
            {t.hero.eyebrow}
          </p>
          <h1
            style={{ textWrap: 'balance' }}
            className="font-display text-white font-extrabold tracking-tight leading-[1.12] text-[clamp(2.25rem,4.5vw,3.75rem)] mb-5"
          >
            {t.hero.title}
          </h1>
          <p className="text-base sm:text-lg text-[#F5F9F5]/90 leading-relaxed max-w-xl mb-8">
            {t.hero.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-3.5">
            <a
              href="#air-quality"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#2E7D32] hover:bg-[#1B5E20] text-white text-sm font-semibold shadow-sm transition-colors whitespace-nowrap shrink-0"
            >
              <span>{t.hero.ctaPrimary}</span>
              <ArrowDown className="w-4 h-4" />
            </a>
            <a
              href="#map"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/92 hover:bg-white text-[#263238] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <MapPin className="w-4 h-4 text-[#2E7D32]" />
              <span>{t.hero.ctaSecondary}</span>
            </a>
          </div>
        </div>

        {/* Summary Glass Strip */}
        <div className="mt-12 sm:mt-16 eco-glass rounded-2xl border border-white/40 p-4 sm:p-5 shadow-lg">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 items-center">
            <div className="flex items-baseline justify-between sm:block">
              <div className="text-xs font-medium text-[#546E7A] mb-1">
                {t.hero.stripCityAvg}
              </div>
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono-tabular text-2xl sm:text-3xl font-semibold text-[#263238]">
                  {summary.aqi}
                </span>
                <span
                  className="text-xs font-semibold"
                  style={{ color: aqiMeta.color }}
                >
                  {lang === 'mn' ? aqiMeta.labelMn : aqiMeta.labelEn}
                </span>
              </div>
            </div>

            <div className="flex items-baseline justify-between sm:block sm:border-l sm:border-[#263238]/10 sm:pl-6">
              <div className="text-xs font-medium text-[#546E7A] mb-1">
                {t.hero.stripCleanest}
              </div>
              <div className="flex items-baseline gap-2.5">
                <span className="font-display text-lg font-bold text-[#2E7D32]">
                  {lang === 'mn' ? cleanest.nameMn : cleanest.nameEn}
                </span>
                <span className="font-mono-tabular text-xs font-medium text-[#546E7A]">
                  AQI {cleanest.aqi}
                </span>
              </div>
            </div>

            <div className="flex items-baseline justify-between sm:block sm:border-l sm:border-[#263238]/10 sm:pl-6">
              <div className="text-xs font-medium text-[#546E7A] mb-1">
                {t.hero.stripDistricts}
              </div>
              <div className="flex items-baseline gap-2 text-xs text-[#546E7A]">
                <span className="font-mono-tabular text-lg font-bold text-[#263238]">
                  {districts.length}
                </span>
                <span aria-hidden="true">·</span>
                <span>{t.hero.stripSampleTag}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

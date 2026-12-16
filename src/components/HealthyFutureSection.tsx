import { Language } from '../types/airQuality';
import { getCopy } from '../i18n/translations';

interface HealthyFutureSectionProps {
  lang: Language;
  onOpenAuth: () => void;
}

export function HealthyFutureSection({ lang, onOpenAuth }: HealthyFutureSectionProps) {
  const t = getCopy(lang);

  return (
    <section className="py-16 sm:py-20 bg-[#F5F9F5]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="rounded-3xl bg-gradient-to-br from-[#E8F5E9] via-white to-[#E3F2FD] border border-[#2E7D32]/15 p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h2
              style={{ textWrap: 'balance' }}
              className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#263238] mb-3"
            >
              {t.future.title}
            </h2>
            <p className="text-base sm:text-lg text-[#546E7A] leading-relaxed">
              {t.future.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <button
              type="button"
              onClick={onOpenAuth}
              className="px-6 py-3 rounded-xl bg-[#2E7D32] hover:bg-[#1B5E20] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.future.ctaAlerts}
            </button>
            <a
              href="#map"
              className="px-6 py-3 rounded-xl bg-white hover:bg-[#E8F5E9] text-[#263238] border border-[#263238]/12 text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              {t.future.ctaExplore}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

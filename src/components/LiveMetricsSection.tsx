import { DistrictReading, Language } from '../types/airQuality';
import { getAqiMeta, getCitySummary } from '../data/airQualityData';
import { getCopy } from '../i18n/translations';

interface LiveMetricsSectionProps {
  lang: Language;
  districts: DistrictReading[];
  selectedDistrictId: string;
  onSelectDistrict: (id: string) => void;
}

export function LiveMetricsSection({
  lang,
  districts,
  selectedDistrictId,
  onSelectDistrict,
}: LiveMetricsSectionProps) {
  const t = getCopy(lang);
  const selected =
    selectedDistrictId === 'all'
      ? null
      : districts.find((d) => d.id === selectedDistrictId) ?? null;

  const summary = getCitySummary(districts);
  const metrics = selected
    ? {
        aqi: selected.aqi,
        pm25: selected.pm25,
        pm10: selected.pm10,
        temperature: selected.temperature,
        humidity: selected.humidity,
        windKmh: selected.windKmh,
      }
    : {
        ...summary,
        windKmh: 7,
      };

  const aqiMeta = getAqiMeta(metrics.aqi);

  return (
    <section id="air-quality" className="py-16 sm:py-20 bg-[#F5F9F5]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Header & Transparent Sample Data Metadata */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <h2
              style={{ textWrap: 'balance' }}
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#263238] mb-2"
            >
              {t.live.sectionTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#546E7A] leading-relaxed">
              {t.live.sectionSubtitle}
            </p>
          </div>

          <div className="text-xs text-[#546E7A] flex flex-wrap items-center gap-2 shrink-0">
            <span>{t.live.updatedAt}</span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-[#2E7D32]">{t.live.sampleNotice}</span>
          </div>
        </div>

        {/* District Filter Tabs */}
        <div
          role="tablist"
          aria-label={lang === 'mn' ? 'Дүүрэг сонгох' : 'Filter by district'}
          className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#E8F5E9]/70 border border-[#2E7D32]/10 mb-8"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedDistrictId === 'all'}
            onClick={() => onSelectDistrict('all')}
            className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedDistrictId === 'all'
                ? 'bg-[#2E7D32] text-white shadow-xs'
                : 'text-[#263238]/80 hover:bg-white/70 hover:text-[#2E7D32]'
            }`}
          >
            {t.live.allDistricts}
          </button>
          {districts.map((d) => (
            <button
              key={d.id}
              type="button"
              role="tab"
              aria-selected={selectedDistrictId === d.id}
              onClick={() => onSelectDistrict(d.id)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedDistrictId === d.id
                  ? 'bg-[#2E7D32] text-white shadow-xs'
                  : 'text-[#263238]/80 hover:bg-white/70 hover:text-[#2E7D32]'
              }`}
            >
              {lang === 'mn' ? d.nameMn : d.nameEn}
            </button>
          ))}
        </div>

        {/* 5 Metrics Grid: Featured AQI + 4 Environmental Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Featured AQI Card */}
          <div className="lg:col-span-5 eco-card rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 text-xs text-[#546E7A] mb-4">
                <span className="font-medium">{t.live.aqiLabel}</span>
                <span>{selected ? (lang === 'mn' ? selected.nameMn : selected.nameEn) : t.live.allDistricts}</span>
              </div>

              <div className="flex items-baseline gap-4 mb-4">
                <span
                  className="font-mono-tabular text-5xl sm:text-6xl font-semibold tracking-tight"
                  style={{ color: aqiMeta.color }}
                >
                  {metrics.aqi}
                </span>
                <div>
                  <div
                    className="text-base font-bold"
                    style={{ color: aqiMeta.color }}
                  >
                    {lang === 'mn' ? aqiMeta.labelMn : aqiMeta.labelEn}
                  </div>
                  <div className="text-xs text-[#546E7A] mt-0.5">
                    {t.live.windLabel}:{' '}
                    <span className="font-mono-tabular font-medium text-[#263238]">
                      {metrics.windKmh} {t.map.windUnit}
                    </span>
                  </div>
                </div>
              </div>

              {/* Clean Visual AQI Scale Bar */}
              <div className="mt-2 mb-5">
                <div className="h-2 w-full rounded-full overflow-hidden grid grid-cols-5 gap-0.5 bg-[#E8F5E9]">
                  <div className="bg-[#2E7D32]" />
                  <div className="bg-[#C67F00]" />
                  <div className="bg-[#D85A00]" />
                  <div className="bg-[#C62828]" />
                  <div className="bg-[#6A1B9A]" />
                </div>
                <div className="flex justify-between text-[11px] font-mono-tabular text-[#546E7A] mt-1.5">
                  <span>0</span>
                  <span>50</span>
                  <span>100</span>
                  <span>150</span>
                  <span>200+</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#263238]/8">
              <div className="text-xs font-semibold text-[#263238] mb-1">
                {t.live.healthGuidance}
              </div>
              <p className="text-xs sm:text-sm text-[#546E7A] leading-relaxed">
                {lang === 'mn' ? aqiMeta.adviceMn : aqiMeta.adviceEn}
              </p>
            </div>
          </div>

          {/* 4 Metric Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            <article className="eco-card rounded-2xl p-6 flex flex-col justify-between">
              <div className="text-xs font-medium text-[#546E7A] mb-3">
                {t.live.pm25Label}
              </div>
              <div className="flex items-baseline gap-2">
                <span className="font-mono-tabular text-4xl font-semibold text-[#263238]">
                  {metrics.pm25}
                </span>
                <span className="text-sm font-medium text-[#546E7A]">µg/m³</span>
              </div>
              <div className="mt-4 pt-3 border-t border-[#263238]/8 text-xs text-[#546E7A]">
                {lang === 'mn'
                  ? 'ДЭМБ-ын 24 цагийн жишиг: 15 µg/m³'
                  : 'WHO 24h guideline: 15 µg/m³'}
              </div>
            </article>

            <article className="eco-card rounded-2xl p-6 flex flex-col justify-between">
              <div className="text-xs font-medium text-[#546E7A] mb-3">
                {t.live.pm10Label}
              </div>
              <div className="flex items-baseline gap-2">
                <span className="font-mono-tabular text-4xl font-semibold text-[#263238]">
                  {metrics.pm10}
                </span>
                <span className="text-sm font-medium text-[#546E7A]">µg/m³</span>
              </div>
              <div className="mt-4 pt-3 border-t border-[#263238]/8 text-xs text-[#546E7A]">
                {lang === 'mn'
                  ? 'ДЭМБ-ын 24 цагийн жишиг: 45 µg/m³'
                  : 'WHO 24h guideline: 45 µg/m³'}
              </div>
            </article>

            <article className="eco-card rounded-2xl p-6 flex flex-col justify-between bg-gradient-to-br from-white to-[#E3F2FD]/45">
              <div className="text-xs font-medium text-[#546E7A] mb-3">
                {t.live.tempLabel}
              </div>
              <div className="flex items-baseline gap-2">
                <span className="font-mono-tabular text-4xl font-semibold text-[#263238]">
                  {metrics.temperature}°C
                </span>
              </div>
              <div className="mt-4 pt-3 border-t border-[#263238]/8 text-xs text-[#546E7A]">
                {lang === 'mn'
                  ? 'Улаанбаатарын хөндийн уур амьсгал'
                  : 'Ulaanbaatar basin surface reading'}
              </div>
            </article>

            <article className="eco-card rounded-2xl p-6 flex flex-col justify-between bg-gradient-to-br from-white to-[#E8F5E9]/55">
              <div className="text-xs font-medium text-[#546E7A] mb-3">
                {t.live.humidityLabel}
              </div>
              <div className="flex items-baseline gap-2">
                <span className="font-mono-tabular text-4xl font-semibold text-[#263238]">
                  {metrics.humidity}%
                </span>
              </div>
              <div className="mt-4 pt-3 border-t border-[#263238]/8 text-xs text-[#546E7A]">
                {lang === 'mn'
                  ? 'Агаарын харьцангуй чийгшил'
                  : 'Ambient relative humidity'}
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

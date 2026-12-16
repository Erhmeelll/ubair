import { ExternalLink, HeartPulse, ShieldCheck, Wind, Home } from 'lucide-react';
import { DistrictReading, Language } from '../types/airQuality';
import { getAqiMeta, getCitySummary } from '../data/airQualityData';
import { getCopy } from '../i18n/translations';

interface HealthAndSourcesSectionProps {
  lang: Language;
  districts: DistrictReading[];
  selectedDistrictId: string;
}

const AQI_SCALE_ROWS = [
  {
    range: '0 – 50',
    color: '#2E7D32',
    labelMn: 'Сайн',
    labelEn: 'Good',
    adviceMn: 'Гадаа спорт, алхалт болон цонх нээж агаар сэлгэхэд бүрэн тохиромжтой.',
    adviceEn: 'Safe for all outdoor exercise and natural indoor ventilation.',
  },
  {
    range: '51 – 100',
    color: '#C67F00',
    labelMn: 'Дунд зэрэг',
    labelEn: 'Moderate',
    adviceMn: 'Хэт мэдрэг хүмүүс удаан хугацаагаар гадаа хүнд ачаалал авахаас зайлсхийнэ.',
    adviceEn: 'Unusually sensitive individuals should moderate prolonged outdoor exertion.',
  },
  {
    range: '101 – 150',
    color: '#D85A00',
    labelMn: 'Мэдрэмтгий бүлэгт сөрөг',
    labelEn: 'Sensitive Groups',
    adviceMn: 'Хүүхэд, ахмад настан, жирэмсэн эхчүүд гадаа гарахдаа амны хаалт зүүхийг зөвлөнө.',
    adviceEn: 'Children, older adults, and respiratory patients should wear protective masks outdoors.',
  },
  {
    range: '151 – 200',
    color: '#C62828',
    labelMn: 'Муу',
    labelEn: 'Unhealthy',
    adviceMn: 'Гадаа дасгал хөдөлгөөнийг хязгаарлаж, дотор агаар цэвэршүүлэгч ажиллуулна.',
    adviceEn: 'Limit outdoor physical activity and run indoor HEPA filtration.',
  },
  {
    range: '201+',
    color: '#6A1B9A',
    labelMn: 'Маш муу / Аюултай',
    labelEn: 'Hazardous',
    adviceMn: 'Зайлшгүй шаардлагагүй бол гадаа гарахгүй байх, N95/KN95 амны хаалт хэрэглэнэ.',
    adviceEn: 'Stay indoors as much as possible and wear a certified N95/KN95 mask outdoors.',
  },
];

export function HealthAndSourcesSection({
  lang,
  districts,
  selectedDistrictId,
}: HealthAndSourcesSectionProps) {
  const t = getCopy(lang);
  const selected =
    selectedDistrictId === 'all'
      ? null
      : districts.find((d) => d.id === selectedDistrictId) ?? null;

  const summary = getCitySummary(districts);
  const currentAqi = selected ? selected.aqi : summary.aqi;
  const currentPm25 = selected ? selected.pm25 : summary.pm25;
  const locationName = selected
    ? lang === 'mn'
      ? selected.nameMn
      : selected.nameEn
    : t.live.allDistricts;

  const meta = getAqiMeta(currentAqi);
  const isElevated = currentAqi > 100;

  const cards = [
    {
      icon: HeartPulse,
      title: t.health.cards.generalTitle,
      body: isElevated ? t.health.cards.generalElevated : t.health.cards.generalNormal,
    },
    {
      icon: ShieldCheck,
      title: t.health.cards.sensitiveTitle,
      body: isElevated ? t.health.cards.sensitiveElevated : t.health.cards.sensitiveNormal,
    },
    {
      icon: Home,
      title: t.health.cards.indoorTitle,
      body: isElevated ? t.health.cards.indoorElevated : t.health.cards.indoorNormal,
    },
    {
      icon: Wind,
      title: t.health.cards.timingTitle,
      body: t.health.cards.timingBody,
    },
  ];

  return (
    <section
      id="health-sources"
      className="py-16 sm:py-20 bg-[#F5F9F5] border-t border-[#263238]/8"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-14">
        {/* Part 1: Health Recommendations */}
        <div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
            <div className="max-w-2xl">
              <h2
                style={{ textWrap: 'balance' }}
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#263238] mb-2"
              >
                {t.health.sectionTitle}
              </h2>
              <p className="text-sm sm:text-base text-[#546E7A] leading-relaxed">
                {t.health.sectionSubtitle}
              </p>
            </div>

            <div className="text-xs text-[#546E7A] flex flex-wrap items-center gap-2 shrink-0">
              <span>{locationName}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular font-semibold" style={{ color: meta.color }}>
                AQI {currentAqi} ({lang === 'mn' ? meta.labelMn : meta.labelEn})
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular">PM2.5 {currentPm25} µg/m³</span>
            </div>
          </div>

          {/* 4 Actionable Guidance Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
            {cards.map((card) => {
              const Icon = card.icon;
              return (
                <article
                  key={card.title}
                  className="eco-card rounded-2xl p-5 flex flex-col justify-between bg-white"
                >
                  <div>
                    <div className="w-9 h-9 rounded-xl bg-[#E8F5E9] text-[#2E7D32] flex items-center justify-center mb-4">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="font-display text-base font-bold text-[#263238] mb-2">
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#546E7A] leading-relaxed">
                      {card.body}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          {/* AQI Health Scale Reference Table */}
          <div className="eco-card rounded-2xl p-6 bg-white">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <h3 className="font-display text-base font-bold text-[#263238]">
                {t.health.scaleTableTitle}
              </h3>
              <span className="text-xs text-[#546E7A]">{t.health.scaleTableNote}</span>
            </div>

            <div className="divide-y divide-[#263238]/8">
              {AQI_SCALE_ROWS.map((row) => (
                <div
                  key={row.range}
                  className="py-3 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-baseline"
                >
                  <div className="md:col-span-2 font-mono-tabular text-sm font-semibold text-[#263238]">
                    {row.range}
                  </div>
                  <div
                    className="md:col-span-3 text-sm font-bold"
                    style={{ color: row.color }}
                  >
                    {lang === 'mn' ? row.labelMn : row.labelEn}
                  </div>
                  <div className="md:col-span-7 text-xs sm:text-sm text-[#546E7A] leading-relaxed">
                    {lang === 'mn' ? row.adviceMn : row.adviceEn}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Part 2: Data Sources & Standards */}
        <div id="sources">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
            <div className="max-w-2xl">
              <h2
                style={{ textWrap: 'balance' }}
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#263238] mb-2"
              >
                {t.sources.sectionTitle}
              </h2>
              <p className="text-sm sm:text-base text-[#546E7A] leading-relaxed">
                {t.sources.sectionSubtitle}
              </p>
            </div>
            <div className="text-xs text-[#2E7D32] font-semibold shrink-0">
              {t.sources.transparencyNote}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {t.sources.items.map((item) => (
              <a
                key={item.url}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="eco-card rounded-2xl p-5 bg-white hover:border-[#2E7D32]/35 transition-colors flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <span className="text-xs font-semibold text-[#2E7D32]">
                      {item.category}
                    </span>
                    <ExternalLink className="w-4 h-4 text-[#546E7A] group-hover:text-[#2E7D32] transition-colors shrink-0" />
                  </div>
                  <h3 className="font-display text-base font-bold text-[#263238] mb-1.5 group-hover:text-[#2E7D32] transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#546E7A] leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#263238]/8 text-xs font-mono-tabular text-[#546E7A] truncate">
                  {item.url}
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

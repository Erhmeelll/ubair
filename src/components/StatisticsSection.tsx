import { useState } from 'react';
import {
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Filler,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
} from 'chart.js';
import { Bar, Line } from 'react-chartjs-2';
import { DistrictReading, Language } from '../types/airQuality';
import { getAqiMeta, TREND_24H, TREND_7D } from '../data/airQualityData';
import { getCopy } from '../i18n/translations';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Filler,
  Tooltip,
  Legend
);

interface StatisticsSectionProps {
  lang: Language;
  districts: DistrictReading[];
}

export function StatisticsSection({ lang, districts }: StatisticsSectionProps) {
  const [range, setRange] = useState<'24h' | '7d'>('24h');
  const t = getCopy(lang);
  const series = range === '24h' ? TREND_24H : TREND_7D;

  const trendData = {
    labels: series.map((pt) => (lang === 'mn' ? pt.labelMn : pt.labelEn)),
    datasets: [
      {
        label: 'PM2.5 (µg/m³)',
        data: series.map((pt) => pt.pm25),
        borderColor: '#2E7D32',
        backgroundColor: 'rgba(46, 125, 50, 0.14)',
        borderWidth: 2.5,
        pointRadius: 3.5,
        pointHoverRadius: 5,
        fill: true,
        tension: 0.35,
      },
      {
        label: 'PM10 (µg/m³)',
        data: series.map((pt) => pt.pm10),
        borderColor: '#0284C7',
        backgroundColor: 'rgba(2, 132, 199, 0.08)',
        borderWidth: 2,
        pointRadius: 3,
        pointHoverRadius: 5,
        fill: false,
        tension: 0.35,
      },
    ],
  };

  const sortedDistricts = [...districts].sort((a, b) => a.aqi - b.aqi);

  const districtBarData = {
    labels: sortedDistricts.map((d) => (lang === 'mn' ? d.nameMn : d.nameEn)),
    datasets: [
      {
        label: 'AQI',
        data: sortedDistricts.map((d) => d.aqi),
        backgroundColor: sortedDistricts.map((d) => getAqiMeta(d.aqi).color),
        borderRadius: 8,
        barThickness: 22,
      },
    ],
  };

  return (
    <section id="statistics" className="py-16 sm:py-20 bg-[#F5F9F5]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <h2
              style={{ textWrap: 'balance' }}
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#263238] mb-2"
            >
              {t.stats.sectionTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#546E7A] leading-relaxed">
              {t.stats.sectionSubtitle}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="text-xs text-[#546E7A] hidden md:inline">
              {t.stats.sampleDatasetNote}
            </span>
            <div
              role="group"
              aria-label={lang === 'mn' ? 'Хугацааны муж' : 'Time range'}
              className="inline-flex items-center p-1 rounded-xl bg-[#E8F5E9] border border-[#2E7D32]/15"
            >
              <button
                type="button"
                onClick={() => setRange('24h')}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  range === '24h'
                    ? 'bg-[#2E7D32] text-white shadow-xs'
                    : 'text-[#263238]/80 hover:text-[#2E7D32]'
                }`}
              >
                {t.stats.range24h}
              </button>
              <button
                type="button"
                onClick={() => setRange('7d')}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  range === '7d'
                    ? 'bg-[#2E7D32] text-white shadow-xs'
                    : 'text-[#263238]/80 hover:text-[#2E7D32]'
                }`}
              >
                {t.stats.range7d}
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Trend Line Chart */}
          <div className="lg:col-span-7 eco-card rounded-2xl p-6">
            <h3 className="font-display text-base font-bold text-[#263238] mb-4">
              {t.stats.trendChartTitle}
            </h3>
            <div className="h-[290px]">
              <Line
                data={trendData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  interaction: { mode: 'index', intersect: false },
                  plugins: {
                    legend: {
                      position: 'top',
                      align: 'end',
                      labels: {
                        boxWidth: 12,
                        usePointStyle: true,
                        color: '#263238',
                        font: { family: 'Noto Sans, sans-serif', size: 12 },
                      },
                    },
                  },
                  scales: {
                    x: {
                      grid: { display: false },
                      ticks: { color: '#546E7A', font: { size: 11 } },
                    },
                    y: {
                      beginAtZero: true,
                      grid: { color: 'rgba(38, 50, 56, 0.06)' },
                      ticks: { color: '#546E7A', font: { size: 11 } },
                    },
                  },
                }}
              />
            </div>
          </div>

          {/* District AQI Comparison Bar Chart */}
          <div className="lg:col-span-5 eco-card rounded-2xl p-6">
            <h3 className="font-display text-base font-bold text-[#263238] mb-4">
              {t.stats.districtChartTitle}
            </h3>
            <div className="h-[290px]">
              <Bar
                data={districtBarData}
                options={{
                  indexAxis: 'y',
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: {
                    legend: { display: false },
                  },
                  scales: {
                    x: {
                      beginAtZero: true,
                      suggestedMax: 160,
                      grid: { color: 'rgba(38, 50, 56, 0.06)' },
                      ticks: { color: '#546E7A', font: { size: 11 } },
                    },
                    y: {
                      grid: { display: false },
                      ticks: {
                        color: '#263238',
                        font: { family: 'Noto Sans, sans-serif', size: 12, weight: 600 },
                      },
                    },
                  },
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

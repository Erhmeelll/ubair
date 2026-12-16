import { Language } from '../types/airQuality';
import { getCopy } from '../i18n/translations';

interface FooterProps {
  lang: Language;
}

export function Footer({ lang }: FooterProps) {
  const t = getCopy(lang);

  return (
    <footer className="bg-white border-t border-[#263238]/10 py-12">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[#263238]/8">
          <div className="md:col-span-5">
            <div className="font-display text-lg font-extrabold text-[#2E7D32] mb-2">
              {t.brand}
            </div>
            <p className="text-sm text-[#546E7A] leading-relaxed max-w-sm">
              {t.footer.tagline}
            </p>
          </div>

          <div className="md:col-span-3">
            <div className="text-xs font-semibold text-[#263238] mb-3">
              {t.footer.platformTitle}
            </div>
            <ul className="space-y-2 text-sm text-[#546E7A]">
              <li>
                <a href="#air-quality" className="hover:text-[#2E7D32] transition-colors">
                  {t.nav.airQuality}
                </a>
              </li>
              <li>
                <a href="#map" className="hover:text-[#2E7D32] transition-colors">
                  {t.nav.map}
                </a>
              </li>
              <li>
                <a href="#statistics" className="hover:text-[#2E7D32] transition-colors">
                  {t.nav.statistics}
                </a>
              </li>
              <li>
                <a href="#health-sources" className="hover:text-[#2E7D32] transition-colors">
                  {t.nav.health}
                </a>
              </li>
              <li>
                <a href="#eco-mongolia" className="hover:text-[#2E7D32] transition-colors">
                  {t.nav.eco}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <div className="text-xs font-semibold text-[#263238] mb-3">
              {t.footer.resourcesTitle}
            </div>
            <p className="text-xs text-[#546E7A] leading-relaxed mb-2">
              {t.footer.aqiInfo}
            </p>
            <p className="text-xs text-[#546E7A] mb-2">{t.footer.mapsAttribution}</p>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#2E7D32] font-medium">
              <a
                href="https://agaar.mn"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                Agaar.mn
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="https://www.who.int/publications/i/item/9789240034228"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                WHO AQG
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="https://www.airnow.gov/aqi/aqi-basics/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                US EPA AirNow
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#546E7A]">
          <span>
            © {new Date().getFullYear()} {t.footer.rights}
          </span>
          <span>{t.live.sampleNotice}</span>
        </div>
      </div>
    </footer>
  );
}

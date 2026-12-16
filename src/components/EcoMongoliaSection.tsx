import { useState } from 'react';
import { Leaf } from 'lucide-react';
import { Language } from '../types/airQuality';
import { getCopy } from '../i18n/translations';

interface EcoMongoliaSectionProps {
  lang: Language;
}

const ECO_IMAGES = [
  '/src/assets/images/eco_clean_valley_1797393428710.jpg',
  '/src/assets/images/eco_green_city_1797393428283.jpg',
  '/src/assets/images/eco_pine_forest_1797393427643.jpg',
];

export function EcoMongoliaSection({ lang }: EcoMongoliaSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});
  const t = getCopy(lang);

  return (
    <section id="eco-mongolia" className="py-16 sm:py-20 bg-white border-t border-[#263238]/8">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-10">
          <h2
            style={{ textWrap: 'balance' }}
            className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#263238] mb-2"
          >
            {t.eco.sectionTitle}
          </h2>
          <p className="text-sm sm:text-base text-[#546E7A] leading-relaxed">
            {t.eco.sectionSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {t.eco.cards.map((card, idx) => (
            <article
              key={card.title}
              className="eco-card rounded-2xl overflow-hidden flex flex-col bg-white"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-[#E8F5E9] to-[#E3F2FD]">
                {!failedImages[idx] ? (
                  <img
                    src={ECO_IMAGES[idx]}
                    alt={card.alt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [idx]: true }))
                    }
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-[#2E7D32]">
                    <Leaf className="w-8 h-8 mb-2 opacity-75" />
                    <span className="text-xs font-medium">{card.title}</span>
                  </div>
                )}
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <div className="text-xs font-semibold text-[#2E7D32] mb-2">
                  {card.kicker}
                </div>
                <h3 className="font-display text-lg font-bold text-[#263238] mb-2.5 leading-snug">
                  {card.title}
                </h3>
                <p className="text-sm text-[#546E7A] leading-relaxed">
                  {card.body}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

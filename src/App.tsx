import { useEffect, useState } from 'react';
import { DISTRICT_READINGS } from './data/airQualityData';
import { getCopy } from './i18n/translations';
import { DemoUser, Language } from './types/airQuality';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { LiveMetricsSection } from './components/LiveMetricsSection';
import { UlaanbaatarMapSection } from './components/UlaanbaatarMapSection';
import { StatisticsSection } from './components/StatisticsSection';
import { HealthAndSourcesSection } from './components/HealthAndSourcesSection';
import { EcoMongoliaSection } from './components/EcoMongoliaSection';
import { HealthyFutureSection } from './components/HealthyFutureSection';
import { AuthModal } from './components/AuthModal';
import { Footer } from './components/Footer';

const STORAGE_LANG_KEY = 'ubair_lang';
const STORAGE_USER_KEY = 'ubair_demo_user';

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem(STORAGE_LANG_KEY);
    return saved === 'en' ? 'en' : 'mn';
  });

  const [selectedDistrictId, setSelectedDistrictId] = useState<string>('all');
  const [authOpen, setAuthOpen] = useState(false);
  const [user, setUser] = useState<DemoUser | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_USER_KEY);
      return raw ? (JSON.parse(raw) as DemoUser) : null;
    } catch {
      return null;
    }
  });
  const [quotaBanner, setQuotaBanner] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_LANG_KEY, lang);
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const onQuotaExceeded = () => setQuotaBanner(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  const handleAuthSuccess = (nextUser: DemoUser) => {
    setUser(nextUser);
    localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(nextUser));
    setSelectedDistrictId(nextUser.districtId);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem(STORAGE_USER_KEY);
  };

  const t = getCopy(lang);

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F9F5] text-[#263238]">
      {quotaBanner && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar
        lang={lang}
        onChangeLang={setLang}
        user={user}
        onOpenAuth={() => setAuthOpen(true)}
        onLogout={handleLogout}
      />

      {user && (
        <div className="bg-[#E8F5E9] border-b border-[#2E7D32]/15 px-4 py-2 text-xs text-[#1B5E20] text-center">
          <span>
            {t.auth.welcomePrefix} <strong>{user.name}</strong> · {t.auth.savedNotice}
          </span>
        </div>
      )}

      <main className="flex-1">
        <HeroSection lang={lang} districts={DISTRICT_READINGS} />

        <LiveMetricsSection
          lang={lang}
          districts={DISTRICT_READINGS}
          selectedDistrictId={selectedDistrictId}
          onSelectDistrict={setSelectedDistrictId}
        />

        <UlaanbaatarMapSection
          lang={lang}
          districts={DISTRICT_READINGS}
          activeDistrictId={selectedDistrictId}
          onSelectDistrict={setSelectedDistrictId}
        />

        <StatisticsSection lang={lang} districts={DISTRICT_READINGS} />

        <HealthAndSourcesSection
          lang={lang}
          districts={DISTRICT_READINGS}
          selectedDistrictId={selectedDistrictId}
        />

        <EcoMongoliaSection lang={lang} />

        <HealthyFutureSection
          lang={lang}
          onOpenAuth={() => setAuthOpen(true)}
        />
      </main>

      <Footer lang={lang} />

      <AuthModal
        open={authOpen}
        lang={lang}
        districts={DISTRICT_READINGS}
        onClose={() => setAuthOpen(false)}
        onSuccess={handleAuthSuccess}
      />
    </div>
  );
}

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { DemoUser, Language } from '../types/airQuality';
import { getCopy } from '../i18n/translations';

interface NavbarProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  user: DemoUser | null;
  onOpenAuth: () => void;
  onLogout: () => void;
}

export function Navbar({ lang, onChangeLang, user, onOpenAuth, onLogout }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = getCopy(lang);

  const navItems = [
    { href: '#air-quality', label: t.nav.airQuality },
    { href: '#map', label: t.nav.map },
    { href: '#statistics', label: t.nav.statistics },
    { href: '#health-sources', label: t.nav.health },
    { href: '#eco-mongolia', label: t.nav.eco },
  ];

  return (
    <header className="sticky top-0 z-40 eco-glass border-b border-[#263238]/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#top"
          className="font-display text-lg font-extrabold tracking-tight text-[#2E7D32] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2E7D32]"
        >
          {t.brand}
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label={lang === 'mn' ? 'Үндсэн цэс' : 'Primary Navigation'}
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#263238]/80"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-[#2E7D32] hover:underline underline-offset-8 decoration-2 decoration-[#81C784] transition-colors whitespace-nowrap shrink-0 py-1"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switcher + Primary Account Action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div
            role="group"
            aria-label={lang === 'mn' ? 'Хэл сонгох' : 'Select language'}
            className="inline-flex items-center p-0.5 rounded-lg bg-[#E8F5E9] border border-[#2E7D32]/15"
          >
            <button
              type="button"
              onClick={() => onChangeLang('mn')}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'mn'
                  ? 'bg-[#2E7D32] text-white shadow-xs'
                  : 'text-[#263238]/75 hover:text-[#2E7D32]'
              }`}
            >
              MN
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#2E7D32] text-white shadow-xs'
                  : 'text-[#263238]/75 hover:text-[#2E7D32]'
              }`}
            >
              EN
            </button>
          </div>

          {user ? (
            <div className="hidden sm:flex items-center gap-2">
              <span className="text-xs font-medium text-[#263238] max-w-[110px] truncate">
                {user.name}
              </span>
              <button
                type="button"
                onClick={onLogout}
                className="px-3.5 py-2 text-xs font-semibold rounded-lg border border-[#263238]/15 text-[#263238] hover:bg-[#E8F5E9] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.nav.logout}
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              className="hidden sm:inline-flex items-center px-4 py-2 text-xs font-semibold rounded-lg bg-[#2E7D32] text-white hover:bg-[#1B5E20] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.nav.login}
            </button>
          )}

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={lang === 'mn' ? 'Цэс нээх' : 'Toggle menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#263238] hover:bg-[#E8F5E9] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#263238]/10 bg-white px-4 py-4 space-y-2">
          <nav className="flex flex-col space-y-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 text-sm font-medium text-[#263238] rounded-lg hover:bg-[#E8F5E9] hover:text-[#2E7D32] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="pt-2 border-t border-[#263238]/10">
            {user ? (
              <div className="flex items-center justify-between px-3 py-2">
                <span className="text-sm font-medium text-[#263238]">{user.name}</span>
                <button
                  type="button"
                  onClick={() => {
                    onLogout();
                    setMobileOpen(false);
                  }}
                  className="px-4 py-2 text-xs font-semibold rounded-lg border border-[#263238]/15 text-[#263238] hover:bg-[#E8F5E9]"
                >
                  {t.nav.logout}
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  onOpenAuth();
                  setMobileOpen(false);
                }}
                className="w-full py-2.5 text-sm font-semibold rounded-lg bg-[#2E7D32] text-white hover:bg-[#1B5E20] transition-colors"
              >
                {t.nav.login}
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

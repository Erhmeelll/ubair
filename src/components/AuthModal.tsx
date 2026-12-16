import { FormEvent, useState } from 'react';
import { X } from 'lucide-react';
import { DemoUser, DistrictReading, Language } from '../types/airQuality';
import { getCopy } from '../i18n/translations';

interface AuthModalProps {
  open: boolean;
  lang: Language;
  districts: DistrictReading[];
  onClose: () => void;
  onSuccess: (user: DemoUser) => void;
}

export function AuthModal({
  open,
  lang,
  districts,
  onClose,
  onSuccess,
}: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'register'>('register');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [districtId, setDistrictId] = useState(districts[0]?.id ?? 'sukhbaatar');
  const t = getCopy(lang);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const displayName =
      name.trim() || email.split('@')[0] || (lang === 'mn' ? 'Хэрэглэгч' : 'Member');

    onSuccess({
      name: displayName,
      email: email.trim() || 'user@ubair.mn',
      districtId,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#263238]/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div className="w-full max-w-md rounded-2xl bg-white border border-[#263238]/10 shadow-xl p-6 sm:p-7">
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <h2
              id="auth-modal-title"
              className="font-display text-xl font-bold text-[#263238]"
            >
              {mode === 'login' ? t.auth.titleLogin : t.auth.titleRegister}
            </h2>
            <p className="text-xs text-[#546E7A] mt-1">{t.auth.demoHint}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.auth.close}
            className="w-9 h-9 rounded-lg inline-flex items-center justify-center text-[#546E7A] hover:bg-[#F5F9F5] hover:text-[#263238] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#E8F5E9] mb-5">
          <button
            type="button"
            onClick={() => setMode('login')}
            className={`py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              mode === 'login'
                ? 'bg-[#2E7D32] text-white shadow-xs'
                : 'text-[#263238]/80 hover:text-[#2E7D32]'
            }`}
          >
            {t.auth.loginTab}
          </button>
          <button
            type="button"
            onClick={() => setMode('register')}
            className={`py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              mode === 'register'
                ? 'bg-[#2E7D32] text-white shadow-xs'
                : 'text-[#263238]/80 hover:text-[#2E7D32]'
            }`}
          >
            {t.auth.registerTab}
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <div>
              <label className="block text-xs font-semibold text-[#263238] mb-1.5">
                {t.auth.nameLabel}
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={lang === 'mn' ? 'Б. Болд' : 'Bold B.'}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-[#263238]/15 bg-[#F5F9F5]/60 focus:outline-none focus:border-[#2E7D32] focus:bg-white"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-[#263238] mb-1.5">
              {t.auth.emailLabel}
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.mn"
              className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-[#263238]/15 bg-[#F5F9F5]/60 focus:outline-none focus:border-[#2E7D32] focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#263238] mb-1.5">
              {t.auth.passwordLabel}
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-[#263238]/15 bg-[#F5F9F5]/60 focus:outline-none focus:border-[#2E7D32] focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#263238] mb-1.5">
              {t.auth.districtLabel}
            </label>
            <select
              value={districtId}
              onChange={(e) => setDistrictId(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-[#263238]/15 bg-[#F5F9F5]/60 focus:outline-none focus:border-[#2E7D32] focus:bg-white"
            >
              {districts.map((d) => (
                <option key={d.id} value={d.id}>
                  {lang === 'mn' ? d.nameMn : d.nameEn}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-[#2E7D32] hover:bg-[#1B5E20] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            {mode === 'login' ? t.auth.submitLogin : t.auth.submitRegister}
          </button>
        </form>
      </div>
    </div>
  );
}

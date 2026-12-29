import { useState } from 'react';
import {
  Clock,
  FileText,
  FlaskConical,
  Lock,
  Menu,
  Phone,
  ShieldCheck,
  UserCog,
  X,
} from 'lucide-react';
import type { AppRoute } from '../types/diagnostics';
import { BrandLogo } from './BrandLogo';
import { LanguageSwitcher, useLanguage } from '../i18n/LanguageContext';

interface HeaderProps {
  route: AppRoute;
  selectedCount: number;
  onNavigate: (route: AppRoute) => void;
}

const NAV_ITEMS: { id: AppRoute; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'tests', label: 'Tests & Packages' },
  { id: 'rates', label: 'Rate List' },
  { id: 'book', label: 'Book a Test' },
  { id: 'reports', label: 'Reports' },
  { id: 'about', label: 'About Us' },
  { id: 'contact', label: 'Contact' },
];

export function Header({ route, selectedCount, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { t } = useLanguage();

  const navItems: { id: AppRoute; label: string }[] = [
    { id: 'home', label: t.nav.home },
    { id: 'tests', label: t.nav.tests },
    { id: 'rates', label: t.nav.rates },
    { id: 'book', label: t.nav.book },
    { id: 'reports', label: t.nav.reports },
    { id: 'about', label: t.nav.about },
    { id: 'contact', label: t.nav.contact },
  ];

  const showUtilityBar = route === 'home' || route === 'tests' || route === 'rates';

  const handleNav = (next: AppRoute) => {
    setMobileOpen(false);
    onNavigate(next);
  };

  return (
    <>
      {showUtilityBar && (
        <div className="bg-light-surface-container-low border-b border-light-outline-variant no-print">
          <div className="max-w-7xl mx-auto px-4 md:px-8 py-2 flex flex-wrap items-center justify-between gap-2 text-[13px]">
            <div className="flex items-center gap-4 text-light-on-surface-variant">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />
                <span>{t.utilityAccreditation}</span>
              </span>
              <span className="hidden md:inline-flex items-center gap-1.5 tabular-nums">
                <Clock className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
                <span>{t.utilityHours}</span>
              </span>
            </div>
            <div className="flex items-center gap-4">
              <a
                href="tel:+9118001028490"
                className="inline-flex items-center gap-1 text-light-primary font-label font-semibold text-[12px] hover:underline tabular-nums whitespace-nowrap shrink-0"
              >
                <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>1800-102-8490</span>
              </a>
              <button
                type="button"
                onClick={() => handleNav('reports')}
                className="hidden sm:inline-flex items-center gap-1 text-light-on-surface-variant hover:text-light-primary font-label font-semibold text-[12px] whitespace-nowrap shrink-0 transition-colors"
              >
                <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{t.downloadReport}</span>
              </button>
              <button
                type="button"
                onClick={() => handleNav('admin')}
                className="hidden sm:inline-flex items-center gap-1 text-light-on-surface-variant hover:text-light-primary font-label font-semibold text-[12px] border-l border-light-outline-variant pl-3 whitespace-nowrap shrink-0 transition-colors"
              >
                <UserCog className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{t.adminPortal}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <header className="sticky top-0 z-40 bg-light-background border-b border-light-outline-variant no-print">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary shrink-0"
          >
            <BrandLogo />
          </button>

          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-4 xl:gap-6">
            {navItems.map((item) => {
              const active = route === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`font-label text-[13px] xl:text-[14px] font-semibold py-5 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
                    active
                      ? 'text-light-primary border-light-primary'
                      : 'text-light-on-surface-variant border-transparent hover:text-light-primary'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden md:flex">
              <LanguageSwitcher size="sm" />
            </div>
            {route === 'book' ? (
              <span className="hidden sm:inline-flex items-center gap-1.5 font-label text-[12px] font-semibold text-light-secondary whitespace-nowrap shrink-0">
                <Lock className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>DPDP Act Compliant</span>
              </span>
            ) : (
              <>
                {(route === 'home' || route === 'tests' || route === 'rates') && (
                  <button
                    type="button"
                    onClick={() => handleNav('book')}
                    className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-light-surface-container-low border border-light-outline-variant hover:border-light-primary transition-colors whitespace-nowrap shrink-0"
                    aria-label={`${selectedCount} diagnostic tests selected. Go to booking.`}
                  >
                    <FlaskConical className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
                    <span className="font-label text-[12px] font-semibold text-light-on-surface tabular-nums">
                      {selectedCount} {t.selected}
                    </span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => handleNav('book')}
                  className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-light-primary text-light-on-primary font-label text-[14px] font-semibold hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors whitespace-nowrap shrink-0"
                >
                  {t.bookATest}
                </button>
              </>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              aria-label="Toggle navigation menu"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav
            id="mobile-nav"
            aria-label="Mobile Navigation"
            className="lg:hidden border-t border-light-outline-variant bg-light-background px-4 py-4 flex flex-col gap-1.5"
          >
            {NAV_ITEMS.map((item) => {
              const active = route === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`text-left px-3 py-2.5 rounded-lg font-label text-[14px] font-semibold transition-colors ${
                    active
                      ? 'bg-light-surface-container-low text-light-primary'
                      : 'text-light-on-surface-variant hover:bg-light-surface-container-low'
                  }`}
                >
                  {navItems.find((n) => n.id === item.id)?.label ?? item.label}
                </button>
              );
            })}
            <div className="pt-2 mt-2 border-t border-light-outline-variant flex flex-col gap-2">
              <div className="flex items-center justify-between px-1 py-1">
                <span className="text-[12px] font-label font-semibold text-light-on-surface-variant">{t.langLabel}</span>
                <LanguageSwitcher size="sm" />
              </div>
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => handleNav('admin')}
                  className="px-3 py-2 rounded-lg text-[13px] font-label font-semibold text-light-on-surface-variant hover:bg-light-surface-container-low"
                >
                  {t.adminPortal}
                </button>
                <button
                  type="button"
                  onClick={() => handleNav('book')}
                  className="px-4 py-2 rounded-lg bg-light-primary text-light-on-primary text-[13px] font-label font-semibold"
                >
                  {t.bookATest} ({selectedCount})
                </button>
              </div>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}

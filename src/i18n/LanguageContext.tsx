import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import i18n, { LOCALE_MAP, type SupportedLang } from './index';

export type Lang = SupportedLang;

const OPTIONS: { id: Lang; label: string; native: string }[] = [
  { id: 'en', label: 'English', native: 'English' },
  { id: 'hi', label: 'Hindi', native: 'हिंदी' },
  { id: 'mr', label: 'Marathi', native: 'मराठी' },
];

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

export function useLanguage() {
  const { t, i18n: inst } = useTranslation();
  const lang: Lang = inst.language === 'hi' || inst.language === 'mr' ? inst.language : 'en';

  const setLang = (next: Lang) => {
    void i18n.changeLanguage(next);
  };

  const formatNumber = (n: number) =>
    new Intl.NumberFormat(LOCALE_MAP[lang]).format(n);

  const mapped = {
    utilityAccreditation: t('utility.accreditation'),
    utilityHours: t('utility.hours'),
    downloadReport: t('common.downloadReport'),
    adminPortal: t('common.adminPortal'),
    bookATest: t('common.bookATest'),
    selected: t('common.selected'),
    nav: {
      home: t('navigation.home'),
      tests: t('navigation.tests'),
      rates: t('navigation.rates'),
      book: t('navigation.book'),
      reports: t('navigation.reports'),
      about: t('navigation.about'),
      contact: t('navigation.contact'),
    },
    hero: {
      kicker: t('hero.kicker'),
      title: t('hero.title'),
      subtitle: t('hero.subtitle'),
      searchPlaceholder: t('hero.searchPlaceholder'),
      findTest: t('hero.findTest'),
      bookBtn: t('common.bookATest'),
      homeCollectionBtn: t('common.homeCollection'),
      commonSearches: t('hero.commonSearches'),
      qcLabel: t('hero.qcLabel'),
      turnaroundLabel: t('hero.turnaroundLabel'),
      assaysLabel: t('hero.assaysLabel'),
    },
    tabs: {
      all: t('tabs.all'),
      hematology: t('tabs.hematology'),
      diabetes: t('tabs.diabetes'),
      thyroid: t('tabs.thyroid'),
      cardiac: t('tabs.cardiac'),
    },
    sections: {
      popularTitle: t('sections.popularTitle'),
      popularSub: t('sections.popularSub'),
      viewFullRates: t('sections.viewFullRates'),
      previewLoading: t('sections.previewLoading'),
      showLoaded: t('sections.showLoaded'),
      homePickupEligible: t('sections.homePickupEligible'),
      labVisitOnly: t('sections.labVisitOnly'),
      addToBooking: t('sections.addToBooking'),
      added: t('sections.added'),
      noMatchesTitle: t('sections.noMatchesTitle'),
      noMatchesSub: t('sections.noMatchesSub'),
      resetFilters: t('sections.resetFilters'),
      packagesTitle: t('sections.packagesTitle'),
      packagesSub: t('sections.packagesSub'),
      biomarkers: t('sections.biomarkers'),
      recommended: t('sections.recommended'),
      includesFreeHome: t('sections.includesFreeHome'),
      bookPackage: t('sections.bookPackage'),
      whyTitle: t('sections.whyTitle'),
      whySub: t('sections.whySub'),
      statReports: t('sections.statReports'),
      statBarcode: t('sections.statBarcode'),
      feat1Title: t('sections.feat1Title'),
      feat1Desc: t('sections.feat1Desc'),
      feat2Title: t('sections.feat2Title'),
      feat2Desc: t('sections.feat2Desc'),
      feat3Title: t('sections.feat3Title'),
      feat3Desc: t('sections.feat3Desc'),
      feat4Title: t('sections.feat4Title'),
      feat4Desc: t('sections.feat4Desc'),
      homeBannerKicker: t('sections.homeBannerKicker'),
      homeBannerTitle: t('sections.homeBannerTitle'),
      homeBannerSub: t('sections.homeBannerSub'),
      scheduleHome: t('sections.scheduleHome'),
      freePickupNote: t('sections.freePickupNote'),
      accreditationTitle: t('sections.accreditationTitle'),
      testimonialsTitle: t('sections.testimonialsTitle'),
      testimonialsSub: t('sections.testimonialsSub'),
    },
    footer: {
      desc: t('footer.desc'),
      servicesTitle: t('footer.servicesTitle'),
      centreTitle: t('footer.centreTitle'),
      supportTitle: t('footer.supportTitle'),
      bloodTests: t('footer.bloodTests'),
      rateList: t('footer.rateList'),
      swasthya: t('footer.swasthya'),
      freeHome: t('footer.freeHome'),
      onlineReports: t('footer.onlineReports'),
      openConsole: t('footer.openConsole'),
      copyright: t('footer.copyright'),
    },
    langLabel: t('common.selectLanguage'),
  };

  return { lang, setLang, t: mapped, formatNumber };
}

export function LanguageSwitcher({ size = 'sm' }: { size?: 'sm' | 'md' }) {
  const { lang, setLang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const current = OPTIONS.find((o) => o.id === lang) || OPTIONS[0];

  return (
    <div ref={ref} className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t.langLabel}
        className={`inline-flex items-center gap-1.5 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary transition-colors cursor-pointer whitespace-nowrap ${
          size === 'md' ? 'px-3.5 py-2 text-[13px] font-semibold' : 'px-2.5 py-1.5 text-[12px] font-semibold'
        }`}
      >
        <Globe className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
        <span>{current.native}</span>
        <ChevronDown className={`w-3.5 h-3.5 text-light-on-surface-variant transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={t.langLabel}
          className="absolute right-0 mt-1.5 w-40 rounded-xl border border-light-outline-variant bg-light-surface-container-lowest shadow-lg py-1 z-50"
        >
          {OPTIONS.map((opt) => {
            const active = opt.id === lang;
            return (
              <li key={opt.id} role="option" aria-selected={active}>
                <button
                  type="button"
                  onClick={() => {
                    setLang(opt.id);
                    setOpen(false);
                  }}
                  className={`w-full px-3 py-2 text-left text-[13px] flex items-center justify-between transition-colors cursor-pointer ${
                    active
                      ? 'bg-light-surface-container-low text-light-primary font-semibold'
                      : 'text-light-on-surface hover:bg-light-surface-container-low'
                  }`}
                >
                  <span>{opt.native}</span>
                  {active && <Check className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

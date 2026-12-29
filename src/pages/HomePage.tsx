import { useMemo, useRef, useState } from 'react';
import {
  Activity,
  ArrowRight,
  Award,
  BadgeCheck,
  Calendar,
  CheckCircle2,
  ClipboardList,
  FlaskConical,
  Home,
  Hourglass,
  Lock,
  Search,
  SearchX,
  ShieldCheck,
  Star,
  Thermometer,
} from 'lucide-react';
import type { AppRoute, DiagnosticTest, TestCategory } from '../types/diagnostics';
import { CLINICAL_IMAGES, TESTIMONIALS, formatINR } from '../data/seedData';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { LanguageSwitcher, useLanguage } from '../i18n/LanguageContext';

interface HomePageProps {
  tests: DiagnosticTest[];
  packages: DiagnosticTest[];
  selectedItemIds: string[];
  onToggleSelect: (id: string) => void;
  onNavigate: (route: AppRoute) => void;
}

const FILTER_TABS: { id: 'all' | TestCategory; label: string }[] = [
  { id: 'all', label: 'All Tests' },
  { id: 'hematology', label: 'Hematology' },
  { id: 'diabetes', label: 'Diabetes & Metabolic' },
  { id: 'thyroid', label: 'Thyroid & Vitamins' },
  { id: 'cardiac', label: 'Cardiac & Organ' },
];

export function HomePage({
  tests,
  packages,
  selectedItemIds,
  onToggleSelect,
  onNavigate,
}: HomePageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | TestCategory>('all');
  const [showSkeleton, setShowSkeleton] = useState(false);
  const popularSectionRef = useRef<HTMLElement>(null);
  const { t } = useLanguage();

  const filteredTests = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const matches = tests.filter((test) => {
      const matchesCat = activeCategory === 'all' || test.category === activeCategory;
      const haystack = `${test.name} ${test.code} ${test.description} ${test.searchTerms}`.toLowerCase();
      const matchesQuery = !q || haystack.includes(q);
      return matchesCat && matchesQuery;
    });
    return activeCategory === 'all' && !q ? matches.slice(0, 6) : matches;
  }, [tests, activeCategory, searchQuery]);

  const scrollToTests = () => {
    popularSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    scrollToTests();
  };

  const handleQuickSearch = (term: string) => {
    setSearchQuery(term);
    setActiveCategory('all');
    scrollToTests();
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setActiveCategory('all');
  };

  return (
    <main className="flex-1">
      {/* 1. Hero Section */}
      <section className="bg-light-background border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-label text-[12px] font-semibold text-light-secondary tracking-wide">
                {t.hero.kicker}
              </p>
              <LanguageSwitcher size="md" />
            </div>

            <h1 className="font-headline text-[32px] leading-[40px] md:text-[48px] md:leading-[56px] tracking-[-0.75px] font-semibold text-light-on-surface text-balance">
              {t.hero.title}
            </h1>

            <p className="font-body text-[17px] leading-[26px] text-light-on-surface-variant max-w-prose">
              {t.hero.subtitle}
            </p>

            <form
              onSubmit={handleHeroSearch}
              className="flex flex-col sm:flex-row gap-2.5 bg-light-surface p-2 rounded-xl border border-light-outline-variant"
              role="search"
            >
              <label htmlFor="hero-test-search" className="sr-only">
                Search diagnostic tests or health packages
              </label>
              <div className="relative flex-1 flex items-center">
                <Search
                  className="w-5 h-5 absolute left-3 text-light-on-surface-variant pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="hero-test-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.hero.searchPlaceholder}
                  className="w-full pl-10 pr-3 py-2.5 rounded-lg border border-transparent bg-light-surface-container-lowest text-light-on-surface font-body text-[15px] placeholder:text-light-outline focus:outline-none focus:ring-2 focus:ring-light-primary"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-light-primary text-light-on-primary font-label text-[14px] font-semibold hover:bg-light-primary-container transition-colors shrink-0 whitespace-nowrap"
              >
                {t.hero.findTest}
              </button>
            </form>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={scrollToTests}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-light-primary text-light-on-primary font-label text-[14px] font-semibold hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors whitespace-nowrap"
              >
                <FlaskConical className="w-4 h-4" aria-hidden="true" />
                <span>{t.hero.bookBtn}</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('book')}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-light-surface-container-lowest text-light-primary border border-light-outline-variant font-label text-[14px] font-semibold hover:bg-light-surface-container-low hover:border-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors whitespace-nowrap"
              >
                <Home className="w-4 h-4 text-light-secondary" aria-hidden="true" />
                <span>{t.hero.homeCollectionBtn}</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-[13px] text-light-on-surface-variant">
              <span>{t.hero.commonSearches}</span>
              {['CBC', 'HbA1c', 'Thyroid', 'Vitamin D'].map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => handleQuickSearch(term)}
                  className="px-2.5 py-1 rounded-full bg-light-surface-container-low hover:bg-light-surface-container text-light-on-surface font-label text-[12px] font-semibold transition-colors whitespace-nowrap"
                >
                  {term === 'Thyroid' ? 'Thyroid Panel' : term}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-light-outline-variant bg-light-surface-container-low">
              <ImageWithFallback
                src={CLINICAL_IMAGES.heroLab}
                alt="Clinical laboratory scientist inspecting automated blood analyzer samples in a bright modern pathology laboratory"
                className="w-full h-72 md:h-96 lg:h-[420px] object-cover"
                fallbackLabel="Aurelia Reference Laboratory"
              />
              <div className="bg-light-surface-container-lowest border-t border-light-outline-variant p-4 grid grid-cols-3 gap-4">
                <div className="flex flex-col">
                  <span className="font-headline text-[22px] font-semibold text-light-primary tabular-nums">
                    99.8%
                  </span>
                  <span className="text-[13px] text-light-on-surface-variant">{t.hero.qcLabel}</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-headline text-[22px] font-semibold text-light-primary tabular-nums">
                    12–24 hrs
                  </span>
                  <span className="text-[13px] text-light-on-surface-variant">
                    {t.hero.turnaroundLabel}
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="font-headline text-[22px] font-semibold text-light-secondary tabular-nums">
                    450+
                  </span>
                  <span className="text-[13px] text-light-on-surface-variant">
                    {t.hero.assaysLabel}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Popular Diagnostic Tests */}
      <section
        id="popular-tests"
        ref={popularSectionRef}
        className="bg-light-surface py-12 lg:py-16 border-b border-light-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <h2 className="font-headline text-[28px] leading-[36px] md:text-[36px] md:leading-[44px] tracking-[-0.5px] font-semibold text-light-on-surface">
                {t.sections.popularTitle}
              </h2>
              <p className="text-[15px] leading-[23px] text-light-on-surface-variant max-w-prose">
                {t.sections.popularSub}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('rates')}
              className="inline-flex items-center gap-1.5 font-label text-[14px] font-semibold text-light-primary hover:underline shrink-0 self-start md:self-auto whitespace-nowrap"
            >
              <span>{t.sections.viewFullRates}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Diagnostic test categories"
            >
              {FILTER_TABS.map((tab) => {
                const active = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(tab.id)}
                    className={`px-4 py-2 rounded-full font-label text-[12px] font-semibold whitespace-nowrap transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                      active
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:border-light-primary'
                    }`}
                  >
                    {t.tabs[tab.id]}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => setShowSkeleton((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest font-label text-[12px] font-semibold text-light-on-surface-variant hover:border-light-primary hover:text-light-primary transition-colors whitespace-nowrap"
            >
              <Hourglass className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{showSkeleton ? t.sections.showLoaded : t.sections.previewLoading}</span>
            </button>
          </div>

          {showSkeleton ? (
            <div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              aria-busy="true"
              aria-label="Loading diagnostic tests"
            >
              {[1, 2, 3].map((idx) => (
                <div
                  key={idx}
                  className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 flex flex-col gap-4 animate-pulse"
                >
                  <div className="flex justify-between items-start gap-4">
                    <div className="flex flex-col gap-2 flex-1">
                      <div className="h-5 w-3/4 rounded bg-light-surface-container-high" />
                      <div className="h-4 w-1/2 rounded bg-light-surface-container" />
                    </div>
                    <div className="h-6 w-14 rounded-full bg-light-surface-container" />
                  </div>
                  <div className="h-4 w-full rounded bg-light-surface-container" />
                  <div className="h-4 w-5/6 rounded bg-light-surface-container" />
                  <div className="pt-4 border-t border-light-outline-variant flex justify-between items-center">
                    <div className="h-7 w-16 rounded bg-light-surface-container-high" />
                    <div className="h-9 w-32 rounded bg-light-surface-container-high" />
                  </div>
                </div>
              ))}
            </div>
          ) : filteredTests.length === 0 ? (
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-10 text-center flex flex-col items-center gap-3">
              <SearchX className="w-9 h-9 text-light-outline" aria-hidden="true" />
              <h3 className="font-headline text-[18px] font-semibold text-light-on-surface">
                No matching diagnostic tests
              </h3>
              <p className="text-[15px] text-light-on-surface-variant max-w-md">
                Try searching by biomarker name (such as HbA1c, TSH, or CBC) or clear your active
                filter.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="px-4 py-2 rounded-lg border border-light-outline-variant font-label text-[14px] font-semibold text-light-primary hover:bg-light-surface-container-low transition-colors"
              >
                Reset Search &amp; Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {filteredTests.map((test) => {
                const isAdded = selectedItemIds.includes(test.id);
                return (
                  <article
                    key={test.id}
                    className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 flex flex-col justify-between gap-5"
                  >
                    <div className="flex flex-col gap-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex flex-col gap-1">
                          <h3 className="font-headline text-[18px] leading-[26px] font-semibold text-light-on-surface">
                            {test.name}
                          </h3>
                          <p className="text-[13px] text-light-on-surface-variant">
                            {test.sampleType.split('(')[0].trim()} · {test.fastingLabel}
                          </p>
                        </div>
                        <span className="font-mono text-[12px] font-medium text-light-secondary shrink-0 tabular-nums whitespace-nowrap">
                          {test.turnaround}
                        </span>
                      </div>
                      <p className="text-[15px] leading-[23px] text-light-on-surface-variant">
                        {test.description}
                      </p>
                    </div>
                    <div className="pt-4 border-t border-light-outline-variant flex items-center justify-between gap-4">
                      <div className="flex flex-col">
                        <span className="font-headline text-[22px] font-semibold text-light-primary tabular-nums">
                          {formatINR(test.price)}
                        </span>
                        <span className="text-[12px] text-light-on-surface-variant">
                          {test.homePickupEligible ? t.sections.homePickupEligible : t.sections.labVisitOnly}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onToggleSelect(test.id)}
                        className={`shrink-0 inline-flex items-center justify-center px-4 py-2 rounded-lg font-label text-[14px] font-semibold transition-colors whitespace-nowrap ${
                          isAdded
                            ? 'bg-success-container text-on-success-container hover:opacity-90'
                            : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
                        }`}
                      >
                        {isAdded ? t.sections.added : t.sections.addToBooking}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 3. Preventive Health Checkup Packages */}
      <section id="packages" className="bg-light-background py-12 lg:py-16 border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <h2 className="font-headline text-[28px] leading-[36px] md:text-[36px] md:leading-[44px] tracking-[-0.5px] font-semibold text-light-on-surface">
              {t.sections.packagesTitle}
            </h2>
            <p className="text-[15px] leading-[23px] text-light-on-surface-variant max-w-prose">
              {t.sections.packagesSub}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {packages.map((pkg) => {
              const isAdded = selectedItemIds.includes(pkg.id);
              const featured = Boolean(pkg.featured);
              return (
                <article
                  key={pkg.id}
                  className={`h-full bg-light-surface-container-lowest rounded-xl p-6 flex flex-col justify-between gap-6 ${
                    featured
                      ? 'border-2 border-light-primary'
                      : 'border border-light-outline-variant'
                  }`}
                >
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between gap-2 text-[12px]">
                      <span
                        className={`font-label font-semibold tabular-nums ${
                          featured ? 'text-light-primary' : 'text-light-secondary'
                        }`}
                      >
                        {pkg.biomarkerCount} {t.sections.biomarkers}
                        {featured ? ` · ${t.sections.recommended}` : ''}
                      </span>
                      <span className="font-mono text-light-on-surface-variant tabular-nums">
                        {pkg.turnaround}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-headline text-[22px] leading-[30px] font-semibold text-light-on-surface">
                        {pkg.name}
                      </h3>
                      <p className="text-[15px] text-light-on-surface-variant mt-1">
                        {pkg.description}
                      </p>
                    </div>
                    <ul className="flex flex-col gap-2.5 pt-3 border-t border-light-outline-variant text-[13px] text-light-on-surface">
                      {(pkg.highlights || []).map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <CheckCircle2
                            className={`w-4 h-4 shrink-0 ${
                              featured ? 'text-light-primary' : 'text-light-secondary'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-4 border-t border-light-outline-variant flex items-center justify-between gap-4">
                    <div>
                      <span className="font-headline text-[28px] font-semibold text-light-primary tabular-nums">
                        {formatINR(pkg.price)}
                      </span>
                      <span className="block text-[12px] text-light-on-surface-variant">
                        {pkg.price >= 999 ? t.sections.includesFreeHome : pkg.fastingLabel}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleSelect(pkg.id)}
                      className={`px-4 py-2.5 rounded-lg font-label text-[14px] font-semibold transition-colors whitespace-nowrap ${
                        isAdded
                          ? 'bg-success-container text-on-success-container'
                          : featured
                          ? 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
                          : 'border border-light-primary text-light-primary hover:bg-light-surface-container-low'
                      }`}
                    >
                      {isAdded ? t.sections.added : t.sections.bookPackage}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Why Choose Our Laboratory */}
      <section className="bg-light-surface py-12 lg:py-16 border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="rounded-2xl overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest">
              <ImageWithFallback
                src={CLINICAL_IMAGES.qualityMicroscope}
                alt="Precision clinical microscope and labeled pathology glass slides on a sterile white laboratory bench"
                className="w-full h-72 object-cover"
                fallbackLabel="Clinical Microscopy & Pathology"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4">
                <span className="font-headline text-[28px] font-semibold text-light-primary tabular-nums">
                  180,000+
                </span>
                <p className="text-[13px] text-light-on-surface-variant mt-1">
                  {t.sections.statReports}
                </p>
              </div>
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4">
                <span className="font-headline text-[28px] font-semibold text-light-secondary tabular-nums">
                  100%
                </span>
                <p className="text-[13px] text-light-on-surface-variant mt-1">
                  {t.sections.statBarcode}
                </p>
              </div>
            </div>
          </div>

            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <h2 className="font-headline text-[28px] leading-[36px] md:text-[36px] md:leading-[44px] tracking-[-0.5px] font-semibold text-light-on-surface">
                  {t.sections.whyTitle}
                </h2>
                <p className="text-[15px] leading-[23px] text-light-on-surface-variant max-w-prose">
                  {t.sections.whySub}
                </p>
              </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-5 flex flex-col gap-2">
                <FlaskConical className="w-5 h-5 text-light-primary" aria-hidden="true" />
                <h3 className="font-headline text-[18px] font-semibold text-light-on-surface">
                  {t.sections.feat1Title}
                </h3>
                <p className="text-[13px] leading-5 text-light-on-surface-variant">
                  {t.sections.feat1Desc}
                </p>
              </div>
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-5 flex flex-col gap-2">
                <ClipboardList className="w-5 h-5 text-light-primary" aria-hidden="true" />
                <h3 className="font-headline text-[18px] font-semibold text-light-on-surface">
                  {t.sections.feat2Title}
                </h3>
                <p className="text-[13px] leading-5 text-light-on-surface-variant">
                  {t.sections.feat2Desc}
                </p>
              </div>
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-5 flex flex-col gap-2">
                <Thermometer className="w-5 h-5 text-light-secondary" aria-hidden="true" />
                <h3 className="font-headline text-[18px] font-semibold text-light-on-surface">
                  {t.sections.feat3Title}
                </h3>
                <p className="text-[13px] leading-5 text-light-on-surface-variant">
                  {t.sections.feat3Desc}
                </p>
              </div>
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-5 flex flex-col gap-2">
                <Lock className="w-5 h-5 text-light-secondary" aria-hidden="true" />
                <h3 className="font-headline text-[18px] font-semibold text-light-on-surface">
                  {t.sections.feat4Title}
                </h3>
                <p className="text-[13px] leading-5 text-light-on-surface-variant">
                  {t.sections.feat4Desc}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Home Sample Collection Banner */}
      <section className="bg-light-background py-12 lg:py-16 border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="bg-light-primary text-light-on-primary rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 p-8 lg:p-12 flex flex-col justify-center gap-5">
              <p className="font-label text-[12px] font-semibold text-light-on-primary-container">
                {t.sections.homeBannerKicker}
              </p>
              <h2 className="font-headline text-[28px] leading-[36px] md:text-[36px] md:leading-[44px] tracking-[-0.5px] font-semibold text-light-on-primary text-balance">
                {t.sections.homeBannerTitle}
              </h2>
              <p className="text-[17px] leading-[26px] text-light-on-primary-container max-w-prose">
                {t.sections.homeBannerSub}
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('book')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-light-surface-container-lowest text-light-primary font-label text-[14px] font-semibold hover:bg-light-surface-container-low transition-colors whitespace-nowrap"
                >
                  <Calendar className="w-4 h-4" aria-hidden="true" />
                  <span>{t.sections.scheduleHome}</span>
                </button>
                <span className="text-[13px] text-light-on-primary-container">
                  {t.sections.freePickupNote}
                </span>
              </div>
            </div>
            <div className="lg:col-span-5 h-64 lg:h-auto min-h-[280px]">
              <ImageWithFallback
                src={CLINICAL_IMAGES.homeCollection}
                alt="Certified phlebotomist in medical scrubs holding a sterile sample collection kit at a modern home"
                className="w-full h-full object-cover"
                fallbackLabel="Home Sample Collection"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. Laboratory Certifications & Quality Indicators */}
      <section className="bg-light-surface py-10 border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-6">
          <h2 className="font-headline text-[22px] font-semibold text-light-on-surface text-center">
            {t.sections.accreditationTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { title: 'NABL Accredited', meta: 'ISO 15189 · MC-5482', Icon: BadgeCheck, teal: false },
              { title: 'ICMR Approved', meta: 'REG #KA-0942', Icon: Award, teal: true },
              { title: 'CAP Accredited', meta: 'Global QC Benchmark', Icon: ShieldCheck, teal: false },
              { title: 'EQAS Daily QC', meta: '3-Level Controls', Icon: Activity, teal: true },
            ].map(({ title, meta, Icon, teal }) => (
              <div
                key={title}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4 flex items-center gap-3.5"
              >
                <Icon
                  className={`w-7 h-7 shrink-0 ${
                    teal ? 'text-light-secondary' : 'text-light-primary'
                  }`}
                  aria-hidden="true"
                />
                <div className="flex flex-col">
                  <span className="font-headline text-[16px] font-semibold text-light-on-surface">
                    {title}
                  </span>
                  <span className="font-mono text-[12px] text-light-on-surface-variant">{meta}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Patient Testimonials */}
      <section className="bg-light-background py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <h2 className="font-headline text-[28px] leading-[36px] md:text-[36px] md:leading-[44px] tracking-[-0.5px] font-semibold text-light-on-surface">
              {t.sections.testimonialsTitle}
            </h2>
            <p className="text-[15px] leading-[23px] text-light-on-surface-variant max-w-prose">
              {t.sections.testimonialsSub}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {TESTIMONIALS.map((item) => (
              <article
                key={item.author}
                className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 flex flex-col justify-between gap-4"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-0.5 text-light-primary" aria-label="5 out of 5 stars">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="w-4 h-4 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <p className="text-[15px] leading-[23px] text-light-on-surface">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
                <div className="pt-3 border-t border-light-outline-variant flex items-center justify-between gap-2">
                  <div>
                    <span className="block font-label text-[14px] font-semibold text-light-on-surface">
                      {item.author}
                    </span>
                    <span className="text-[13px] text-light-on-surface-variant">{item.panel}</span>
                  </div>
                  <span className="text-[13px] text-light-on-surface-variant tabular-nums">
                    {item.date}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

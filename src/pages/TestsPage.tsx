import { useMemo, useState } from 'react';
import { ChevronRight, Hourglass, Info, Search } from 'lucide-react';
import type { AppRoute, DiagnosticTest, TestCategory } from '../types/diagnostics';
import { PACKAGE_COMPARISON_ROWS, formatINR } from '../data/seedData';

interface TestsPageProps {
  tests: DiagnosticTest[];
  selectedItemIds: string[];
  onToggleSelect: (id: string) => void;
  onNavigate: (route: AppRoute) => void;
}

const SPECIALTY_OPTIONS: { value: 'all' | TestCategory; label: string }[] = [
  { value: 'all', label: 'All Specialties' },
  { value: 'hematology', label: 'Hematology' },
  { value: 'diabetes', label: 'Diabetes & Metabolic' },
  { value: 'thyroid', label: 'Endocrinology & Vitamins' },
  { value: 'cardiac', label: 'Cardiac & Organ Panels' },
];

export function TestsPage({
  tests,
  selectedItemIds,
  onToggleSelect,
  onNavigate,
}: TestsPageProps) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'all' | TestCategory>('all');
  const [noFastingOnly, setNoFastingOnly] = useState(false);
  const [homePickupOnly, setHomePickupOnly] = useState(true);
  const [showSkeleton, setShowSkeleton] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return tests.filter((t) => {
      const matchesCat = category === 'all' || t.category === category;
      const matchesFasting = !noFastingOnly || !t.fastingRequired;
      const matchesHome = !homePickupOnly || t.homePickupEligible;
      const hay = `${t.code} ${t.name} ${t.shortName} ${t.directoryDescription} ${t.searchTerms}`.toLowerCase();
      const matchesSearch = !q || hay.includes(q);
      return matchesCat && matchesFasting && matchesHome && matchesSearch;
    });
  }, [tests, category, noFastingOnly, homePickupOnly, search]);

  const handleReset = () => {
    setSearch('');
    setCategory('all');
    setNoFastingOnly(false);
    setHomePickupOnly(true);
  };

  return (
    <div className="flex-1 bg-light-surface flex flex-col">
      {/* Compact Directory Header Bar */}
      <section className="bg-light-background border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex flex-col gap-1.5">
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[13px] text-light-on-surface-variant">
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="hover:text-light-primary transition-colors"
              >
                Home
              </button>
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="text-light-primary font-label font-semibold">Diagnostic Directory</span>
            </nav>
            <h1 className="font-headline text-[28px] leading-[36px] md:text-[36px] md:leading-[44px] tracking-[-0.5px] font-semibold text-light-on-surface">
              Tests &amp; Health Packages
            </h1>
            <p className="text-[15px] text-light-on-surface-variant max-w-prose">
              Browse validated clinical assays by specialty, fasting requirement, and turnaround
              time, or compare preventive checkup panels.
            </p>
          </div>
          <div className="w-full lg:w-96">
            <label htmlFor="directory-search" className="sr-only">
              Search diagnostic tests
            </label>
            <div className="relative flex items-center">
              <Search
                className="w-5 h-5 absolute left-3.5 text-light-on-surface-variant pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="directory-search"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search test name, code, or biomarker..."
                className="w-full pl-11 pr-4 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface text-[15px] placeholder:text-light-outline focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Two-Column Directory */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-8 py-10 flex flex-col gap-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Filter Sidebar */}
          <aside className="lg:col-span-3 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-5 flex flex-col gap-6 lg:sticky lg:top-24">
            <div className="flex items-center justify-between border-b border-light-outline-variant pb-3">
              <h2 className="font-headline text-[18px] font-semibold text-light-on-surface">
                Filter Directory
              </h2>
              <button
                type="button"
                onClick={handleReset}
                className="font-label text-[12px] font-semibold text-light-primary hover:underline"
              >
                Reset
              </button>
            </div>

            <fieldset className="flex flex-col gap-2.5">
              <legend className="font-label text-[12px] font-semibold text-light-on-surface mb-1">
                Specialty Category
              </legend>
              {SPECIALTY_OPTIONS.map((opt) => (
                <label
                  key={opt.value}
                  className="flex items-center gap-2.5 text-[13px] text-light-on-surface cursor-pointer"
                >
                  <input
                    type="radio"
                    name="cat"
                    value={opt.value}
                    checked={category === opt.value}
                    onChange={() => setCategory(opt.value)}
                    className="accent-light-primary"
                  />
                  <span>
                    {opt.label}
                    {opt.value === 'all' ? ` (${tests.length})` : ''}
                  </span>
                </label>
              ))}
            </fieldset>

            <fieldset className="flex flex-col gap-2.5 pt-4 border-t border-light-outline-variant">
              <legend className="font-label text-[12px] font-semibold text-light-on-surface mb-1">
                Preparation
              </legend>
              <label className="flex items-center gap-2.5 text-[13px] text-light-on-surface cursor-pointer">
                <input
                  type="checkbox"
                  checked={noFastingOnly}
                  onChange={(e) => setNoFastingOnly(e.target.checked)}
                  className="rounded accent-light-primary"
                />
                <span>No Fasting Required</span>
              </label>
              <label className="flex items-center gap-2.5 text-[13px] text-light-on-surface cursor-pointer">
                <input
                  type="checkbox"
                  checked={homePickupOnly}
                  onChange={(e) => setHomePickupOnly(e.target.checked)}
                  className="rounded accent-light-primary"
                />
                <span>Home Collection Eligible</span>
              </label>
            </fieldset>

            <div className="pt-4 border-t border-light-outline-variant">
              <button
                type="button"
                onClick={() => setShowSkeleton((prev) => !prev)}
                className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface text-light-on-surface-variant font-label text-[12px] font-semibold hover:border-light-primary hover:text-light-primary transition-colors"
              >
                <Hourglass className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{showSkeleton ? 'Show Loaded Tests' : 'Preview Loading State'}</span>
              </button>
            </div>
          </aside>

          {/* Right Test Listing Column */}
          <div className="lg:col-span-9 flex flex-col gap-4">
            <div className="flex items-center justify-between gap-4">
              <p className="text-[13px] text-light-on-surface-variant tabular-nums">
                Showing {filtered.length} validated diagnostic assay{filtered.length === 1 ? '' : 's'}
              </p>
              {selectedItemIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => onNavigate('book')}
                  className="font-label text-[13px] font-semibold text-light-primary hover:underline"
                >
                  Proceed to Booking ({selectedItemIds.length}) →
                </button>
              )}
            </div>

            {showSkeleton ? (
              <div className="flex flex-col gap-4" aria-busy="true">
                {[1, 2, 3].map((idx) => (
                  <div
                    key={idx}
                    className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 animate-pulse flex flex-col gap-3"
                  >
                    <div className="h-5 w-1/2 rounded bg-light-surface-container-high" />
                    <div className="h-4 w-3/4 rounded bg-light-surface-container" />
                    <div className="h-4 w-1/3 rounded bg-light-surface-container" />
                  </div>
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-10 text-center flex flex-col items-center gap-3">
                <h3 className="font-headline text-[18px] font-semibold text-light-on-surface">
                  No assays match your active filters
                </h3>
                <p className="text-[14px] text-light-on-surface-variant">
                  Clear your search query or adjust the fasting and specialty filters.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-4 py-2 rounded-lg border border-light-outline-variant font-label text-[14px] font-semibold text-light-primary hover:bg-light-surface-container-low"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {filtered.map((test) => {
                  const isAdded = selectedItemIds.includes(test.id);
                  return (
                    <article
                      key={test.id}
                      className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 flex flex-col gap-4"
                    >
                      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                        <div className="flex flex-col gap-1.5">
                          <div className="flex flex-wrap items-center gap-2 text-[12px]">
                            <span className="font-mono font-medium text-light-primary">
                              {test.code}
                            </span>
                            <span aria-hidden="true" className="text-light-outline">
                              ·
                            </span>
                            <span className="font-label font-semibold text-light-secondary">
                              Report in {test.turnaround}
                            </span>
                            <span aria-hidden="true" className="text-light-outline">
                              ·
                            </span>
                            <span
                              className={`font-label font-semibold ${
                                test.fastingRequired
                                  ? 'text-on-warning-container'
                                  : 'text-light-on-surface-variant'
                              }`}
                            >
                              {test.fastingRequired ? test.fastingLabel : 'No Fasting'}
                            </span>
                          </div>
                          <h3 className="font-headline text-[22px] leading-[30px] font-semibold text-light-on-surface">
                            {test.shortName}
                          </h3>
                          <p className="text-[15px] leading-[23px] text-light-on-surface-variant">
                            {test.directoryDescription}
                          </p>
                        </div>
                        <div className="flex md:flex-col items-center md:items-end justify-between gap-3 shrink-0">
                          <span className="font-headline text-[28px] font-semibold text-light-primary tabular-nums">
                            {formatINR(test.price)}
                          </span>
                          <button
                            type="button"
                            onClick={() => onToggleSelect(test.id)}
                            className={`px-4 py-2 rounded-lg font-label text-[14px] font-semibold transition-colors whitespace-nowrap ${
                              isAdded
                                ? 'bg-success-container text-on-success-container'
                                : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
                            }`}
                          >
                            {isAdded ? 'Added' : 'Add to Booking'}
                          </button>
                        </div>
                      </div>

                      <details className="border-t border-light-outline-variant pt-3 group">
                        <summary className="cursor-pointer font-label text-[12px] font-semibold text-light-primary hover:underline flex items-center gap-1.5 list-none">
                          <Info className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>View Specimen &amp; Methodology Details</span>
                        </summary>
                        <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-4 bg-light-surface p-4 rounded-lg text-[13px]">
                          <div>
                            <span className="font-label text-[11px] font-semibold text-light-on-surface-variant block">
                              Sample Type
                            </span>
                            <span className="text-light-on-surface">{test.sampleType}</span>
                          </div>
                          <div>
                            <span className="font-label text-[11px] font-semibold text-light-on-surface-variant block">
                              Methodology
                            </span>
                            <span className="text-light-on-surface">{test.methodology}</span>
                          </div>
                          <div>
                            <span className="font-label text-[11px] font-semibold text-light-on-surface-variant block">
                              Clinical Use / Prep
                            </span>
                            <span className="text-light-on-surface">
                              {test.clinicalUse} · {test.preparation}
                            </span>
                          </div>
                        </div>
                      </details>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Health Package Comparison Table */}
        <section className="flex flex-col gap-6 pt-8 border-t border-light-outline-variant">
          <div className="flex flex-col gap-1.5">
            <h2 className="font-headline text-[28px] font-semibold text-light-on-surface">
              Preventive Health Package Comparison
            </h2>
            <p className="text-[15px] text-light-on-surface-variant">
              Side-by-side biomarker comparison to help choose the right annual screening panel.
            </p>
          </div>

          <div className="w-full overflow-x-auto bg-light-surface-container-lowest border border-light-outline-variant rounded-xl">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
                <tr>
                  <th
                    scope="col"
                    className="px-6 py-4 font-label text-[12px] font-semibold text-light-on-surface-variant"
                  >
                    Biomarker / Feature
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-4 font-headline text-[16px] font-semibold text-light-on-surface"
                  >
                    Swasthya Essential (₹1,499)
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-4 font-headline text-[16px] font-semibold text-light-primary"
                  >
                    Full Body Wellness (₹2,999)
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-4 font-headline text-[16px] font-semibold text-light-on-surface"
                  >
                    Heart &amp; Diabetes (₹3,499)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant text-[15px]">
                {PACKAGE_COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="hover:bg-light-surface/60 transition-colors">
                    <td className="px-6 py-4 font-label text-[13px] font-semibold text-light-on-surface">
                      {row.feature}
                    </td>
                    <td
                      className={`px-6 py-4 tabular-nums ${
                        row.tone === 'teal'
                          ? 'text-light-secondary'
                          : 'text-light-on-surface-variant'
                      }`}
                    >
                      {row.essential}
                    </td>
                    <td
                      className={`px-6 py-4 tabular-nums ${
                        row.highlightComp
                          ? 'font-label font-semibold text-light-primary'
                          : row.tone === 'teal' || row.tone === 'pickup'
                          ? 'text-light-secondary'
                          : 'text-light-on-surface-variant'
                      }`}
                    >
                      {row.comprehensive}
                    </td>
                    <td
                      className={`px-6 py-4 tabular-nums ${
                        row.highlightCardiac
                          ? 'font-label font-semibold text-light-secondary'
                          : row.tone === 'teal' || row.tone === 'pickup'
                          ? 'text-light-secondary'
                          : 'text-light-on-surface-variant'
                      }`}
                    >
                      {row.cardiac}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}

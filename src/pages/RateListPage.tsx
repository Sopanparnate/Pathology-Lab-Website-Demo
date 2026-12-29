import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronRight,
  Download,
  Printer,
  Search,
} from 'lucide-react';
import type { AppRoute, DiagnosticTest, TestCategory } from '../types/diagnostics';
import { formatINR } from '../data/seedData';
import { useTranslation } from 'react-i18next';

interface RateListPageProps {
  tests: DiagnosticTest[];
  packages: DiagnosticTest[];
  selectedItemIds: string[];
  onToggleSelect: (id: string) => void;
  onNavigate: (route: AppRoute) => void;
}

type RateFilter = 'all' | 'packages' | TestCategory;

const CATEGORY_LABELS: Record<TestCategory, string> = {
  hematology: 'Hematology & Fever',
  diabetes: 'Diabetes & Sugar',
  thyroid: 'Thyroid & Vitamins',
  cardiac: 'Cardiac & Organ',
};

const FILTER_TABS: { id: RateFilter; label: string }[] = [
  { id: 'all', label: 'All Items' },
  { id: 'packages', label: 'Health Packages' },
  { id: 'hematology', label: 'Hematology & Fever' },
  { id: 'diabetes', label: 'Diabetes & Sugar' },
  { id: 'thyroid', label: 'Thyroid & Vitamins' },
  { id: 'cardiac', label: 'Cardiac & Organ' },
];

function escapeCsvCell(value: string | number): string {
  const str = String(value);
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function RateListPage({
  tests,
  packages,
  selectedItemIds,
  onToggleSelect,
  onNavigate,
}: RateListPageProps) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<RateFilter>('all');
  const [noFastingOnly, setNoFastingOnly] = useState(false);
  const { t } = useTranslation();

  const tabLabels: Record<RateFilter, string> = {
    all: t('rateList.allItems'),
    packages: t('rateList.packages'),
    hematology: t('rateList.hematology'),
    diabetes: t('rateList.diabetes'),
    thyroid: t('rateList.thyroid'),
    cardiac: t('rateList.cardiac'),
  };

  const allItems = useMemo(() => {
    return [...packages, ...tests];
  }, [packages, tests]);

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allItems.filter((item) => {
      const matchesFilter =
        filter === 'all'
          ? true
          : filter === 'packages'
          ? Boolean(item.isPackage)
          : !item.isPackage && item.category === filter;
      const matchesFasting = !noFastingOnly || !item.fastingRequired;
      const hay =
        `${item.code} ${item.name} ${item.shortName} ${item.sampleType} ${item.searchTerms}`.toLowerCase();
      const matchesSearch = !q || hay.includes(q);
      return matchesFilter && matchesFasting && matchesSearch;
    });
  }, [allItems, filter, noFastingOnly, search]);

  const selectedItems = useMemo(() => {
    return allItems.filter((item) => selectedItemIds.includes(item.id));
  }, [allItems, selectedItemIds]);

  const selectedTotal = selectedItems.reduce((sum, item) => sum + item.price, 0);

  const handleDownloadCsv = () => {
    const headers = [
      'Code',
      'Test / Package Name',
      'Type',
      'Category',
      'Sample Type',
      'Fasting / Preparation',
      'Report Turnaround',
      'Standard Rate (INR)',
    ];
    const rows = filteredItems.map((item) => [
      item.code,
      item.name,
      item.isPackage ? 'Health Package' : 'Individual Test',
      CATEGORY_LABELS[item.category],
      item.sampleType,
      item.fastingRequired ? item.fastingLabel : 'No fasting required',
      item.turnaround,
      item.price,
    ]);
    const csv = [headers, ...rows]
      .map((row) => row.map((cell) => escapeCsvCell(cell)).join(','))
      .join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Aurelia-Diagnostics-Rate-List-INR.csv';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex-1 bg-light-surface flex flex-col">
      {/* Header Banner */}
      <section className="bg-light-background border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-col gap-1.5">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-1.5 text-[13px] text-light-on-surface-variant no-print"
            >
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="hover:text-light-primary transition-colors"
              >
                Home
              </button>
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="text-light-primary font-label font-semibold">Rate List</span>
            </nav>
            <h1 className="font-headline text-[28px] leading-[36px] md:text-[36px] md:leading-[44px] tracking-[-0.5px] font-semibold text-light-on-surface">
              {t('rateList.title')}
            </h1>
            <p className="text-[15px] text-light-on-surface-variant max-w-prose">
              {t('rateList.subtitle')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0 no-print">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-[13px] font-semibold hover:bg-light-surface-container-low transition-colors whitespace-nowrap"
            >
              <Printer className="w-4 h-4" aria-hidden="true" />
              <span>{t('rateList.printBtn')}</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadCsv}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-light-primary text-light-on-primary font-label text-[13px] font-semibold hover:bg-light-primary-container transition-colors whitespace-nowrap"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>{t('rateList.csvBtn')}</span>
            </button>
          </div>
        </div>
      </section>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-8 py-8 flex flex-col gap-6">
        {/* Search & Filter Toolbar */}
        <div className="flex flex-col gap-4 no-print">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md flex items-center">
              <Search
                className="w-4 h-4 absolute left-3.5 text-light-on-surface-variant pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t('rateList.searchPlaceholder')}
                aria-label="Search rate list"
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-[14px] placeholder:text-light-outline focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <label className="inline-flex items-center gap-2 text-[13px] text-light-on-surface cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={noFastingOnly}
                  onChange={(e) => setNoFastingOnly(e.target.checked)}
                  className="rounded accent-light-primary w-4 h-4"
                />
                <span>{t('rateList.noFasting')}</span>
              </label>
              <span className="text-[13px] text-light-on-surface-variant tabular-nums">
                {filteredItems.length} {t('rateList.itemsLabel')}
              </span>
            </div>
          </div>

          <div
            className="flex items-center gap-2 overflow-x-auto pb-1"
            role="tablist"
            aria-label="Rate list categories"
          >
            {FILTER_TABS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`px-3.5 py-2 rounded-lg font-label text-[12px] font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:border-light-primary hover:text-light-primary'
                  }`}
                >
                  {tabLabels[tab.id]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Printable Title (visible only when printing) */}
        <div className="hidden print:block border-b-2 border-light-primary pb-4 mb-2">
          <h2 className="font-headline text-[22px] font-semibold text-light-primary">
            Aurelia Diagnostics Pvt. Ltd. — Standard Patient Rate List (INR)
          </h2>
          <p className="text-[12px] text-light-on-surface-variant">
            NABL MC-5482 · ICMR #KA-0942 · 740, 100 Feet Road, Indiranagar, Bengaluru 560038 ·
            Helpline: 1800-102-8490
          </p>
        </div>

        {/* Tariff Table */}
        <section className="w-full overflow-x-auto bg-light-surface-container-lowest border border-light-outline-variant rounded-xl">
          {filteredItems.length === 0 ? (
            <div className="p-12 text-center flex flex-col items-center gap-3">
              <p className="font-headline text-[18px] font-semibold text-light-on-surface">
                No tests or packages found
              </p>
              <p className="text-[14px] text-light-on-surface-variant">
                Try clearing your search term or selecting a different category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setFilter('all');
                  setNoFastingOnly(false);
                }}
                className="px-4 py-2 rounded-lg border border-light-outline-variant font-label text-[13px] font-semibold text-light-primary hover:bg-light-surface-container-low"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <table className="w-full text-left border-collapse min-w-[740px]">
              <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
                <tr>
                  <th
                    scope="col"
                    className="px-5 py-3.5 font-label text-[12px] font-semibold text-light-on-surface-variant"
                  >
                    Code
                  </th>
                  <th
                    scope="col"
                    className="px-5 py-3.5 font-label text-[12px] font-semibold text-light-on-surface-variant"
                  >
                    Test / Package Name
                  </th>
                  <th
                    scope="col"
                    className="px-5 py-3.5 font-label text-[12px] font-semibold text-light-on-surface-variant"
                  >
                    Category
                  </th>
                  <th
                    scope="col"
                    className="px-5 py-3.5 font-label text-[12px] font-semibold text-light-on-surface-variant"
                  >
                    Report Time
                  </th>
                  <th
                    scope="col"
                    className="px-5 py-3.5 font-label text-[12px] font-semibold text-light-on-surface-variant text-right"
                  >
                    Rate (INR)
                  </th>
                  <th
                    scope="col"
                    className="px-5 py-3.5 font-label text-[12px] font-semibold text-light-on-surface-variant text-right no-print"
                  >
                    Booking
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant text-[14px]">
                {filteredItems.map((item) => {
                  const isAdded = selectedItemIds.includes(item.id);
                  return (
                    <tr
                      key={item.id}
                      className={`transition-colors ${
                        isAdded ? 'bg-light-surface' : 'hover:bg-light-surface/60'
                      }`}
                    >
                      <td className="px-5 py-4 font-mono text-[13px] font-medium text-light-primary whitespace-nowrap">
                        {item.code}
                      </td>
                      <td className="px-5 py-4">
                        <span className="font-label text-[14px] font-semibold text-light-on-surface block">
                          {item.name}
                          {item.isPackage && item.biomarkerCount
                            ? ` (${item.biomarkerCount} Parameters)`
                            : ''}
                        </span>
                        <span className="text-[12px] text-light-on-surface-variant">
                          {item.sampleType.split('(')[0].trim()} ·{' '}
                          {item.fastingRequired ? item.fastingLabel : 'No fasting'}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-[13px] text-light-on-surface-variant whitespace-nowrap">
                        {item.isPackage ? 'Preventive Package' : CATEGORY_LABELS[item.category]}
                      </td>
                      <td className="px-5 py-4 font-mono text-[13px] text-light-secondary tabular-nums whitespace-nowrap">
                        {item.turnaround}
                      </td>
                      <td className="px-5 py-4 text-right font-headline text-[17px] font-semibold text-light-on-surface tabular-nums whitespace-nowrap">
                        {formatINR(item.price)}
                      </td>
                      <td className="px-5 py-4 text-right whitespace-nowrap no-print">
                        <button
                          type="button"
                          onClick={() => onToggleSelect(item.id)}
                          className={`inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg font-label text-[12px] font-semibold transition-colors ${
                            isAdded
                              ? 'bg-success-container text-on-success-container'
                              : 'border border-light-primary text-light-primary hover:bg-light-primary hover:text-light-on-primary'
                          }`}
                        >
                          {isAdded ? (
                            <>
                              <Check className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Added</span>
                            </>
                          ) : (
                            <span>Add</span>
                          )}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </section>

        {/* Home Collection & Billing Notes */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4 text-[13px]">
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4">
            <h2 className="font-label text-[13px] font-semibold text-light-on-surface">
              Home Sample Collection Fee
            </h2>
            <p className="text-light-on-surface-variant mt-1 tabular-nums">
              Complimentary for bookings of <strong>₹999 or above</strong>. Flat{' '}
              <strong>₹150</strong> visit charge applies for smaller home orders.
            </p>
          </div>
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4">
            <h2 className="font-label text-[13px] font-semibold text-light-on-surface">
              Payment &amp; Tax Benefits
            </h2>
            <p className="text-light-on-surface-variant mt-1">
              Pay online or at home via UPI, Debit/Credit Card, or Cash. Preventive packages include
              a Section 80D eligible receipt.
            </p>
          </div>
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4">
            <h2 className="font-label text-[13px] font-semibold text-light-on-surface">
              Senior Citizen &amp; Walk-In Hours
            </h2>
            <p className="text-light-on-surface-variant mt-1 tabular-nums">
              Zero walk-in surcharge at Indiranagar Centre. Priority morning phlebotomy starts at
              6:00 AM daily.
            </p>
          </div>
        </section>

        {/* Selected Tests Action Strip */}
        {selectedItems.length > 0 && (
          <div className="bg-light-primary text-light-on-primary rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 no-print">
            <div className="flex flex-col gap-0.5">
              <span className="font-label text-[12px] font-semibold text-light-on-primary-container tabular-nums">
                {selectedItems.length} item{selectedItems.length === 1 ? '' : 's'} selected from
                rate list
              </span>
              <span className="font-headline text-[22px] font-semibold tabular-nums">
                Estimated Total: {formatINR(selectedTotal)}
                <span className="text-[13px] font-body font-normal text-light-on-primary-container ml-2">
                  {selectedTotal >= 999 ? '(Free home pickup)' : '(+ ₹150 if home pickup)'}
                </span>
              </span>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('book')}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-light-surface-container-lowest text-light-primary font-label text-[14px] font-semibold hover:bg-light-surface-container-low transition-colors whitespace-nowrap shrink-0"
            >
              <span>Proceed to Booking</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

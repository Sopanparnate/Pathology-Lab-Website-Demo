import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  ClipboardCheck,
  FlaskConical,
  Home,
  Hourglass,
  LayoutDashboard,
  MessageSquare,
  Plus,
  Search,
  X,
} from 'lucide-react';
import type {
  AppRoute,
  BookingRecord,
  BookingStatus,
  ContactInquiry,
  DiagnosticReport,
  DiagnosticTest,
  TestCategory,
} from '../types/diagnostics';
import { BrandLogo } from '../components/BrandLogo';
import { formatINR } from '../data/seedData';

interface AdminDashboardProps {
  tests: DiagnosticTest[];
  packages: DiagnosticTest[];
  bookings: BookingRecord[];
  reports: DiagnosticReport[];
  inquiries: ContactInquiry[];
  onUpdateBookingStatus: (id: string, status: BookingStatus) => void;
  onSignOffReport: (id: string) => void;
  onAddCatalogTest: (test: DiagnosticTest) => void;
  onNavigate: (route: AppRoute) => void;
}

type AdminTab = 'overview' | 'bookings' | 'home-requests' | 'reports' | 'catalog';

const BOOKING_STATUS_OPTIONS: BookingStatus[] = [
  'Scheduled',
  'Phlebotomist En Route',
  'In Analyzer',
  'Report Ready',
  'Hemolyzed · Recollect',
];

function getStatusBadge(status: BookingStatus): string {
  switch (status) {
    case 'Report Ready':
      return 'bg-success-container text-on-success-container';
    case 'In Analyzer':
      return 'bg-warning-container text-on-warning-container';
    case 'Hemolyzed · Recollect':
      return 'bg-light-error-container text-light-on-error-container';
    default:
      return 'bg-light-surface-container text-light-on-surface-variant';
  }
}

export function AdminDashboard({
  tests,
  packages,
  bookings,
  reports,
  inquiries,
  onUpdateBookingStatus,
  onSignOffReport,
  onAddCatalogTest,
  onNavigate,
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [showSkeleton, setShowSkeleton] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  // Add Test modal state
  const [newName, setNewName] = useState('');
  const [newCode, setNewCode] = useState('');
  const [newPrice, setNewPrice] = useState('45');
  const [newCategory, setNewCategory] = useState<TestCategory>('hematology');
  const [newTurnaround, setNewTurnaround] = useState('12 hrs');
  const [newDesc, setNewDesc] = useState('');

  const filteredBookings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return bookings.filter((b) => {
      if (activeTab === 'home-requests' && b.channel !== 'Home Pickup') return false;
      if (!q) return true;
      const itemsText = b.items.map((i) => i.name).join(' ');
      return `${b.id} ${b.patientName} ${itemsText} ${b.status}`.toLowerCase().includes(q);
    });
  }, [bookings, activeTab, searchQuery]);

  const pendingReportsCount = reports.filter((r) => r.status === 'Pending Sign-Off').length;
  const homeQueueCount = bookings.filter((b) => b.channel === 'Home Pickup').length;

  const handleCreateTest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newCode.trim()) return;
    const priceVal = Math.max(10, parseInt(newPrice, 10) || 45);
    const created: DiagnosticTest = {
      id: `test-custom-${Date.now()}`,
      code: newCode.trim().toUpperCase(),
      name: newName.trim(),
      shortName: newName.trim(),
      category: newCategory,
      sampleType: 'Serum Separator Tube (3 mL)',
      fastingLabel: 'No fasting required',
      fastingRequired: false,
      homePickupEligible: true,
      turnaround: newTurnaround.trim() || '12 hrs',
      price: priceVal,
      description:
        newDesc.trim() || 'Automated reference assay validated under CAP quality protocols.',
      directoryDescription:
        newDesc.trim() || 'Automated reference assay validated under CAP quality protocols.',
      methodology: 'ECLIA Automated Platform',
      clinicalUse: 'Diagnostic evaluation & clinical monitoring',
      preparation: 'No fasting required',
      searchTerms: `${newName} ${newCode} ${newCategory}`.toLowerCase(),
    };
    onAddCatalogTest(created);
    setNewName('');
    setNewCode('');
    setNewPrice('45');
    setNewDesc('');
    setModalOpen(false);
    setActiveTab('catalog');
  };

  const NAV_TABS: { id: AdminTab; label: string; Icon: typeof LayoutDashboard }[] = [
    { id: 'overview', label: 'Overview Analytics', Icon: LayoutDashboard },
    { id: 'bookings', label: 'Patient Bookings', Icon: Calendar },
    { id: 'home-requests', label: 'Home Collection', Icon: Home },
    { id: 'reports', label: 'Report Management', Icon: ClipboardCheck },
    { id: 'catalog', label: 'Tests & Packages', Icon: FlaskConical },
  ];

  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface flex flex-col lg:flex-row">
      {/* Dark Operational Sidebar */}
      <aside className="w-full lg:w-64 bg-light-inverse-surface text-light-inverse-on-surface shrink-0 flex flex-col justify-between">
        <div className="p-5 flex flex-col gap-6">
          <div className="flex items-center justify-between pb-4 border-b border-light-on-surface-variant">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-inverse-primary rounded"
            >
              <BrandLogo inverted subtitle="Operations Console" />
            </button>
          </div>

          <nav aria-label="Admin Navigation" className="flex flex-row lg:flex-col gap-1.5 overflow-x-auto">
            {NAV_TABS.map(({ id, label, Icon }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveTab(id)}
                  className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg font-label text-[13px] font-semibold shrink-0 whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-light-primary text-light-on-primary'
                      : 'text-light-inverse-on-surface hover:bg-light-on-surface-variant'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{label}</span>
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="hidden lg:inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-light-on-surface-variant/60 text-light-outline-variant hover:text-light-inverse-on-surface hover:border-light-inverse-on-surface/50 text-[12px] font-label font-semibold transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Public Site</span>
          </button>
        </div>

        <div className="hidden lg:flex p-5 border-t border-light-on-surface-variant items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center font-label text-[12px] font-semibold shrink-0">
            KR
          </div>
          <div>
            <span className="block font-label text-[13px] font-semibold text-light-inverse-on-surface">
              Dr. Kavita Rao
            </span>
            <span className="block text-[12px] text-light-outline-variant">Chief Pathologist</span>
          </div>
        </div>
      </aside>

      {/* Main Operational Workspace */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-light-background border-b border-light-outline-variant px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-headline text-[24px] md:text-[28px] font-semibold text-light-on-surface">
              Laboratory Operations Dashboard
            </h1>
            <p className="text-[13px] text-light-on-surface-variant tabular-nums">
              Shift: Morning Run · Dec 28, 2026 · Analyzer Sync Ready
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="lg:hidden inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-light-outline-variant text-[12px] font-label font-semibold text-light-on-surface"
            >
              Public Site
            </button>
            <button
              type="button"
              onClick={() => setShowSkeleton((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest font-label text-[12px] font-semibold text-light-on-surface-variant hover:border-light-primary transition-colors whitespace-nowrap"
            >
              <Hourglass className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{showSkeleton ? 'Show Dashboard' : 'Preview Loading'}</span>
            </button>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-light-primary text-light-on-primary font-label text-[12px] font-semibold hover:bg-light-primary-container transition-colors whitespace-nowrap"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>New Test / Package</span>
            </button>
          </div>
        </header>

        <main className="p-6 flex flex-col gap-6">
          {/* KPI Metric Row */}
          <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-5 flex flex-col gap-1">
              <span className="font-label text-[12px] font-semibold text-light-on-surface-variant">
                Active Patient Bookings
              </span>
              <div className="flex items-baseline justify-between">
                <span className="font-headline text-[32px] font-semibold text-light-primary tabular-nums">
                  {bookings.length + 137}
                </span>
                <span className="font-label text-[12px] font-semibold text-light-secondary tabular-nums">
                  +11.4% today
                </span>
              </div>
            </div>
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-5 flex flex-col gap-1">
              <span className="font-label text-[12px] font-semibold text-light-on-surface-variant">
                Home Collection Queue
              </span>
              <div className="flex items-baseline justify-between">
                <span className="font-headline text-[32px] font-semibold text-light-secondary tabular-nums">
                  {homeQueueCount}
                </span>
                <span className="font-label text-[12px] font-semibold text-light-on-surface-variant">
                  12 Phlebotomists
                </span>
              </div>
            </div>
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-5 flex flex-col gap-1">
              <span className="font-label text-[12px] font-semibold text-light-on-surface-variant">
                Reports Pending Sign-Off
              </span>
              <div className="flex items-baseline justify-between">
                <span className="font-headline text-[32px] font-semibold text-warning tabular-nums">
                  {pendingReportsCount}
                </span>
                <span className="font-label text-[12px] font-semibold text-on-warning-container">
                  MD Review
                </span>
              </div>
            </div>
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-5 flex flex-col gap-1">
              <span className="font-label text-[12px] font-semibold text-light-on-surface-variant">
                Avg. Turnaround Time
              </span>
              <div className="flex items-baseline justify-between">
                <span className="font-headline text-[32px] font-semibold text-light-on-surface tabular-nums">
                  14.2 hrs
                </span>
                <span className="font-label text-[12px] font-semibold text-light-secondary">
                  Within SLA
                </span>
              </div>
            </div>
          </section>

          {showSkeleton ? (
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 flex flex-col gap-4 animate-pulse">
              <div className="h-6 w-1/3 rounded bg-light-surface-container-high" />
              <div className="h-10 w-full rounded bg-light-surface-container" />
              <div className="h-10 w-full rounded bg-light-surface-container" />
              <div className="h-10 w-full rounded bg-light-surface-container" />
            </div>
          ) : (
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
              {/* Primary 8-col workspace panel */}
              <div className="xl:col-span-8 flex flex-col gap-6">
                {(activeTab === 'overview' ||
                  activeTab === 'bookings' ||
                  activeTab === 'home-requests') && (
                  <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl overflow-hidden">
                    <div className="p-5 border-b border-light-outline-variant flex flex-wrap items-center justify-between gap-3">
                      <h2 className="font-headline text-[20px] font-semibold text-light-on-surface">
                        {activeTab === 'home-requests'
                          ? 'Home Sample Collection Dispatch'
                          : 'Patient Bookings & Sample Status'}
                      </h2>
                      <div className="relative flex items-center">
                        <Search
                          className="w-4 h-4 absolute left-3 text-light-outline pointer-events-none"
                          aria-hidden="true"
                        />
                        <input
                          type="search"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Filter by Booking ID or patient..."
                          className="pl-9 pr-3 py-1.5 rounded-lg border border-light-outline-variant bg-light-surface text-[13px] focus:outline-none focus:border-light-primary"
                        />
                      </div>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse min-w-[660px]">
                        <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
                          <tr>
                            <th className="px-4 py-3 font-label text-[12px] font-semibold text-light-on-surface-variant">
                              Booking ID
                            </th>
                            <th className="px-4 py-3 font-label text-[12px] font-semibold text-light-on-surface-variant">
                              Patient
                            </th>
                            <th className="px-4 py-3 font-label text-[12px] font-semibold text-light-on-surface-variant">
                              Panel / Test
                            </th>
                            <th className="px-4 py-3 font-label text-[12px] font-semibold text-light-on-surface-variant">
                              Channel
                            </th>
                            <th className="px-4 py-3 font-label text-[12px] font-semibold text-light-on-surface-variant">
                              Status
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-light-outline-variant text-[13px]">
                          {filteredBookings.map((booking) => (
                            <tr key={booking.id} className="hover:bg-light-surface transition-colors">
                              <td className="px-4 py-3.5 font-mono font-medium text-light-primary tabular-nums whitespace-nowrap">
                                {booking.id}
                              </td>
                              <td className="px-4 py-3.5 font-label font-semibold text-light-on-surface whitespace-nowrap">
                                {booking.patientName}
                              </td>
                              <td className="px-4 py-3.5 text-light-on-surface-variant max-w-[200px] truncate">
                                {booking.items.map((i) => i.name).join(', ')}
                              </td>
                              <td
                                className={`px-4 py-3.5 whitespace-nowrap ${
                                  booking.channel === 'Home Pickup'
                                    ? 'text-light-secondary font-medium'
                                    : 'text-light-on-surface-variant'
                                }`}
                              >
                                {booking.channel}
                              </td>
                              <td className="px-4 py-3.5 whitespace-nowrap">
                                <select
                                  aria-label={`Update status for ${booking.id}`}
                                  value={booking.status}
                                  onChange={(e) =>
                                    onUpdateBookingStatus(
                                      booking.id,
                                      e.target.value as BookingStatus,
                                    )
                                  }
                                  className={`px-2.5 py-1 rounded-full border-0 font-label text-[12px] font-semibold cursor-pointer focus:outline-none focus:ring-2 focus:ring-light-primary ${getStatusBadge(
                                    booking.status,
                                  )}`}
                                >
                                  {BOOKING_STATUS_OPTIONS.map((opt) => (
                                    <option
                                      key={opt}
                                      value={opt}
                                      className="bg-white text-light-on-surface"
                                    >
                                      {opt}
                                    </option>
                                  ))}
                                </select>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </section>
                )}

                {activeTab === 'reports' && (
                  <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl overflow-hidden">
                    <div className="p-5 border-b border-light-outline-variant">
                      <h2 className="font-headline text-[20px] font-semibold text-light-on-surface">
                        Report Verification &amp; Pathologist Sign-Off
                      </h2>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse min-w-[600px]">
                        <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
                          <tr>
                            <th className="px-4 py-3 font-label text-[12px] font-semibold text-light-on-surface-variant">
                              Report ID
                            </th>
                            <th className="px-4 py-3 font-label text-[12px] font-semibold text-light-on-surface-variant">
                              Patient &amp; Panel
                            </th>
                            <th className="px-4 py-3 font-label text-[12px] font-semibold text-light-on-surface-variant">
                              Status
                            </th>
                            <th className="px-4 py-3 font-label text-[12px] font-semibold text-light-on-surface-variant text-right">
                              Action
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-light-outline-variant text-[13px]">
                          {reports.map((report) => (
                            <tr key={report.id} className="hover:bg-light-surface transition-colors">
                              <td className="px-4 py-3.5 font-mono text-light-primary tabular-nums whitespace-nowrap">
                                {report.id}
                              </td>
                              <td className="px-4 py-3.5">
                                <span className="font-label font-semibold text-light-on-surface block">
                                  {report.patientName}
                                </span>
                                <span className="text-light-on-surface-variant">
                                  {report.panelName}
                                </span>
                              </td>
                              <td className="px-4 py-3.5">
                                <span
                                  className={`inline-block px-2.5 py-0.5 rounded-full font-label text-[12px] font-semibold ${
                                    report.status === 'Verified'
                                      ? 'bg-success-container text-on-success-container'
                                      : 'bg-warning-container text-on-warning-container'
                                  }`}
                                >
                                  {report.status}
                                </span>
                              </td>
                              <td className="px-4 py-3.5 text-right">
                                {report.status === 'Pending Sign-Off' ? (
                                  <button
                                    type="button"
                                    onClick={() => onSignOffReport(report.id)}
                                    className="px-3 py-1.5 rounded-lg bg-light-primary text-light-on-primary font-label text-[12px] font-semibold hover:bg-light-primary-container transition-colors whitespace-nowrap"
                                  >
                                    Sign Off &amp; Release
                                  </button>
                                ) : (
                                  <span className="text-light-on-surface-variant text-[12px]">
                                    Signed · {report.reviewedBy}
                                  </span>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </section>
                )}

                {activeTab === 'catalog' && (
                  <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl overflow-hidden">
                    <div className="p-5 border-b border-light-outline-variant flex items-center justify-between gap-3">
                      <h2 className="font-headline text-[20px] font-semibold text-light-on-surface">
                        Active Diagnostic Catalog ({tests.length} Tests · {packages.length} Packages)
                      </h2>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse min-w-[580px]">
                        <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
                          <tr>
                            <th className="px-4 py-3 font-label text-[12px] font-semibold text-light-on-surface-variant">
                              Code
                            </th>
                            <th className="px-4 py-3 font-label text-[12px] font-semibold text-light-on-surface-variant">
                              Assay / Package
                            </th>
                            <th className="px-4 py-3 font-label text-[12px] font-semibold text-light-on-surface-variant">
                              Turnaround
                            </th>
                            <th className="px-4 py-3 font-label text-[12px] font-semibold text-light-on-surface-variant text-right">
                              Price
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-light-outline-variant text-[13px]">
                          {[...tests, ...packages].map((item) => (
                            <tr key={item.id} className="hover:bg-light-surface transition-colors">
                              <td className="px-4 py-3 font-mono text-light-primary">{item.code}</td>
                              <td className="px-4 py-3 font-label font-semibold text-light-on-surface">
                                {item.name}
                              </td>
                              <td className="px-4 py-3 text-light-on-surface-variant tabular-nums">
                                {item.turnaround}
                              </td>
                              <td className="px-4 py-3 text-right font-label font-semibold text-light-primary tabular-nums">
                                {formatINR(item.price)}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </section>
                )}

                {activeTab === 'overview' && inquiries.length > 0 && (
                  <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-5 flex flex-col gap-4">
                    <div className="flex items-center gap-2">
                      <MessageSquare className="w-4 h-4 text-light-primary" aria-hidden="true" />
                      <h2 className="font-headline text-[18px] font-semibold text-light-on-surface">
                        Recent Patient &amp; Physician Inquiries
                      </h2>
                    </div>
                    <div className="divide-y divide-light-outline-variant">
                      {inquiries.slice(0, 3).map((inq) => (
                        <div key={inq.id} className="py-3 first:pt-0 last:pb-0 flex flex-col gap-1">
                          <div className="flex items-center justify-between gap-2 text-[13px]">
                            <span className="font-label font-semibold text-light-on-surface">
                              {inq.name} ·{' '}
                              <span className="text-light-secondary font-normal">
                                {inq.inquiryType}
                              </span>
                            </span>
                            <span className="font-mono text-[11px] text-light-on-surface-variant tabular-nums">
                              {inq.submittedAt}
                            </span>
                          </div>
                          <p className="text-[13px] text-light-on-surface-variant">{inq.message}</p>
                        </div>
                      ))}
                    </div>
                  </section>
                )}
              </div>

              {/* Right 4 Cols: Weekly Volume & Catalog Summary */}
              <aside className="xl:col-span-4 flex flex-col gap-6">
                <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-5 flex flex-col gap-4">
                  <h2 className="font-headline text-[18px] font-semibold text-light-on-surface">
                    Weekly Sample Volume
                  </h2>
                  <div className="flex flex-col gap-3 text-[13px]">
                    <div className="flex flex-col gap-1">
                      <div className="flex justify-between">
                        <span className="text-light-on-surface">Hematology &amp; CBC</span>
                        <span className="tabular-nums font-label font-semibold">412</span>
                      </div>
                      <div className="h-2 rounded-full bg-light-surface-container overflow-hidden">
                        <div className="h-full w-4/5 bg-light-primary rounded-full" />
                      </div>
                    </div>
                    <div className="flex flex-col gap-1">
                      <div className="flex justify-between">
                        <span className="text-light-on-surface">Metabolic &amp; HbA1c</span>
                        <span className="tabular-nums font-label font-semibold">318</span>
                      </div>
                      <div className="h-2 rounded-full bg-light-surface-container overflow-hidden">
                        <div className="h-full w-3/5 bg-light-secondary rounded-full" />
                      </div>
                    </div>
                    <div className="flex flex-col gap-1">
                      <div className="flex justify-between">
                        <span className="text-light-on-surface">Wellness Packages</span>
                        <span className="tabular-nums font-label font-semibold">204</span>
                      </div>
                      <div className="h-2 rounded-full bg-light-surface-container overflow-hidden">
                        <div className="h-full w-2/5 bg-light-primary-container rounded-full" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-5 flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-headline text-[18px] font-semibold text-light-on-surface">
                      Active Catalog
                    </h2>
                    <span className="font-mono text-[12px] text-light-secondary tabular-nums">
                      {tests.length} Tests · {packages.length} Packages
                    </span>
                  </div>
                  <p className="text-[13px] leading-5 text-light-on-surface-variant">
                    All analyzer pricing and turnaround SLAs synced with patient booking portal.
                  </p>
                </div>
              </aside>
            </div>
          )}
        </main>
      </div>

      {/* Add Test / Package Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-test-modal-title"
        >
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl max-w-lg w-full p-6 flex flex-col gap-5 shadow-lg">
            <div className="flex items-center justify-between border-b border-light-outline-variant pb-3">
              <h2
                id="add-test-modal-title"
                className="font-headline text-[20px] font-semibold text-light-on-surface"
              >
                Add Diagnostic Assay
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
                className="p-1 rounded-lg hover:bg-light-surface-container-low text-light-on-surface-variant"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateTest} className="flex flex-col gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[12px] font-semibold text-light-on-surface">
                  Assay Name <span className="text-light-error">*</span>
                </span>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="e.g., High-Sensitivity Troponin I"
                  className="w-full px-3.5 py-2 rounded-lg border border-light-outline-variant text-[14px] focus:outline-none focus:border-light-primary"
                />
              </label>

              <div className="grid grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[12px] font-semibold text-light-on-surface">
                    Lab Code <span className="text-light-error">*</span>
                  </span>
                  <input
                    type="text"
                    required
                    value={newCode}
                    onChange={(e) => setNewCode(e.target.value)}
                    placeholder="CRD-420"
                    className="w-full px-3.5 py-2 rounded-lg border border-light-outline-variant font-mono text-[13px] focus:outline-none focus:border-light-primary"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[12px] font-semibold text-light-on-surface">
                    Price (INR ₹)
                  </span>
                  <input
                    type="number"
                    min="10"
                    value={newPrice}
                    onChange={(e) => setNewPrice(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-lg border border-light-outline-variant text-[14px] tabular-nums focus:outline-none focus:border-light-primary"
                  />
                </label>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[12px] font-semibold text-light-on-surface">
                    Specialty
                  </span>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as TestCategory)}
                    className="w-full px-3.5 py-2 rounded-lg border border-light-outline-variant text-[14px] focus:outline-none focus:border-light-primary"
                  >
                    <option value="hematology">Hematology</option>
                    <option value="diabetes">Diabetes &amp; Metabolic</option>
                    <option value="thyroid">Thyroid &amp; Vitamins</option>
                    <option value="cardiac">Cardiac &amp; Organ</option>
                  </select>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[12px] font-semibold text-light-on-surface">
                    Turnaround SLA
                  </span>
                  <input
                    type="text"
                    value={newTurnaround}
                    onChange={(e) => setNewTurnaround(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-lg border border-light-outline-variant text-[14px] focus:outline-none focus:border-light-primary"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[12px] font-semibold text-light-on-surface">
                  Clinical Description
                </span>
                <textarea
                  rows={2}
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="Brief summary shown on the Tests & Packages catalog..."
                  className="w-full px-3.5 py-2 rounded-lg border border-light-outline-variant text-[14px] focus:outline-none focus:border-light-primary"
                />
              </label>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-lg border border-light-outline-variant font-label text-[13px] font-semibold text-light-on-surface hover:bg-light-surface-container-low"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-light-primary text-light-on-primary font-label text-[13px] font-semibold hover:bg-light-primary-container"
                >
                  Save to Catalog
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

import { useEffect, useState } from 'react';
import type {
  AppRoute,
  BookingRecord,
  BookingStatus,
  ContactInquiry,
  DiagnosticReport,
  DiagnosticTest,
} from './types/diagnostics';
import {
  INITIAL_BOOKINGS,
  INITIAL_INQUIRIES,
  INITIAL_PACKAGES,
  INITIAL_REPORTS,
  INITIAL_TESTS,
} from './data/seedData';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { TestsPage } from './pages/TestsPage';
import { RateListPage } from './pages/RateListPage';
import { BookTestPage } from './pages/BookTestPage';
import { ReportsPage } from './pages/ReportsPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { AdminDashboard } from './pages/AdminDashboard';
import { LanguageProvider } from './i18n/LanguageContext';
import { FloatingContact } from './components/FloatingContact';

const STORAGE_KEYS = {
  tests: 'aurelia_tests_in_v3',
  selected: 'aurelia_selected_in_v2',
  bookings: 'aurelia_bookings_in_v2',
  reports: 'aurelia_reports_in_v2',
  inquiries: 'aurelia_inquiries_in_v2',
} as const;

const VALID_ROUTES: AppRoute[] = [
  'home',
  'tests',
  'rates',
  'book',
  'reports',
  'about',
  'contact',
  'admin',
];

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function parseRouteFromHash(): AppRoute {
  const cleaned = window.location.hash.replace(/^#\/?/, '').toLowerCase() as AppRoute;
  return VALID_ROUTES.includes(cleaned) ? cleaned : 'home';
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() => parseRouteFromHash());
  const [tests, setTests] = useState<DiagnosticTest[]>(() =>
    readStorage<DiagnosticTest[]>(STORAGE_KEYS.tests, INITIAL_TESTS),
  );
  const [selectedItemIds, setSelectedItemIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.selected, ['pkg-comprehensive']),
  );
  const [bookings, setBookings] = useState<BookingRecord[]>(() =>
    readStorage<BookingRecord[]>(STORAGE_KEYS.bookings, INITIAL_BOOKINGS),
  );
  const [reports, setReports] = useState<DiagnosticReport[]>(() =>
    readStorage<DiagnosticReport[]>(STORAGE_KEYS.reports, INITIAL_REPORTS),
  );
  const [inquiries, setInquiries] = useState<ContactInquiry[]>(() =>
    readStorage<ContactInquiry[]>(STORAGE_KEYS.inquiries, INITIAL_INQUIRIES),
  );

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseRouteFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.tests, JSON.stringify(tests));
    } catch {
      // Ignore storage quota errors
    }
  }, [tests]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.selected, JSON.stringify(selectedItemIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [selectedItemIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.bookings, JSON.stringify(bookings));
    } catch {
      // Ignore storage quota errors
    }
  }, [bookings]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.reports, JSON.stringify(reports));
    } catch {
      // Ignore storage quota errors
    }
  }, [reports]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.inquiries, JSON.stringify(inquiries));
    } catch {
      // Ignore storage quota errors
    }
  }, [inquiries]);

  const navigate = (next: AppRoute) => {
    setRoute(next);
    window.location.hash = next === 'home' ? '' : `#/${next}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleSelect = (id: string) => {
    setSelectedItemIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleCreateBooking = (booking: BookingRecord) => {
    setBookings((prev) => [booking, ...prev]);
  };

  const handleUpdateBookingStatus = (id: string, status: BookingStatus) => {
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)));
  };

  const handleSignOffReport = (id: string) => {
    setReports((prev) =>
      prev.map((r) =>
        r.id === id
          ? {
              ...r,
              status: 'Verified',
              reviewedBy: 'Dr. Kavita Rao, MD',
              reportedDate: 'Dec 28, 2026',
            }
          : r,
      ),
    );
  };

  const handleAddCatalogTest = (test: DiagnosticTest) => {
    setTests((prev) => [test, ...prev]);
  };

  const handleSubmitInquiry = (inquiry: ContactInquiry) => {
    setInquiries((prev) => [inquiry, ...prev]);
  };

  if (route === 'admin') {
    return (
      <AdminDashboard
        tests={tests}
        packages={INITIAL_PACKAGES}
        bookings={bookings}
        reports={reports}
        inquiries={inquiries}
        onUpdateBookingStatus={handleUpdateBookingStatus}
        onSignOffReport={handleSignOffReport}
        onAddCatalogTest={handleAddCatalogTest}
        onNavigate={navigate}
      />
    );
  }

  return (
    <LanguageProvider>
    <div className="min-h-screen flex flex-col bg-light-background text-light-on-background">
      <Header route={route} selectedCount={selectedItemIds.length} onNavigate={navigate} />

      {route === 'home' && (
        <HomePage
          tests={tests}
          packages={INITIAL_PACKAGES}
          selectedItemIds={selectedItemIds}
          onToggleSelect={handleToggleSelect}
          onNavigate={navigate}
        />
      )}

      {route === 'tests' && (
        <TestsPage
          tests={tests}
          selectedItemIds={selectedItemIds}
          onToggleSelect={handleToggleSelect}
          onNavigate={navigate}
        />
      )}

      {route === 'rates' && (
        <RateListPage
          tests={tests}
          packages={INITIAL_PACKAGES}
          selectedItemIds={selectedItemIds}
          onToggleSelect={handleToggleSelect}
          onNavigate={navigate}
        />
      )}

      {route === 'book' && (
        <BookTestPage
          tests={tests}
          packages={INITIAL_PACKAGES}
          selectedItemIds={selectedItemIds}
          onToggleSelect={handleToggleSelect}
          onCreateBooking={handleCreateBooking}
          onNavigate={navigate}
        />
      )}

      {route === 'reports' && <ReportsPage reports={reports} />}

      {route === 'about' && <AboutPage />}

      {route === 'contact' && <ContactPage onSubmitInquiry={handleSubmitInquiry} />}

      <Footer route={route} onNavigate={navigate} />
      <FloatingContact />
    </div>
    </LanguageProvider>
  );
}

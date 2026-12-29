import type { AppRoute } from '../types/diagnostics';
import { BrandLogo } from './BrandLogo';
import { useLanguage } from '../i18n/LanguageContext';

interface FooterProps {
  route: AppRoute;
  onNavigate: (route: AppRoute) => void;
}

export function Footer({ route, onNavigate }: FooterProps) {
  const { t } = useLanguage();
  const fullFooter = route === 'home' || route === 'tests' || route === 'rates';

  if (!fullFooter) {
    return (
      <footer className="bg-light-surface-container-low border-t border-light-outline-variant mt-auto no-print">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-light-on-surface-variant">
          <span>© 2026 Aurelia Diagnostics Pvt. Ltd. · 100 Feet Road, Indiranagar, Bengaluru</span>
          <span className="tabular-nums">
            {route === 'reports'
              ? 'Report Desk: +91 80 4560 9120'
              : route === 'about'
              ? 'Lab Desk: +91 80 4560 9120'
              : 'Toll-Free Dispatch: 1800-102-8490'}
          </span>
        </div>
      </footer>
    );
  }

  return (
    <footer className="bg-light-surface-container-low border-t border-light-outline-variant mt-auto no-print">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="flex flex-col gap-3">
          <BrandLogo subtitle="Clinical Reference Lab" />
          <p className="text-[13px] leading-5 text-light-on-surface-variant">
            {t.footer.desc}
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="font-label text-[14px] font-semibold text-light-on-surface">
            {t.footer.servicesTitle}
          </h3>
          <ul className="flex flex-col gap-2 text-[13px] text-light-on-surface-variant">
            <li>
              <button
                type="button"
                onClick={() => onNavigate('tests')}
                className="hover:text-light-primary transition-colors"
              >
                {t.footer.bloodTests}
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('rates')}
                className="hover:text-light-primary transition-colors"
              >
                {t.footer.rateList}
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('tests')}
                className="hover:text-light-primary transition-colors"
              >
                {t.footer.swasthya}
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('book')}
                className="hover:text-light-primary transition-colors"
              >
                {t.footer.freeHome}
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('reports')}
                className="hover:text-light-primary transition-colors"
              >
                {t.footer.onlineReports}
              </button>
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="font-label text-[14px] font-semibold text-light-on-surface">
            {t.footer.centreTitle}
          </h3>
          <p className="text-[13px] leading-5 text-light-on-surface-variant">
            740, 100 Feet Road, Indiranagar
            <br />
            Bengaluru, Karnataka 560038
          </p>
          <p className="text-[13px] leading-5 text-light-on-surface-variant tabular-nums">
            Mon–Sat: 6:00 AM – 8:30 PM
            <br />
            Sun: 6:30 AM – 2:30 PM
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="font-label text-[14px] font-semibold text-light-on-surface">
            {t.footer.supportTitle}
          </h3>
          <p className="text-[13px] leading-5 text-light-on-surface-variant tabular-nums">
            Toll-Free: 1800-102-8490
            <br />
            Lab Desk: +91 80 4560 9120
            <br />
            Email: care@aureliadiagnostics.in
          </p>
          <button
            type="button"
            onClick={() => onNavigate('admin')}
            className="self-start text-[12px] font-label font-semibold text-light-primary hover:underline mt-1"
          >
            {t.footer.openConsole}
          </button>
        </div>
      </div>
      <div className="border-t border-light-outline-variant py-4 px-4 md:px-8 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-[13px] text-light-on-surface-variant">
        <span>{t.footer.copyright}</span>
        <span className="font-mono text-[12px]">NABL MC-5482 · ICMR #KA-0942 · Sec 80D Eligible</span>
      </div>
    </footer>
  );
}

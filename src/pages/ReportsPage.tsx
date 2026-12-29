import { useState } from 'react';
import {
  AlertCircle,
  Download,
  Hourglass,
  Lock,
  Printer,
  ShieldCheck,
} from 'lucide-react';
import type { BiomarkerFlag, DiagnosticReport } from '../types/diagnostics';

interface ReportsPageProps {
  reports: DiagnosticReport[];
}

function getFlagStyle(flag: BiomarkerFlag): string {
  switch (flag) {
    case 'Normal':
      return 'bg-success-container text-on-success-container';
    case 'Borderline Low':
      return 'bg-warning-container text-on-warning-container';
    case 'Elevated':
    case 'Critical':
      return 'bg-light-error-container text-light-on-error-container';
  }
}

function downloadReportFile(report: DiagnosticReport) {
  const rows = report.biomarkers
    .map(
      (b) =>
        `<tr>
          <td style="padding:10px;border-bottom:1px solid #C1C7D0;font-weight:600">${b.name}</td>
          <td style="padding:10px;border-bottom:1px solid #C1C7D0;font-family:monospace">${b.result} ${b.unit}</td>
          <td style="padding:10px;border-bottom:1px solid #C1C7D0;color:#41474F">${b.referenceRange}</td>
          <td style="padding:10px;border-bottom:1px solid #C1C7D0;font-weight:600">${b.flag}</td>
        </tr>`,
    )
    .join('');

  const html = `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>${report.id} — Aurelia Diagnostics Report</title></head>
<body style="font-family:system-ui,sans-serif;max-width:780px;margin:40px auto;padding:24px;color:#191C1E">
  <div style="border-bottom:2px solid #004269;padding-bottom:16px;margin-bottom:24px">
    <h1 style="margin:0;color:#004269;font-size:24px">Aurelia Diagnostics Pvt. Ltd.</h1>
    <p style="margin:4px 0 0;color:#41474F;font-size:13px">NABL MC-5482 (ISO 15189:2022) · ICMR #KA-0942 · 740, 100 Feet Road, Indiranagar, Bengaluru 560038</p>
  </div>
  <h2 style="margin:0 0 8px;font-size:20px">${report.panelName}</h2>
  <p style="margin:0 0 20px;font-size:14px;color:#41474F">
    <strong>Report ID:</strong> ${report.id} &nbsp;|&nbsp;
    <strong>Patient:</strong> ${report.patientName} &nbsp;|&nbsp;
    <strong>DOB:</strong> ${report.dob}<br/>
    <strong>Collected:</strong> ${report.collectedDate} &nbsp;|&nbsp;
    <strong>Reviewed By:</strong> ${report.reviewedBy} &nbsp;|&nbsp;
    <strong>Status:</strong> ${report.status}
  </p>
  <table style="width:100%;border-collapse:collapse;font-size:14px;margin-bottom:24px">
    <thead>
      <tr style="background:#F2F4F6;text-align:left">
        <th style="padding:10px;border-bottom:1px solid #C1C7D0">Biomarker</th>
        <th style="padding:10px;border-bottom:1px solid #C1C7D0">Result</th>
        <th style="padding:10px;border-bottom:1px solid #C1C7D0">Reference Range</th>
        <th style="padding:10px;border-bottom:1px solid #C1C7D0">Flag</th>
      </tr>
    </thead>
    <tbody>${rows}</tbody>
  </table>
  ${
    report.clinicalNotes
      ? `<div style="background:#F7F9FB;border:1px solid #C1C7D0;border-radius:8px;padding:14px;font-size:13px">
          <strong>Pathologist Notes:</strong> ${report.clinicalNotes}
        </div>`
      : ''
  }
</body></html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `Aurelia-Report-${report.id}.html`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

export function ReportsPage({ reports }: ReportsPageProps) {
  const [reportIdInput, setReportIdInput] = useState('AUR-2026-88412');
  const [dobInput, setDobInput] = useState('1988-04-14');
  const [phoneLast4, setPhoneLast4] = useState('1284');
  const [formatError, setFormatError] = useState<string | null>(null);
  const [activeReportId, setActiveReportId] = useState<string>(reports[0]?.id || 'AUR-2026-88412');
  const [showSkeleton, setShowSkeleton] = useState(false);

  const activeReport = reports.find((r) => r.id === activeReportId) || reports[0];
  const verifiedReports = reports.filter((r) => r.status === 'Verified');

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = reportIdInput.trim().toUpperCase();
    if (!/^AUR-\d{4}-\d{5}$/.test(cleaned)) {
      setFormatError('Format must match AUR-YYYY-NNNNN');
      return;
    }
    const found = reports.find((r) => r.id.toUpperCase() === cleaned);
    if (!found) {
      setFormatError(`No report found matching ${cleaned}. Select a previous report below or check your ID.`);
      return;
    }
    if (dobInput && found.dob !== dobInput) {
      setFormatError('Date of birth does not match the record on file for this Report ID.');
      return;
    }
    if (phoneLast4 && found.phoneLast4 !== phoneLast4.trim()) {
      setFormatError('Last 4 digits of registered phone do not match this Report ID.');
      return;
    }
    setFormatError(null);
    setActiveReportId(found.id);
  };

  const selectPreviousReport = (report: DiagnosticReport) => {
    setActiveReportId(report.id);
    setReportIdInput(report.id);
    setDobInput(report.dob);
    setPhoneLast4(report.phoneLast4);
    setFormatError(null);
  };

  return (
    <main className="flex-1 bg-light-surface">
      <div className="max-w-7xl w-full mx-auto px-4 md:px-8 py-10 flex flex-col gap-10">
        {/* Portal Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-light-outline-variant pb-6">
          <div>
            <h1 className="font-headline text-[28px] leading-[36px] md:text-[36px] md:leading-[44px] tracking-[-0.5px] font-semibold text-light-on-surface">
              Digital Pathology Reports
            </h1>
            <p className="text-[15px] text-light-on-surface-variant mt-1">
              Verify your Report ID and Date of Birth to view clinical biomarker results and
              download signed reports.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 font-label text-[12px] font-semibold text-light-secondary shrink-0">
            <Lock className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>DPDP Encrypted · WhatsApp Synced</span>
          </div>
        </div>

        {/* Verification Form + Active Report Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Report Verification Card */}
          <section className="lg:col-span-4 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 flex flex-col gap-5 no-print">
            <h2 className="font-headline text-[22px] font-semibold text-light-on-surface">
              Access Report
            </h2>
            <form onSubmit={handleVerify} className="flex flex-col gap-4" noValidate>
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[12px] font-semibold text-light-on-surface">
                  Report ID <span className="text-light-error">*</span>
                </span>
                <input
                  type="text"
                  value={reportIdInput}
                  onChange={(e) => {
                    setReportIdInput(e.target.value);
                    if (formatError) setFormatError(null);
                  }}
                  placeholder="AUR-2026-XXXXX"
                  className={`w-full px-3.5 py-2.5 rounded-lg border bg-light-surface-container-lowest font-mono text-[13px] text-light-on-surface focus:outline-none focus:ring-1 ${
                    formatError
                      ? 'border-light-error focus:border-light-error focus:ring-light-error'
                      : 'border-light-outline-variant focus:border-light-primary focus:ring-light-primary'
                  }`}
                />
                {formatError && (
                  <span
                    role="alert"
                    className="text-[12px] text-light-error flex items-start gap-1.5 leading-4"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{formatError}</span>
                  </span>
                )}
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[12px] font-semibold text-light-on-surface">
                  Patient Date of Birth <span className="text-light-error">*</span>
                </span>
                <input
                  type="date"
                  value={dobInput}
                  onChange={(e) => setDobInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-[15px] text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[12px] font-semibold text-light-on-surface">
                  Registered Mobile (Last 4 Digits)
                </span>
                <input
                  type="text"
                  maxLength={4}
                  value={phoneLast4}
                  onChange={(e) => setPhoneLast4(e.target.value.replace(/\D/g, ''))}
                  inputMode="numeric"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest font-mono text-[13px] text-light-on-surface tabular-nums focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </label>

              <button
                type="submit"
                className="w-full mt-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-light-primary text-light-on-primary font-label text-[14px] font-semibold hover:bg-light-primary-container transition-colors"
              >
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>Verify &amp; Open Report</span>
              </button>
            </form>
          </section>

          {/* Right: Verified Report Preview & Biomarker Table */}
          {activeReport && (
            <section className="lg:col-span-8 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 flex flex-col gap-6">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-light-outline-variant pb-4">
                <div className="flex flex-col gap-1.5">
                  <div className="flex flex-wrap items-center gap-2.5 text-[12px]">
                    <span className="font-mono font-medium text-light-primary tabular-nums">
                      {activeReport.id}
                    </span>
                    <span aria-hidden="true" className="text-light-outline">
                      ·
                    </span>
                    <span
                      className={`font-label font-semibold ${
                        activeReport.status === 'Verified'
                          ? 'text-on-success-container'
                          : 'text-on-warning-container'
                      }`}
                    >
                      {activeReport.status === 'Verified' ? 'Pathologist Signed' : 'Pending Sign-Off'}
                    </span>
                  </div>
                  <h2 className="font-headline text-[22px] font-semibold text-light-on-surface">
                    {activeReport.panelName} — {activeReport.patientName}
                  </h2>
                  <p className="text-[13px] text-light-on-surface-variant tabular-nums">
                    Collected: {activeReport.collectedDate} · Reviewed by {activeReport.reviewedBy}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0 no-print">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-light-outline-variant text-light-on-surface font-label text-[13px] font-semibold hover:bg-light-surface-container-low transition-colors whitespace-nowrap"
                  >
                    <Printer className="w-4 h-4" aria-hidden="true" />
                    <span>Print</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => downloadReportFile(activeReport)}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-light-secondary text-light-on-secondary font-label text-[14px] font-semibold hover:opacity-95 transition-opacity whitespace-nowrap"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>Download Report</span>
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto border border-light-outline-variant rounded-lg">
                <table className="w-full text-left border-collapse min-w-[540px]">
                  <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
                    <tr>
                      <th
                        scope="col"
                        className="px-4 py-3 font-label text-[12px] font-semibold text-light-on-surface-variant"
                      >
                        Biomarker
                      </th>
                      <th
                        scope="col"
                        className="px-4 py-3 font-label text-[12px] font-semibold text-light-on-surface-variant"
                      >
                        Result
                      </th>
                      <th
                        scope="col"
                        className="px-4 py-3 font-label text-[12px] font-semibold text-light-on-surface-variant"
                      >
                        Reference Range
                      </th>
                      <th
                        scope="col"
                        className="px-4 py-3 font-label text-[12px] font-semibold text-light-on-surface-variant"
                      >
                        Flag
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-outline-variant text-[14px]">
                    {activeReport.biomarkers.map((bio) => (
                      <tr key={bio.name} className="hover:bg-light-surface/60 transition-colors">
                        <td className="px-4 py-3 font-label font-semibold text-light-on-surface">
                          {bio.name}
                        </td>
                        <td
                          className={`px-4 py-3 font-mono text-[13px] tabular-nums ${
                            bio.flag === 'Borderline Low'
                              ? 'text-warning font-semibold'
                              : bio.flag === 'Elevated' || bio.flag === 'Critical'
                              ? 'text-light-error font-semibold'
                              : 'text-light-on-surface'
                          }`}
                        >
                          {bio.result} {bio.unit}
                        </td>
                        <td className="px-4 py-3 text-light-on-surface-variant tabular-nums">
                          {bio.referenceRange}
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`inline-block px-2.5 py-0.5 rounded-full font-label text-[12px] font-semibold whitespace-nowrap ${getFlagStyle(
                              bio.flag,
                            )}`}
                          >
                            {bio.flag}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {activeReport.clinicalNotes && (
                <div className="p-4 rounded-lg bg-light-surface border border-light-outline-variant text-[13px] leading-5 text-light-on-surface-variant">
                  <span className="font-label font-semibold text-light-on-surface">
                    Pathologist Commentary:{' '}
                  </span>
                  {activeReport.clinicalNotes}
                </div>
              )}
            </section>
          )}
        </div>

        {/* Previous Reports Table */}
        <section className="flex flex-col gap-4 no-print">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-headline text-[24px] md:text-[28px] font-semibold text-light-on-surface">
              Previous Diagnostic Reports
            </h2>
            <button
              type="button"
              onClick={() => setShowSkeleton((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest font-label text-[12px] font-semibold text-light-on-surface-variant hover:border-light-primary transition-colors"
            >
              <Hourglass className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{showSkeleton ? 'Show Loaded Reports' : 'Preview Loading State'}</span>
            </button>
          </div>

          {showSkeleton ? (
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 flex flex-col gap-4 animate-pulse">
              <div className="h-5 w-full rounded bg-light-surface-container-high" />
              <div className="h-5 w-full rounded bg-light-surface-container" />
              <div className="h-5 w-full rounded bg-light-surface-container" />
            </div>
          ) : (
            <div className="w-full overflow-x-auto bg-light-surface-container-lowest border border-light-outline-variant rounded-xl">
              <table className="w-full text-left border-collapse min-w-[640px]">
                <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
                  <tr>
                    <th
                      scope="col"
                      className="px-5 py-3.5 font-label text-[12px] font-semibold text-light-on-surface-variant"
                    >
                      Report ID
                    </th>
                    <th
                      scope="col"
                      className="px-5 py-3.5 font-label text-[12px] font-semibold text-light-on-surface-variant"
                    >
                      Test / Package
                    </th>
                    <th
                      scope="col"
                      className="px-5 py-3.5 font-label text-[12px] font-semibold text-light-on-surface-variant"
                    >
                      Date
                    </th>
                    <th
                      scope="col"
                      className="px-5 py-3.5 font-label text-[12px] font-semibold text-light-on-surface-variant"
                    >
                      Status
                    </th>
                    <th
                      scope="col"
                      className="px-5 py-3.5 font-label text-[12px] font-semibold text-light-on-surface-variant text-right"
                    >
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline-variant text-[15px]">
                  {verifiedReports.map((report) => {
                    const selected = activeReport?.id === report.id;
                    return (
                      <tr
                        key={report.id}
                        className={`transition-colors ${
                          selected ? 'bg-light-surface' : 'hover:bg-light-surface/60'
                        }`}
                      >
                        <td className="px-5 py-4 font-mono text-[13px] text-light-primary tabular-nums">
                          <button
                            type="button"
                            onClick={() => selectPreviousReport(report)}
                            className="hover:underline"
                          >
                            {report.id}
                          </button>
                        </td>
                        <td className="px-5 py-4 text-light-on-surface">
                          <button
                            type="button"
                            onClick={() => selectPreviousReport(report)}
                            className="hover:text-light-primary text-left"
                          >
                            {report.panelName}
                          </button>
                        </td>
                        <td className="px-5 py-4 text-light-on-surface-variant tabular-nums">
                          {report.collectedDate}
                        </td>
                        <td className="px-5 py-4">
                          <span className="inline-block px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-[12px] font-semibold">
                            {report.status}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => downloadReportFile(report)}
                            className="font-label text-[12px] font-semibold text-light-primary hover:underline"
                          >
                            Download Report
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

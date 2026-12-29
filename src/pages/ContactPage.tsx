import { useState } from 'react';
import { AlertCircle, CheckCircle2, Home } from 'lucide-react';
import type { ContactInquiry } from '../types/diagnostics';

interface ContactPageProps {
  onSubmitInquiry: (inquiry: ContactInquiry) => void;
}

const INQUIRY_TYPES = [
  'Home Sample Collection Dispatch',
  'Report Clarification / Pathologist Call',
  'Corporate & Preventive Health Screening',
  'Physician Account & EMR Integration',
];

export function ContactPage({ onSubmitInquiry }: ContactPageProps) {
  const [name, setName] = useState('');
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [inquiryType, setInquiryType] = useState(INQUIRY_TYPES[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !emailOrPhone.trim() || !message.trim()) {
      setSubmitted(false);
      setError(true);
      return;
    }

    const inquiry: ContactInquiry = {
      id: `INQ-${Math.floor(9100 + Math.random() * 800)}`,
      name: name.trim(),
      emailOrPhone: emailOrPhone.trim(),
      inquiryType,
      message: message.trim(),
      submittedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      status: 'New',
    };

    onSubmitInquiry(inquiry);
    setError(false);
    setSubmitted(true);
    setName('');
    setEmailOrPhone('');
    setMessage('');
  };

  return (
    <main className="flex-1 bg-light-surface">
      <div className="max-w-7xl w-full mx-auto px-4 md:px-8 py-10 flex flex-col gap-10">
        <div>
          <h1 className="font-headline text-[28px] leading-[36px] md:text-[36px] md:leading-[44px] tracking-[-0.5px] font-semibold text-light-on-surface">
            Contact &amp; Collection Centres
          </h1>
          <p className="text-[15px] text-light-on-surface-variant mt-1">
            Reach our phlebotomy dispatch desk, physician liaison team, or visit our main diagnostic
            centre.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Form */}
          <section className="lg:col-span-6 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 md:p-8 flex flex-col gap-5">
            <h2 className="font-headline text-[22px] font-semibold text-light-on-surface">
              Send an Inquiry
            </h2>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[12px] font-semibold text-light-on-surface">
                    Full Name <span className="text-light-error">*</span>
                  </span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-[15px] focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[12px] font-semibold text-light-on-surface">
                    Phone or Email <span className="text-light-error">*</span>
                  </span>
                  <input
                    type="text"
                    value={emailOrPhone}
                    onChange={(e) => setEmailOrPhone(e.target.value)}
                    placeholder="you@example.org"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-[15px] focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[12px] font-semibold text-light-on-surface">
                  Inquiry Type
                </span>
                <select
                  value={inquiryType}
                  onChange={(e) => setInquiryType(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-[15px] focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                >
                  {INQUIRY_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[12px] font-semibold text-light-on-surface">
                  Message <span className="text-light-error">*</span>
                </span>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Include your Report ID or preferred pickup neighborhood if applicable..."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-[15px] focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </label>

              {error && (
                <div
                  role="alert"
                  className="p-3 rounded-lg bg-light-error-container text-light-on-error-container text-[13px] flex items-center gap-2"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Please complete your name, phone or email, and message before submitting.</span>
                </div>
              )}

              {submitted && (
                <div
                  role="status"
                  className="p-3 rounded-lg bg-success-container text-on-success-container text-[13px] flex items-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    Inquiry received. Our patient coordination desk will reply within 2 business
                    hours.
                  </span>
                </div>
              )}

              <button
                type="submit"
                className="self-start px-6 py-2.5 rounded-lg bg-light-primary text-light-on-primary font-label text-[14px] font-semibold hover:bg-light-primary-container transition-colors"
              >
                Send Message
              </button>
            </form>
          </section>

          {/* Location Map, Business Hours & Home Collection Info */}
          <section className="lg:col-span-6 flex flex-col gap-6">
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl overflow-hidden">
              <div className="relative h-56 bg-light-surface-container-low border-b border-light-outline-variant flex items-center justify-center">
                <svg
                  viewBox="0 0 600 240"
                  className="w-full h-full"
                  aria-label="Map showing Aurelia Diagnostics at 740, 100 Feet Road, Indiranagar, Bengaluru"
                >
                  <rect width="600" height="240" fill="#EFF1F3" />
                  <path
                    d="M0 90 H600 M0 175 H600 M140 0 V240 M360 0 V240 M490 0 V240"
                    stroke="#DDE3EC"
                    strokeWidth="10"
                  />
                  <path d="M0 130 L600 110" stroke="#C1C7D0" strokeWidth="6" />
                  <text x="16" y="82" fill="#717880" fontSize="10" fontFamily="sans-serif">
                    CMH Road
                  </text>
                  <text x="368" y="24" fill="#717880" fontSize="10" fontFamily="sans-serif">
                    100 Feet Road
                  </text>
                  <rect
                    x="240"
                    y="65"
                    width="95"
                    height="55"
                    rx="6"
                    fill="#FFFFFF"
                    stroke="#004269"
                    strokeWidth="2"
                  />
                  <circle cx="288" cy="92" r="9" fill="#004269" />
                  <circle cx="288" cy="92" r="4" fill="#86F2E4" />
                </svg>
                <div className="absolute bottom-3 left-3 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg px-3 py-1.5 shadow-sm">
                  <span className="font-label text-[12px] font-semibold text-light-primary">
                    740, 100 Feet Road, Indiranagar, Bengaluru
                  </span>
                </div>
              </div>
              <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-headline text-[18px] font-semibold text-light-on-surface mb-2">
                    Direct Lines
                  </h3>
                  <p className="text-[13px] leading-6 text-light-on-surface-variant tabular-nums">
                    Home Collection: 1800-102-8490
                    <br />
                    Main Lab Desk: +91 80 4560 9120
                    <br />
                    care@aureliadiagnostics.in
                  </p>
                </div>
                <div>
                  <h3 className="font-headline text-[18px] font-semibold text-light-on-surface mb-2">
                    Business Hours
                  </h3>
                  <p className="text-[13px] leading-6 text-light-on-surface-variant tabular-nums">
                    Mon – Sat: 6:00 AM – 8:30 PM
                    <br />
                    Sunday: 6:30 AM – 2:30 PM
                    <br />
                    Home Pickup: From 6:00 AM
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 flex items-start gap-4">
              <Home className="w-6 h-6 text-light-secondary shrink-0 mt-0.5" aria-hidden="true" />
              <div className="flex flex-col gap-1.5">
                <h3 className="font-headline text-[18px] font-semibold text-light-on-surface">
                  Bengaluru Home Sample Collection
                </h3>
                <p className="text-[13px] leading-5 text-light-on-surface-variant">
                  Covering Indiranagar, Koramangala, Whitefield, Jayanagar, HSR Layout, and Hebbal.
                  Same-morning dispatch available for bookings placed before 9:30 PM.
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

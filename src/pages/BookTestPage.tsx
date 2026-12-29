import { useMemo, useState } from 'react';
import {
  AlertCircle,
  Building2,
  CheckCircle2,
  Home,
  Info,
} from 'lucide-react';
import type {
  AppRoute,
  BookingChannel,
  BookingRecord,
  DiagnosticTest,
} from '../types/diagnostics';
import { BOOKING_ADDONS, formatINR } from '../data/seedData';

interface BookTestPageProps {
  tests: DiagnosticTest[];
  packages: DiagnosticTest[];
  selectedItemIds: string[];
  onToggleSelect: (id: string) => void;
  onCreateBooking: (booking: BookingRecord) => void;
  onNavigate: (route: AppRoute) => void;
}

const TIME_SLOTS = [
  '07:00 AM – 07:30 AM (Fasting Recommended)',
  '08:00 AM – 08:30 AM',
  '09:30 AM – 10:00 AM',
  '04:00 PM – 04:30 PM',
];

export function BookTestPage({
  tests,
  packages,
  selectedItemIds,
  onToggleSelect,
  onCreateBooking,
  onNavigate,
}: BookTestPageProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [patientName, setPatientName] = useState('Ananya Sharma');
  const [dob, setDob] = useState('1988-04-14');
  const [phone, setPhone] = useState('+91 98450 11284');
  const [email, setEmail] = useState('ananya.sharma@gmail.com');
  const [phoneError, setPhoneError] = useState(false);

  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [collectionType, setCollectionType] = useState<'home' | 'lab'>('home');
  const [date, setDate] = useState('2026-12-30');
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0]);
  const [address, setAddress] = useState('Flat 402, Sobha Meridian, 12th Main, Indiranagar, Bengaluru 560038');
  const [confirmedRef, setConfirmedRef] = useState('BK-44915');

  const catalogById = useMemo(() => {
    const map = new Map<string, DiagnosticTest>();
    [...packages, ...tests].forEach((item) => map.set(item.id, item));
    return map;
  }, [packages, tests]);

  const summaryItems = useMemo(() => {
    const items: { id: string; name: string; price: number }[] = [];
    selectedItemIds.forEach((id) => {
      const found = catalogById.get(id);
      if (found) items.push({ id: found.id, name: found.name, price: found.price });
    });
    selectedAddons.forEach((id) => {
      const addon = BOOKING_ADDONS.find((a) => a.id === id);
      if (addon) items.push({ id: addon.id, name: addon.name, price: addon.price });
    });
    return items;
  }, [catalogById, selectedItemIds, selectedAddons]);

  const subtotal = summaryItems.reduce((sum, item) => sum + item.price, 0);
  const pickupFee = collectionType === 'home' && subtotal > 0 && subtotal < 999 ? 150 : 0;
  const totalPayable = subtotal + pickupFee;

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const goToStep = (target: 1 | 2 | 3 | 4) => {
    if (step === 1 && target >= 2) {
      const digits = phone.replace(/\D/g, '');
      if (digits.length < 10 || !patientName.trim()) {
        setPhoneError(digits.length < 10);
        return;
      }
      setPhoneError(false);
    }
    setStep(target);
  };

  const handleConfirm = () => {
    const nextNum = Math.floor(45000 + Math.random() * 4900);
    const bookingId = `BK-${nextNum}`;
    const channel: BookingChannel = collectionType === 'home' ? 'Home Pickup' : 'Lab Walk-In';

    const record: BookingRecord = {
      id: bookingId,
      patientName: patientName.trim() || 'Patient',
      dob,
      phone: phone.trim(),
      email: email.trim(),
      items:
        summaryItems.length > 0
          ? summaryItems.map(({ name, price }) => ({ name, price }))
          : [{ name: 'Aurelia Full Body Wellness', price: 2999 }],
      totalAmount: summaryItems.length > 0 ? totalPayable : 2999,
      channel,
      date,
      timeSlot: timeSlot.split(' (')[0],
      address: collectionType === 'home' ? address : '740, 100 Feet Road, Indiranagar, Bengaluru 560038',
      status: collectionType === 'home' ? 'Scheduled' : 'In Analyzer',
      createdAt: new Date().toISOString().slice(0, 10),
      phlebotomist: collectionType === 'home' ? 'Unassigned' : undefined,
    };

    onCreateBooking(record);
    setConfirmedRef(bookingId);
    setStep(4);
  };

  const STEPS: { num: 1 | 2 | 3 | 4; label: string }[] = [
    { num: 1, label: 'Patient Details' },
    { num: 2, label: 'Test Selection' },
    { num: 3, label: 'Visit & Time' },
    { num: 4, label: 'Confirmation' },
  ];

  return (
    <main className="flex-1 bg-light-surface">
      <div className="max-w-6xl w-full mx-auto px-4 md:px-8 py-10 flex flex-col gap-8">
        <div className="flex flex-col gap-6">
          <div>
            <h1 className="font-headline text-[28px] leading-[36px] md:text-[36px] md:leading-[44px] tracking-[-0.5px] font-semibold text-light-on-surface">
              Schedule Diagnostic Appointment
            </h1>
            <p className="text-[15px] text-light-on-surface-variant mt-1">
              Complete patient details, confirm selected assays, and choose home collection or
              laboratory visit.
            </p>
          </div>

          <ol className="grid grid-cols-2 md:grid-cols-4 gap-3" aria-label="Booking steps">
            {STEPS.map((s) => {
              const active = step === s.num;
              const completed = step > s.num;
              return (
                <li key={s.num}>
                  <button
                    type="button"
                    onClick={() => goToStep(s.num)}
                    className={`w-full text-left p-3.5 rounded-xl bg-light-surface-container-lowest flex items-center gap-3 transition-colors ${
                      active
                        ? 'border-2 border-light-primary'
                        : 'border border-light-outline-variant hover:border-light-primary/60'
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-full font-label text-[12px] font-semibold flex items-center justify-center shrink-0 tabular-nums ${
                        active || completed
                          ? 'bg-light-primary text-light-on-primary'
                          : 'bg-light-surface-container text-light-on-surface-variant'
                      }`}
                    >
                      {s.num}
                    </span>
                    <span
                      className={`font-label text-[13px] font-semibold truncate ${
                        active ? 'text-light-on-surface' : 'text-light-on-surface-variant'
                      }`}
                    >
                      {s.label}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Interactive Step Panels */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            {step === 1 && (
              <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 md:p-8 flex flex-col gap-6">
                <div className="flex items-center justify-between border-b border-light-outline-variant pb-4">
                  <div>
                    <h2 className="font-headline text-[22px] font-semibold text-light-on-surface">
                      Patient Information
                    </h2>
                    <p className="text-[13px] text-light-on-surface-variant">
                      Details should match your Aadhaar / Govt ID for verified clinical reporting and Section 80D tax receipt.
                    </p>
                  </div>
                  <span className="font-label text-[12px] font-semibold text-light-on-surface-variant">
                    Step 1 of 4
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-[12px] font-semibold text-light-on-surface">
                      Full Legal Name <span className="text-light-error">*</span>
                    </span>
                    <input
                      type="text"
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      required
                      className="w-full px-3.5 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface text-[15px] focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-[12px] font-semibold text-light-on-surface">
                      Date of Birth <span className="text-light-error">*</span>
                    </span>
                    <input
                      type="date"
                      value={dob}
                      onChange={(e) => setDob(e.target.value)}
                      required
                      className="w-full px-3.5 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface text-[15px] focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-[12px] font-semibold text-light-on-surface">
                      Mobile Phone <span className="text-light-error">*</span>
                    </span>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (phoneError) setPhoneError(false);
                      }}
                      aria-invalid={phoneError}
                      className={`w-full px-3.5 py-2.5 rounded-lg border bg-light-surface-container-lowest text-light-on-surface text-[15px] tabular-nums focus:outline-none focus:ring-1 ${
                        phoneError
                          ? 'border-light-error focus:border-light-error focus:ring-light-error'
                          : 'border-light-outline-variant focus:border-light-primary focus:ring-light-primary'
                      }`}
                    />
                    {phoneError && (
                      <span
                        role="alert"
                        className="text-[12px] text-light-error flex items-center gap-1"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        Enter a valid 10-digit Indian mobile number for WhatsApp &amp; SMS report alerts.
                      </span>
                    )}
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-[12px] font-semibold text-light-on-surface">
                      Email for Digital Report <span className="text-light-error">*</span>
                    </span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface text-[15px] focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                    />
                  </label>
                </div>

                <div className="flex items-center justify-end gap-3 pt-4 border-t border-light-outline-variant">
                  <button
                    type="button"
                    onClick={() => goToStep(2)}
                    className="px-6 py-2.5 rounded-lg bg-light-primary text-light-on-primary font-label text-[14px] font-semibold hover:bg-light-primary-container transition-colors"
                  >
                    Continue to Test Selection
                  </button>
                </div>
              </section>
            )}

            {step === 2 && (
              <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 md:p-8 flex flex-col gap-6">
                <div className="flex items-center justify-between border-b border-light-outline-variant pb-4">
                  <div>
                    <h2 className="font-headline text-[22px] font-semibold text-light-on-surface">
                      Select Tests &amp; Packages
                    </h2>
                    <p className="text-[13px] text-light-on-surface-variant">
                      Check any additional assays to include in this appointment.
                    </p>
                  </div>
                  <span className="font-label text-[12px] font-semibold text-light-on-surface-variant">
                    Step 2 of 4
                  </span>
                </div>

                <div className="flex flex-col gap-3">
                  {packages.map((pkg) => {
                    const checked = selectedItemIds.includes(pkg.id);
                    return (
                      <label
                        key={pkg.id}
                        className={`flex items-center justify-between gap-4 p-4 rounded-xl border cursor-pointer transition-colors ${
                          checked
                            ? 'border-light-primary bg-light-surface'
                            : 'border-light-outline-variant bg-light-surface-container-lowest hover:border-light-primary/60'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => onToggleSelect(pkg.id)}
                            className="rounded accent-light-primary w-4 h-4 shrink-0"
                          />
                          <div>
                            <span className="block font-headline text-[16px] font-semibold text-light-on-surface">
                              {pkg.name}
                            </span>
                            <span className="text-[13px] text-light-on-surface-variant">
                              {pkg.biomarkerCount} Biomarkers · {pkg.fastingLabel} · Report in{' '}
                              {pkg.turnaround}
                            </span>
                          </div>
                        </div>
                        <span className="font-headline text-[18px] font-semibold text-light-primary tabular-nums shrink-0">
                          {formatINR(pkg.price)}
                        </span>
                      </label>
                    );
                  })}

                  <p className="font-label text-[12px] font-semibold text-light-on-surface-variant pt-2">
                    Popular Add-On Assays
                  </p>
                  {BOOKING_ADDONS.filter((addon) => {
                    if (addon.id === 'addon-b12' && selectedItemIds.includes('test-b12')) {
                      return false;
                    }
                    if (addon.id === 'addon-ferritin' && selectedItemIds.includes('test-ferritin')) {
                      return false;
                    }
                    return true;
                  }).map((addon) => {
                    const checked = selectedAddons.includes(addon.id);
                    return (
                      <label
                        key={addon.id}
                        className={`flex items-center justify-between gap-4 p-4 rounded-xl border cursor-pointer transition-colors ${
                          checked
                            ? 'border-light-primary bg-light-surface'
                            : 'border-light-outline-variant bg-light-surface-container-lowest hover:border-light-primary/60'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleAddon(addon.id)}
                            className="rounded accent-light-primary w-4 h-4 shrink-0"
                          />
                          <div>
                            <span className="block font-headline text-[16px] font-semibold text-light-on-surface">
                              {addon.name}
                            </span>
                            <span className="text-[13px] text-light-on-surface-variant">
                              {addon.subtitle}
                            </span>
                          </div>
                        </div>
                        <span className="font-headline text-[18px] font-semibold text-light-primary tabular-nums shrink-0">
                          {formatINR(addon.price)}
                        </span>
                      </label>
                    );
                  })}

                  {tests
                    .filter((t) => selectedItemIds.includes(t.id))
                    .map((test) => (
                      <label
                        key={test.id}
                        className="flex items-center justify-between gap-4 p-4 rounded-xl border border-light-primary bg-light-surface cursor-pointer"
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked
                            onChange={() => onToggleSelect(test.id)}
                            className="rounded accent-light-primary w-4 h-4 shrink-0"
                          />
                          <div>
                            <span className="block font-headline text-[16px] font-semibold text-light-on-surface">
                              {test.name}
                            </span>
                            <span className="text-[13px] text-light-on-surface-variant">
                              {test.code} · {test.fastingLabel} · Report in {test.turnaround}
                            </span>
                          </div>
                        </div>
                        <span className="font-headline text-[18px] font-semibold text-light-primary tabular-nums shrink-0">
                          {formatINR(test.price)}
                        </span>
                      </label>
                    ))}
                </div>

                <div className="flex items-center justify-between gap-3 pt-4 border-t border-light-outline-variant">
                  <button
                    type="button"
                    onClick={() => goToStep(1)}
                    className="px-5 py-2.5 rounded-lg border border-light-outline-variant font-label text-[14px] font-semibold text-light-on-surface hover:bg-light-surface-container-low transition-colors"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={() => goToStep(3)}
                    className="px-6 py-2.5 rounded-lg bg-light-primary text-light-on-primary font-label text-[14px] font-semibold hover:bg-light-primary-container transition-colors"
                  >
                    Continue to Schedule
                  </button>
                </div>
              </section>
            )}

            {step === 3 && (
              <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 md:p-8 flex flex-col gap-6">
                <div className="flex items-center justify-between border-b border-light-outline-variant pb-4">
                  <div>
                    <h2 className="font-headline text-[22px] font-semibold text-light-on-surface">
                      Collection Method &amp; Time Slot
                    </h2>
                    <p className="text-[13px] text-light-on-surface-variant">
                      Choose DMLT phlebotomist home pickup or walk-in at Indiranagar Reference Lab.
                    </p>
                  </div>
                  <span className="font-label text-[12px] font-semibold text-light-on-surface-variant">
                    Step 3 of 4
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label
                    className={`p-4 rounded-xl flex items-start gap-3 cursor-pointer transition-colors ${
                      collectionType === 'home'
                        ? 'border-2 border-light-primary bg-light-surface'
                        : 'border border-light-outline-variant bg-light-surface-container-lowest'
                    }`}
                  >
                    <input
                      type="radio"
                      name="collection-type"
                      checked={collectionType === 'home'}
                      onChange={() => setCollectionType('home')}
                      className="mt-1 accent-light-primary"
                    />
                    <div>
                      <span className="font-headline text-[16px] font-semibold text-light-on-surface flex items-center gap-1.5">
                        <Home className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />
                        <span>Home Sample Collection</span>
                      </span>
                      <span className="text-[13px] text-light-on-surface-variant block mt-1">
                        DMLT phlebotomist visits your home. Free over ₹999. Pay via UPI or cash.
                      </span>
                    </div>
                  </label>

                  <label
                    className={`p-4 rounded-xl flex items-start gap-3 cursor-pointer transition-colors ${
                      collectionType === 'lab'
                        ? 'border-2 border-light-primary bg-light-surface'
                        : 'border border-light-outline-variant bg-light-surface-container-lowest'
                    }`}
                  >
                    <input
                      type="radio"
                      name="collection-type"
                      checked={collectionType === 'lab'}
                      onChange={() => setCollectionType('lab')}
                      className="mt-1 accent-light-primary"
                    />
                    <div>
                      <span className="font-headline text-[16px] font-semibold text-light-on-surface flex items-center gap-1.5">
                        <Building2 className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
                        <span>Laboratory Centre Visit</span>
                      </span>
                      <span className="text-[13px] text-light-on-surface-variant block mt-1">
                        740, 100 Feet Road, Indiranagar. Priority senior citizen check-in.
                      </span>
                    </div>
                  </label>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-[12px] font-semibold text-light-on-surface">
                      Preferred Date
                    </span>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-[15px] focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-[12px] font-semibold text-light-on-surface">
                      Morning / Afternoon Slot
                    </span>
                    <select
                      value={timeSlot}
                      onChange={(e) => setTimeSlot(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-[15px] focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                {collectionType === 'home' && (
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-[12px] font-semibold text-light-on-surface">
                      Home Collection Address
                    </span>
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-[15px] focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                    />
                  </label>
                )}

                <div className="flex items-center justify-between gap-3 pt-4 border-t border-light-outline-variant">
                  <button
                    type="button"
                    onClick={() => goToStep(2)}
                    className="px-5 py-2.5 rounded-lg border border-light-outline-variant font-label text-[14px] font-semibold text-light-on-surface hover:bg-light-surface-container-low transition-colors"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={handleConfirm}
                    className="px-6 py-2.5 rounded-lg bg-light-primary text-light-on-primary font-label text-[14px] font-semibold hover:bg-light-primary-container transition-colors"
                  >
                    Confirm Appointment
                  </button>
                </div>
              </section>
            )}

            {step === 4 && (
              <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 md:p-8 flex flex-col gap-6">
                <div className="flex items-start gap-4 p-4 rounded-xl bg-success-container text-on-success-container">
                  <CheckCircle2 className="w-7 h-7 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h2 className="font-headline text-[22px] font-semibold">
                      Appointment Confirmed
                    </h2>
                    <p className="text-[15px] mt-0.5">
                      Your phlebotomist dispatch and barcode requisition have been scheduled for{' '}
                      {patientName}.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-5 rounded-xl bg-light-surface border border-light-outline-variant">
                  <div>
                    <span className="font-label text-[12px] font-semibold text-light-on-surface-variant block">
                      Booking Reference
                    </span>
                    <span className="font-mono text-[14px] font-medium text-light-primary tabular-nums">
                      {confirmedRef}
                    </span>
                  </div>
                  <div>
                    <span className="font-label text-[12px] font-semibold text-light-on-surface-variant block">
                      Collection Window
                    </span>
                    <span className="text-[15px] text-light-on-surface tabular-nums">
                      {date} · {timeSlot.split(' – ')[0]}
                    </span>
                  </div>
                  <div>
                    <span className="font-label text-[12px] font-semibold text-light-on-surface-variant block">
                      Preparation
                    </span>
                    <span className="text-[15px] text-light-on-surface">10-hr water-only fast</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="px-5 py-2.5 rounded-lg border border-light-outline-variant font-label text-[14px] font-semibold text-light-on-surface hover:bg-light-surface-container-low transition-colors"
                  >
                    Book Another Appointment
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('reports')}
                    className="px-5 py-2.5 rounded-lg bg-light-primary text-light-on-primary font-label text-[14px] font-semibold hover:bg-light-primary-container transition-colors"
                  >
                    Open Reports Portal
                  </button>
                </div>
              </section>
            )}
          </div>

          {/* Right Sticky Summary Rail */}
          <aside className="lg:col-span-4 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 flex flex-col gap-5 lg:sticky lg:top-24">
            <h2 className="font-headline text-[18px] font-semibold text-light-on-surface border-b border-light-outline-variant pb-3">
              Booking Summary
            </h2>

            <div className="flex flex-col gap-3 text-[15px]">
              {summaryItems.length === 0 ? (
                <p className="text-[13px] text-light-on-surface-variant">
                  No tests selected yet. Choose a panel or assay to calculate pricing.
                </p>
              ) : (
                summaryItems.map((item) => (
                  <div key={item.id} className="flex items-start justify-between gap-3">
                    <span className="text-light-on-surface leading-5">{item.name}</span>
                    <span className="font-label text-[14px] font-semibold text-light-on-surface tabular-nums shrink-0">
                      {formatINR(item.price)}
                    </span>
                  </div>
                ))
              )}
            </div>

            <div className="border-t border-light-outline-variant pt-4 flex flex-col gap-2 text-[13px]">
              <div className="flex justify-between text-light-on-surface-variant">
                <span>
                  {collectionType === 'home' ? 'Home Sample Collection' : 'Laboratory Centre Visit'}
                </span>
                <span
                  className={`font-label text-[12px] font-semibold tabular-nums ${
                    pickupFee === 0 ? 'text-light-secondary' : 'text-light-on-surface'
                  }`}
                >
                  {pickupFee === 0 ? 'Complimentary' : formatINR(pickupFee)}
                </span>
              </div>
              <div className="flex justify-between items-baseline pt-2 border-t border-light-outline-variant">
                <span className="font-headline text-[18px] font-semibold text-light-on-surface">
                  Total Payable
                </span>
                <span className="font-headline text-[28px] font-semibold text-light-primary tabular-nums">
                  {formatINR(totalPayable)}
                </span>
              </div>
            </div>

            <div className="p-3.5 rounded-lg bg-light-surface border border-light-outline-variant flex items-start gap-2.5 text-[13px] text-light-on-surface-variant">
              <Info className="w-4 h-4 text-light-secondary shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                Fasting begins 10 hrs before your morning draw. Pay via UPI, card, or cash on
                collection. Section 80D receipt included.
              </span>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

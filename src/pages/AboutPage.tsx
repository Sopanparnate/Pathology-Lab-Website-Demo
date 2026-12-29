import { Cpu, FlaskConical, Microscope } from 'lucide-react';
import { CLINICAL_IMAGES, PATHOLOGISTS } from '../data/seedData';
import { ImageWithFallback } from '../components/ImageWithFallback';

export function AboutPage() {
  return (
    <main className="flex-1 bg-light-background">
      {/* Editorial Introduction & Full-Width Infrastructure Photograph */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-12 lg:py-16 flex flex-col gap-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 flex flex-col gap-3">
            <span className="font-label text-[12px] font-semibold text-light-secondary">
              Established 2014 · Indiranagar Reference Centre, Bengaluru
            </span>
            <h1 className="font-headline text-[32px] leading-[40px] md:text-[48px] md:leading-[56px] tracking-[-0.75px] font-semibold text-light-on-surface text-balance">
              Built for analytical precision and clinician confidence.
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[17px] leading-[26px] text-light-on-surface-variant">
              Aurelia Diagnostics operates a 28,000 sq. ft. centralized clinical reference
              laboratory combining automated total-lab robotics with direct MD pathologist
              oversight.
            </p>
          </div>
        </div>

        <div className="rounded-2xl overflow-hidden border border-light-outline-variant bg-light-surface-container-low">
          <ImageWithFallback
            src={CLINICAL_IMAGES.labInfrastructure}
            alt="Aurelia Diagnostics automated clinical laboratory hall with modern analyzers"
            className="w-full h-72 md:h-[420px] object-cover"
            fallbackLabel="Aurelia Automated Reference Hall"
          />
        </div>
      </section>

      {/* Pathologist Leadership Profiles */}
      <section className="bg-light-surface py-12 lg:py-16 border-y border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <h2 className="font-headline text-[28px] md:text-[36px] tracking-[-0.5px] font-semibold text-light-on-surface">
              Pathology &amp; Medical Leadership
            </h2>
            <p className="text-[15px] text-light-on-surface-variant max-w-prose">
              Every diagnostic report is reviewed and signed off by our board-certified clinical
              pathology team.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {PATHOLOGISTS.map((doc) => (
              <article
                key={doc.name}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl overflow-hidden flex flex-col"
              >
                {doc.image ? (
                  <ImageWithFallback
                    src={doc.image}
                    alt={`${doc.name}, ${doc.role}`}
                    className="w-full h-64 object-cover object-top"
                    fallbackLabel={doc.name}
                  />
                ) : (
                  <div className="w-full h-64 bg-gradient-to-br from-light-primary to-light-secondary flex flex-col items-center justify-center gap-3 text-light-on-primary p-6">
                    <div className="w-20 h-20 rounded-full border-2 border-light-on-primary/40 bg-light-on-primary/10 flex items-center justify-center font-headline text-[28px] font-semibold tracking-tight">
                      {doc.initials}
                    </div>
                    <span className="font-mono text-[12px] tracking-wide text-light-on-primary/90">
                      {doc.credentials}
                    </span>
                  </div>
                )}
                <div className="p-6 flex flex-col gap-2 flex-1">
                  <span className="font-label text-[12px] font-semibold text-light-secondary">
                    {doc.role}
                  </span>
                  <h3 className="font-headline text-[22px] font-semibold text-light-on-surface">
                    {doc.name}
                  </h3>
                  <p className="text-[13px] leading-5 text-light-on-surface-variant">{doc.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Equipment & Quality Assurance */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-6 flex flex-col gap-4">
          <h2 className="font-headline text-[28px] font-semibold text-light-on-surface">
            Instrumentation &amp; Analytical Platforms
          </h2>
          <p className="text-[15px] text-light-on-surface-variant">
            Closed-tube barcoded automation eliminates manual transcription and ensures reproducible
            results.
          </p>
          <div className="flex flex-col gap-3 pt-2">
            <div className="p-4 rounded-xl border border-light-outline-variant bg-light-surface flex items-start gap-3">
              <Microscope className="w-6 h-6 text-light-primary shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="font-headline text-[18px] font-semibold text-light-on-surface">
                  Cobas 8000 Modular Analyzer
                </h3>
                <p className="text-[13px] text-light-on-surface-variant">
                  High-throughput clinical chemistry and electrochemiluminescence immunoassay
                  (ECLIA).
                </p>
              </div>
            </div>
            <div className="p-4 rounded-xl border border-light-outline-variant bg-light-surface flex items-start gap-3">
              <FlaskConical
                className="w-6 h-6 text-light-secondary shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <h3 className="font-headline text-[18px] font-semibold text-light-on-surface">
                  Sysmex XN-9100 Hematology Line
                </h3>
                <p className="text-[13px] text-light-on-surface-variant">
                  Fluorescent flow cytometry with automated digital cell morphology imaging.
                </p>
              </div>
            </div>
            <div className="p-4 rounded-xl border border-light-outline-variant bg-light-surface flex items-start gap-3">
              <Cpu
                className="w-6 h-6 text-light-primary shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <h3 className="font-headline text-[18px] font-semibold text-light-on-surface">
                  Bio-Rad D-100 HPLC System
                </h3>
                <p className="text-[13px] text-light-on-surface-variant">
                  NGSP-certified ion-exchange chromatography for interference-free HbA1c testing.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 bg-light-surface border border-light-outline-variant rounded-xl p-6 md:p-8 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-3">
            <h2 className="font-headline text-[28px] font-semibold text-light-on-surface">
              Quality Assurance Protocol
            </h2>
            <p className="text-[15px] leading-[23px] text-light-on-surface-variant">
              Every analytical run is bracketed by three-level internal quality controls (IQC) and
              audited monthly against NABL ISO 15189:2022 and international CAP Proficiency Testing
              benchmarks.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4">
              <span className="font-headline text-[28px] font-semibold text-light-primary tabular-nums">
                99.84%
              </span>
              <span className="block text-[13px] text-light-on-surface-variant mt-1">
                NABL EQAS Concordance
              </span>
            </div>
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4">
              <span className="font-headline text-[28px] font-semibold text-light-secondary tabular-nums">
                2–8 °C
              </span>
              <span className="block text-[13px] text-light-on-surface-variant mt-1">
                Monitored Sample Transit
              </span>
            </div>
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4">
              <span className="font-headline text-[28px] font-semibold text-light-primary tabular-nums">
                &lt; 0.02%
              </span>
              <span className="block text-[13px] text-light-on-surface-variant mt-1">
                Pre-Analytical Rejection
              </span>
            </div>
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4">
              <span className="font-headline text-[28px] font-semibold text-light-secondary tabular-nums">
                3x Daily
              </span>
              <span className="block text-[13px] text-light-on-surface-variant mt-1">
                Analyzer Calibration Checks
              </span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

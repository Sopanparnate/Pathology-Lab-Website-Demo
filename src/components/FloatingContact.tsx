import { MessageCircle, Phone } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

const PHONE_E164 = '+919067831928';
const WA_URL = 'https://wa.me/919067831928';

export function FloatingContact() {
  const { lang } = useLanguage();
  const callLabel = lang === 'hi' ? 'कॉल करें' : lang === 'mr' ? 'कॉल करा' : 'Call';
  const waLabel = lang === 'hi' ? 'WhatsApp' : lang === 'mr' ? 'WhatsApp' : 'WhatsApp';

  return (
    <div className="no-print fixed bottom-5 right-4 sm:right-6 z-40 flex flex-col gap-2.5 items-end">
      <a
        href={WA_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp at 9067831928"
        className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#15803D] text-white font-label text-[13px] font-semibold shadow-lg hover:bg-[#166534] transition-colors whitespace-nowrap"
      >
        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">{waLabel}</span>
      </a>
      <a
        href={`tel:${PHONE_E164}`}
        aria-label="Call 9067831928"
        className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-light-primary text-light-on-primary font-label text-[13px] font-semibold shadow-lg hover:bg-light-primary-container transition-colors whitespace-nowrap"
      >
        <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">{callLabel}</span>
      </a>
    </div>
  );
}

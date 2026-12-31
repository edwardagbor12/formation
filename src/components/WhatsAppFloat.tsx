import React from 'react';
import { MessageCircle } from 'lucide-react';
import { Lang, UI, buildWhatsAppUrl } from '../data/sociData';

interface WhatsAppFloatProps {
  lang: Lang;
  message: string;
}

export const WhatsAppFloat: React.FC<WhatsAppFloatProps> = ({ lang, message }) => {
  return (
    <a
      href={buildWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={UI.labels.whatsappTooltip[lang]}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2.5 h-12 px-4 rounded-full bg-[#15803D] hover:bg-[#166534] text-white shadow-lg transition-transform duration-150 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C]"
    >
      <MessageCircle className="w-5 h-5 shrink-0" />
      <span className="hidden sm:inline text-sm font-semibold whitespace-nowrap">
        WhatsApp
      </span>
    </a>
  );
};

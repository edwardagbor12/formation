import React from 'react';
import { Phone, MessageCircle, MapPin, Monitor, ExternalLink } from 'lucide-react';
import {
  Lang,
  MODULES,
  ModuleSlug,
  SOCI_CONTACT,
  LOCATIONS,
  buildWhatsAppUrl,
} from '../data/sociData';
import { SociLogo } from './SociLogo';

interface FooterProps {
  lang: Lang;
  onSelectModule: (slug: ModuleSlug) => void;
  onNavigateHome: (sectionId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  lang,
  onSelectModule,
  onNavigateHome,
}) => {
  const defaultWaMsg =
    lang === 'fr'
      ? 'Bonjour SOCI SARL, je souhaite obtenir des informations sur vos formations.'
      : 'Hello SOCI SARL, I would like information about your training programs.';

  return (
    <footer className="relative bg-[#071A32] text-white blueprint-grid-dark border-t border-white/10">
      {/* Subtle orange/blue engineering rule across top edge */}
      <div className="h-1 w-full bg-gradient-to-r from-[#EA580C] via-[#134E9E] to-[#0B2545]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <button
              type="button"
              onClick={() => onNavigateHome()}
              aria-label="SOCI SARL"
              className="inline-flex items-center cursor-pointer rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C]"
            >
              <SociLogo onDark className="h-16 sm:h-[72px]" />
            </button>
            <p className="mt-5 text-base font-medium text-[#FDBA74] leading-snug max-w-xs">
              {SOCI_CONTACT.slogan}
            </p>
            <p className="mt-3 text-sm text-[#B7CAE0] leading-relaxed max-w-sm">
              {SOCI_CONTACT.activities[lang]}
            </p>
            <p className="mt-3 text-xs font-mono text-[#9BB3CE]">
              NIU : {SOCI_CONTACT.niu}
            </p>
          </div>

          {/* Direct module links */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white mb-4">
              {lang === 'fr' ? 'Accès direct aux modules' : 'Direct module links'}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#C7D7EA]">
              {MODULES.map((mod) => (
                <li key={mod.id}>
                  <button
                    type="button"
                    onClick={() => onSelectModule(mod.id)}
                    className="group inline-flex items-baseline gap-2 hover:text-[#FDBA74] transition-colors text-left cursor-pointer"
                  >
                    <span className="font-mono text-xs text-[#F97316]">
                      {mod.index}
                    </span>
                    <span>{mod.title[lang]}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Centers */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white mb-4">
              {lang === 'fr' ? 'Nos centres & en ligne' : 'Centers & online'}
            </h3>
            <ul className="space-y-4 text-sm text-[#C7D7EA]">
              {LOCATIONS.map((loc) => (
                <li key={loc.id} className="flex items-start gap-2.5">
                  {loc.id === 'online' ? (
                    <Monitor className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" />
                  ) : (
                    <MapPin className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" />
                  )}
                  <div>
                    <span className="font-semibold text-white">{loc.title[lang]}</span>
                    <span className="block text-xs text-[#A7BDD6] mt-0.5 leading-relaxed">
                      {loc.address[lang]}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white mb-4">
              {lang === 'fr' ? 'Contact' : 'Contact'}
            </h3>
            <ul className="space-y-3 text-sm text-[#C7D7EA] tabular-nums">
              <li>
                <a
                  href={buildWhatsAppUrl(defaultWaMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#FDBA74] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#F97316] shrink-0" />
                  <span>{SOCI_CONTACT.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={SOCI_CONTACT.phoneHref}
                  className="inline-flex items-center gap-2 hover:text-[#FDBA74] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#F97316] shrink-0" />
                  <span>{SOCI_CONTACT.phoneDisplay}</span>
                </a>
              </li>
            </ul>

            <a
              href={SOCI_CONTACT.formUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#EA580C] hover:bg-[#C2410C] rounded-md transition-colors whitespace-nowrap"
            >
              <span>{lang === 'fr' ? 'S’inscrire' : 'Register'}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#9BB3CE]">
          <p>
            © {new Date().getFullYear()} SOCI SARL ·{' '}
            {lang === 'fr' ? 'Douala, Yaoundé & en ligne' : 'Douala, Yaoundé & online'}
          </p>
          <p>{SOCI_CONTACT.slogan}</p>
        </div>
      </div>
    </footer>
  );
};

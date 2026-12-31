import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Lang, SOCI_CONTACT, UI } from '../data/sociData';
import { SociLogo } from './SociLogo';

interface HeaderProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  onNavigateHome: (sectionId?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  onChangeLang,
  onNavigateHome,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { id: 'modules', label: UI.nav.programs[lang] },
    { id: 'schedule', label: lang === 'fr' ? 'Horaires' : 'Schedule' },
    { id: 'gallery', label: UI.nav.gallery[lang] },
    { id: 'pricing', label: lang === 'fr' ? 'Tarifs' : 'Pricing' },
    { id: 'faq', label: UI.nav.faq[lang] },
  ];

  const handleNavClick = (sectionId?: string) => {
    setMobileOpen(false);
    onNavigateHome(sectionId);
  };

  return (
    <header
      className={`sticky top-0 z-40 h-16 transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-white/98 backdrop-blur-md border-[#D6E0EC] shadow-[0_6px_20px_-14px_rgba(7,26,50,0.3)]'
          : 'bg-white/95 backdrop-blur-sm border-[#D6E0EC]'
      }`}
    >
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Official brand logo */}
        <button
          type="button"
          onClick={() => handleNavClick()}
          aria-label="SOCI SARL"
          className="inline-flex items-center whitespace-nowrap shrink-0 cursor-pointer rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C]"
        >
          <SociLogo className="h-11 sm:h-12" />
        </button>

        {/* Zone 2: 5 crisp single-line navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#475870]"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className="hover:text-[#071A32] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 border-b-2 border-transparent hover:border-[#EA580C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C]"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Primary register action + FR/EN switch */}
        <div className="flex items-center gap-3 shrink-0">
          <div
            className="inline-flex items-center border border-[#D6E0EC] rounded-md p-0.5 bg-[#F4F7FB]"
            role="group"
            aria-label={lang === 'fr' ? 'Choix de la langue' : 'Language switcher'}
          >
            <button
              type="button"
              onClick={() => onChangeLang('fr')}
              className={`px-2 py-1 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                lang === 'fr'
                  ? 'bg-[#071A32] text-white'
                  : 'text-[#475870] hover:text-[#071A32]'
              }`}
              aria-pressed={lang === 'fr'}
            >
              FR
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              className={`px-2 py-1 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                lang === 'en'
                  ? 'bg-[#071A32] text-white'
                  : 'text-[#475870] hover:text-[#071A32]'
              }`}
              aria-pressed={lang === 'en'}
            >
              EN
            </button>
          </div>

          <a
            href={SOCI_CONTACT.formUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#EA580C] hover:bg-[#C2410C] rounded-md transition-colors whitespace-nowrap shrink-0 shadow-[0_8px_18px_-10px_rgba(234,88,12,0.8)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#071A32]"
          >
            {UI.nav.register[lang]}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-[#D6E0EC] text-[#071A32] hover:bg-[#F4F7FB] transition-colors shrink-0 cursor-pointer"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-b border-[#D6E0EC] shadow-xl animate-panel-enter">
          <nav className="px-4 py-4 flex flex-col gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className="w-full text-left px-3 py-3 text-base font-medium text-[#071A32] hover:bg-[#F4F7FB] rounded-md transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            <div className="pt-3 mt-2 border-t border-[#D6E0EC]">
              <a
                href={SOCI_CONTACT.formUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center px-4 py-3 text-base font-semibold text-white bg-[#EA580C] hover:bg-[#C2410C] rounded-md transition-colors"
              >
                {UI.nav.register[lang]}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

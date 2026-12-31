import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  ExternalLink,
  MapPin,
  MessageCircle,
  Monitor,
  Phone,
  Smartphone,
  Video,
  X,
} from 'lucide-react';
import {
  EXTRA_COMBINED_TRACK,
  FAQ_ITEMS,
  JOURNEY_STEPS,
  Lang,
  LOCATIONS,
  MODULES,
  ModuleSlug,
  PACKS_PDF_URL,
  REAL_CAMPUS_PHOTOS,
  REAL_CAMPUS_VIDEOS,
  SOCI_CONTACT,
  SOCI_PAYMENT_METHODS,
  TRAINING_PACKS,
  UI,
  WHY_SOCI,
  buildWhatsAppUrl,
  formatFcfa,
} from '../data/sociData';
import { PricingCalculator } from './PricingCalculator';
import { SafeImage } from './SafeImage';
import { ScheduleExplorer } from './ScheduleExplorer';

interface HomeViewProps {
  lang: Lang;
  onSelectModule: (slug: ModuleSlug) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ lang, onSelectModule }) => {
  const [galleryFilter, setGalleryFilter] = useState<'all' | ModuleSlug>('all');
  const [lightboxSlug, setLightboxSlug] = useState<ModuleSlug | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [copiedSlug, setCopiedSlug] = useState<ModuleSlug | null>(null);

  const filteredGallery =
    galleryFilter === 'all'
      ? MODULES
      : MODULES.filter((m) => m.id === galleryFilter);

  const lightboxIndex = lightboxSlug
    ? filteredGallery.findIndex((m) => m.id === lightboxSlug)
    : -1;
  const lightboxItem = lightboxIndex >= 0 ? filteredGallery[lightboxIndex] : null;

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxSlug(null);
      } else if (e.key === 'ArrowRight' && filteredGallery.length > 1) {
        const next = filteredGallery[(lightboxIndex + 1) % filteredGallery.length];
        setLightboxSlug(next.id);
      } else if (e.key === 'ArrowLeft' && filteredGallery.length > 1) {
        const prev =
          filteredGallery[
            (lightboxIndex - 1 + filteredGallery.length) % filteredGallery.length
          ];
        setLightboxSlug(prev.id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem, lightboxIndex, filteredGallery]);

  const handleCopyModuleLink = async (
    e: React.MouseEvent,
    slug: ModuleSlug
  ) => {
    e.stopPropagation();
    const url = `${window.location.origin}${window.location.pathname}#/${slug}`;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = url;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedSlug(slug);
    window.setTimeout(() => setCopiedSlug(null), 2000);
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const generalWaMsg =
    lang === 'fr'
      ? 'Bonjour SOCI SARL, je viens de voir votre site et je souhaite m’inscrire à une formation.'
      : 'Hello SOCI SARL, I visited your website and would like to register for a training program.';

  return (
    <div className="bg-[#F4F7FB]">
      {/* Architectural Editorial Hero */}
      <section className="relative bg-[#071A32] overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src={SOCI_CONTACT.heroImage}
            alt={
              lang === 'fr'
                ? 'Bureau d’études en génie civil et conception industrielle SOCI SARL'
                : 'SOCI SARL civil engineering and industrial design studio'
            }
            fallbackLabel="SOCI SARL"
            loading="eager"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071A32]/95 via-[#071A32]/84 to-[#0B2545]/58" />
          <div className="absolute inset-0 blueprint-grid-dark opacity-70" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 lg:pt-24 pb-12 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Main Editorial Headline */}
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold text-[#FDBA74] tracking-wide mb-4">
                {UI.hero.eyebrow[lang]}
              </p>
              <h1
                className="font-bold tracking-tight text-white leading-[1.06]"
                style={{ fontSize: 'clamp(2.25rem, 4.6vw, 3.85rem)' }}
              >
                {UI.hero.headline[lang]}
              </h1>
              <p className="mt-6 text-base sm:text-lg text-[#DCE6F2] leading-relaxed max-w-xl">
                {UI.hero.subheadline[lang]}
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => scrollToSection('modules')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#EA580C] hover:bg-[#C2410C] rounded-md transition-colors cursor-pointer whitespace-nowrap shadow-[0_12px_28px_-12px_rgba(234,88,12,0.85)]"
                >
                  <span>{UI.hero.primaryCta[lang]}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
                <a
                  href={SOCI_CONTACT.formUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white border border-white/35 hover:bg-white/10 rounded-md transition-colors whitespace-nowrap"
                >
                  <span>{UI.hero.secondaryCta[lang]}</span>
                  <ExternalLink className="w-4 h-4 shrink-0" />
                </a>
              </div>
            </div>

            {/* Right Architectural Dossier Summary Card */}
            <div className="lg:col-span-5">
              <div className="bg-[#0B2545]/90 backdrop-blur-md border border-white/20 rounded-xl p-6 sm:p-7 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.65)]">
                <div className="flex items-center justify-between pb-4 border-b border-white/15">
                  <p className="text-sm font-bold text-white">
                    {lang === 'fr' ? 'Offre promotionnelle en cours' : 'Current promotional offer'}
                  </p>
                  <span className="font-mono text-xs font-semibold text-[#FDBA74]">
                    FCFA
                  </span>
                </div>

                <div className="py-5 space-y-4 tabular-nums">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-sm text-[#C7D7EA]">
                      {UI.labels.registrationFee[lang]}
                    </span>
                    <div className="text-right">
                      <span className="text-xl font-bold text-white">
                        {formatFcfa(SOCI_CONTACT.registrationFeePromo, lang)}
                      </span>
                      <span className="block text-xs text-[#9BB3CE] line-through">
                        {formatFcfa(SOCI_CONTACT.registrationFeeNormal, lang)}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-baseline justify-between gap-4 pt-3 border-t border-white/10">
                    <span className="text-sm text-[#C7D7EA]">
                      {lang === 'fr' ? 'Formation (selon module)' : 'Tuition (by module)'}
                    </span>
                    <span className="text-base font-bold text-white">
                      {lang === 'fr' ? '85 000 – 90 000 FCFA' : '85,000 – 90,000 FCFA'}
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between gap-4 pt-3 border-t border-white/10">
                    <span className="text-sm text-[#C7D7EA]">
                      {lang === 'fr' ? 'Paiement échelonné' : 'Split payment'}
                    </span>
                    <span className="text-base font-bold text-[#FDBA74]">
                      70% · 30%
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between gap-4 pt-3 border-t border-white/10">
                    <span className="text-sm text-[#C7D7EA]">
                      {lang === 'fr' ? 'Rythme & durée' : 'Duration & pace'}
                    </span>
                    <span className="text-sm font-semibold text-white">
                      {lang === 'fr' ? '2 mois · 3 séances / sem.' : '2 months · 3 sessions / wk'}
                    </span>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/15 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => scrollToSection('pricing')}
                    className="text-xs font-semibold text-[#FDBA74] hover:text-white transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>
                      {lang === 'fr' ? 'Simuler mes tranches' : 'Estimate my installments'}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-xs text-[#9BB3CE]">
                    Douala · Yaoundé · Meet
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Integrated 5-module quick jump rail */}
          <div className="mt-12 lg:mt-14 pt-6 border-t border-white/15 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {MODULES.map((mod) => (
              <button
                key={mod.id}
                type="button"
                onClick={() => onSelectModule(mod.id)}
                className="group text-left p-3.5 rounded-lg bg-white/6 hover:bg-white/14 border border-white/12 hover:border-[#F97316] transition-all duration-150 cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[#FDBA74]">
                    {mod.index}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-white/50 group-hover:text-[#FDBA74] group-hover:translate-x-0.5 transition-transform" />
                </div>
                <p className="mt-1.5 text-sm font-bold text-white leading-snug">
                  {mod.shortTitle[lang]}
                </p>
                <p className="mt-0.5 text-xs text-[#B7CAE0] truncate">
                  {mod.software}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Full-width Real Facts Strip */}
      <section className="bg-white border-b border-[#D6E0EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {UI.factsBar.map((fact, idx) => (
              <div
                key={idx}
                className={
                  idx > 0 ? 'lg:pl-8 lg:border-l lg:border-[#D6E0EC]' : ''
                }
              >
                <p className="text-2xl sm:text-3xl font-bold font-display text-[#071A32] tabular-nums">
                  {fact.value}
                </p>
                <div className="mt-2 h-0.5 w-8 bg-[#EA580C]" aria-hidden="true" />
                <p className="mt-2 text-sm font-semibold text-[#0D1B2F]">
                  {fact.label[lang]}
                </p>
                <p className="text-xs text-[#475870] mt-0.5">{fact.sub[lang]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Magazine-Grade Asymmetric Module Showcase */}
      <section
        id="modules"
        className="relative blueprint-grid-light scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-22">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#EA580C] mb-2.5">
                {lang === 'fr' ? 'Catalogue de formations' : 'Training catalog'}
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#071A32] tracking-tight">
                {UI.sections.modulesTitle[lang]}
              </h2>
              <p className="mt-3 text-base text-[#475870] leading-relaxed">
                {UI.sections.modulesSubtitle[lang]}
              </p>
            </div>
            <p className="text-xs text-[#475870] lg:text-right max-w-xs">
              {lang === 'fr'
                ? 'Chaque carte possède un bouton pour copier son lien direct et l’envoyer à un client intéressé.'
                : 'Each card includes a button to copy its direct link and share it with interested prospects.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-7">
            {MODULES.map((mod, idx) => {
              const spanClass = idx < 2 ? 'lg:col-span-3' : 'lg:col-span-2';
              const savings =
                mod.pricePromo !== null && mod.priceNormal !== null
                  ? mod.priceNormal - mod.pricePromo
                  : null;
              return (
                <article
                  key={mod.id}
                  onClick={() => onSelectModule(mod.id)}
                  className={`${spanClass} group bg-white border border-[#D6E0EC] hover:border-[#134E9E] rounded-xl overflow-hidden transition-all duration-200 ease-architectural hover:-translate-y-1 shadow-[0_8px_24px_-18px_rgba(7,26,50,0.22)] hover:shadow-architectural flex flex-col cursor-pointer`}
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#0B2545]">
                    <SafeImage
                      src={mod.image}
                      alt={mod.imageAlt[lang]}
                      fallbackLabel={mod.title[lang]}
                      className="w-full h-full object-cover transition-transform duration-500 ease-architectural group-hover:scale-[1.05]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071A32]/85 via-[#071A32]/20 to-transparent" />
                    <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-2 text-white">
                      <span className="font-mono text-xs font-semibold text-[#FDBA74]">
                        {mod.index} · {mod.software}
                      </span>
                      <span className="text-xs font-medium text-white/90 tabular-nums">
                        {mod.startTime[lang]}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-xl sm:text-2xl font-bold text-[#071A32] group-hover:text-[#134E9E] transition-colors">
                      {mod.title[lang]}
                    </h3>

                    <p className="mt-2.5 text-sm text-[#475870] leading-relaxed flex-1">
                      {mod.summary[lang]}
                    </p>

                    <div className="mt-4 pt-3 border-t border-[#D6E0EC]/80 flex flex-wrap items-center justify-between gap-2 text-xs text-[#475870]">
                      <span>
                        <strong className="text-[#071A32]">{UI.labels.level[lang]} :</strong>{' '}
                        {mod.level[lang]}
                      </span>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#D6E0EC] flex items-end justify-between gap-3">
                      <div className="tabular-nums">
                        {mod.pricePromo !== null && mod.priceNormal !== null ? (
                          <>
                            <div className="flex items-baseline gap-2">
                              <span className="text-xl font-bold text-[#071A32]">
                                {formatFcfa(mod.pricePromo, lang)}
                              </span>
                              <span className="text-xs text-[#475870] line-through">
                                {formatFcfa(mod.priceNormal, lang)}
                              </span>
                            </div>
                            {savings !== null && savings > 0 && (
                              <p className="text-xs font-semibold text-[#15803D] mt-0.5">
                                {lang === 'fr' ? 'Économie' : 'Save'}{' '}
                                {formatFcfa(savings, lang)}
                              </p>
                            )}
                          </>
                        ) : (
                          <>
                            <p className="text-lg font-bold text-[#EA580C]">
                              {UI.labels.askWhatsApp[lang]}
                            </p>
                            <p className="text-xs text-[#475870]">
                              {lang === 'fr' ? 'Paiement 70 % / 30 %' : '70% / 30% split'}
                            </p>
                          </>
                        )}
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={(e) => handleCopyModuleLink(e, mod.id)}
                          title={UI.labels.copyLink[lang]}
                          aria-label={`${UI.labels.copyLink[lang]} - ${mod.title[lang]}`}
                          className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#D6E0EC] hover:border-[#071A32] text-[#475870] hover:text-[#071A32] transition-colors cursor-pointer"
                        >
                          {copiedSlug === mod.id ? (
                            <Check className="w-4 h-4 text-[#15803D]" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectModule(mod.id);
                          }}
                          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#071A32] group-hover:bg-[#EA580C] rounded-md transition-colors whitespace-nowrap cursor-pointer"
                        >
                          <span>{UI.labels.viewModule[lang]}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                  {/* Subtle bottom accent sweep */}
                  <div
                    className="h-1 w-full bg-[#EA580C] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-architectural"
                    aria-hidden="true"
                  />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Combined Packs / Multi-Module Bundles */}
      <section id="packs" className="bg-white border-b border-[#D6E0EC] scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-22">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#EA580C] mb-2.5">
                {lang === 'fr' ? 'Formules combinées' : 'Combined training packs'}
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#071A32]">
                {lang === 'fr'
                  ? 'Envie de suivre plusieurs modules ?'
                  : 'Looking to combine multiple modules?'}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#475870] leading-relaxed">
                {lang === 'fr'
                  ? 'Regroupez plusieurs spécialités BTP dans un même parcours à tarif réduit pour développer des compétences complètes.'
                  : 'Combine multiple construction & BIM disciplines into one discounted track to build end-to-end expertise.'}
              </p>
            </div>
            <a
              href={PACKS_PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#071A32] bg-[#F4F7FB] border border-[#D6E0EC] hover:border-[#134E9E] rounded-md transition-colors whitespace-nowrap shrink-0 w-fit"
            >
              <Download className="w-4 h-4 text-[#134E9E]" />
              <span>
                {lang === 'fr'
                  ? 'Télécharger l’offre complète (PDF)'
                  : 'Download full offer (PDF)'}
              </span>
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
            {TRAINING_PACKS.map((pack) => {
              const savings = pack.priceNormal - pack.pricePromo;
              const isFeatured = Boolean(pack.featured);
              return (
                <article
                  key={pack.id}
                  className={`rounded-xl overflow-hidden flex flex-col justify-between transition-all duration-200 ${
                    isFeatured
                      ? 'bg-[#071A32] text-white blueprint-grid-dark border border-[#071A32] shadow-architectural'
                      : 'bg-[#F4F7FB] text-[#071A32] border border-[#D6E0EC] hover:border-[#134E9E]'
                  }`}
                >
                  <div>
                    <div
                      className={`h-1.5 w-full ${
                        isFeatured ? 'bg-[#EA580C]' : 'bg-[#134E9E]'
                      }`}
                    />
                    <div className="p-6 sm:p-7">
                      <div className="flex items-center justify-between gap-2 text-xs font-semibold mb-3">
                        <span
                          className={
                            isFeatured ? 'text-[#FDBA74]' : 'text-[#EA580C]'
                          }
                        >
                          {pack.label[lang]}
                        </span>
                        <span
                          className={`font-mono tabular-nums ${
                            isFeatured ? 'text-[#86EFAC]' : 'text-[#15803D]'
                          }`}
                        >
                          -{formatFcfa(savings, lang)}
                        </span>
                      </div>

                      <h3
                        className={`text-xl sm:text-2xl font-bold leading-snug ${
                          isFeatured ? 'text-white' : 'text-[#071A32]'
                        }`}
                      >
                        {pack.title[lang]}
                      </h3>

                      <p
                        className={`mt-3 text-sm leading-relaxed ${
                          isFeatured ? 'text-[#C7D7EA]' : 'text-[#475870]'
                        }`}
                      >
                        {pack.description[lang]}
                      </p>

                      <ul
                        className={`mt-6 pt-5 border-t space-y-2.5 text-sm ${
                          isFeatured
                            ? 'border-white/15 text-[#E2EBF6]'
                            : 'border-[#D6E0EC] text-[#0D1B2F]'
                        }`}
                      >
                        {pack.included[lang].map((item, i) => (
                          <li key={i} className="flex items-center gap-2.5">
                            <Check
                              className={`w-4 h-4 shrink-0 ${
                                isFeatured ? 'text-[#FDBA74]' : 'text-[#134E9E]'
                              }`}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div
                    className={`p-6 sm:p-7 pt-5 border-t ${
                      isFeatured ? 'border-white/15 bg-white/5' : 'border-[#D6E0EC] bg-white'
                    }`}
                  >
                    <div className="tabular-nums mb-5">
                      <div className="flex items-baseline gap-2.5">
                        <span
                          className={`text-2xl sm:text-3xl font-bold ${
                            isFeatured ? 'text-white' : 'text-[#071A32]'
                          }`}
                        >
                          {formatFcfa(pack.pricePromo, lang)}
                        </span>
                        <span
                          className={`text-xs line-through ${
                            isFeatured ? 'text-[#9BB3CE]' : 'text-[#475870]'
                          }`}
                        >
                          {formatFcfa(pack.priceNormal, lang)}
                        </span>
                      </div>
                      <p
                        className={`mt-1 text-xs ${
                          isFeatured ? 'text-[#C7D7EA]' : 'text-[#475870]'
                        }`}
                      >
                        {lang === 'fr'
                          ? 'Parcours combiné · Économisez ' + formatFcfa(savings, lang)
                          : 'Combined pack · Save ' + formatFcfa(savings, lang)}
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-2.5">
                      <a
                        href={buildWhatsAppUrl(pack.whatsappMessage[lang])}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap ${
                          isFeatured
                            ? 'bg-[#EA580C] hover:bg-[#C2410C] text-white'
                            : 'bg-[#071A32] hover:bg-[#134E9E] text-white'
                        }`}
                      >
                        <MessageCircle className="w-4 h-4 shrink-0" />
                        <span>
                          {lang === 'fr' ? 'Choisir cette formule' : 'Ask about this pack'}
                        </span>
                      </a>
                      <a
                        href={SOCI_CONTACT.formUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center justify-center gap-1.5 px-4 py-3 text-xs sm:text-sm font-semibold rounded-md border transition-colors whitespace-nowrap ${
                          isFeatured
                            ? 'border-white/25 text-white hover:bg-white/10'
                            : 'border-[#D6E0EC] text-[#071A32] hover:border-[#071A32]'
                        }`}
                      >
                        <span>{UI.nav.register[lang]}</span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Additional track note directly from the PDF */}
          <div className="mt-7 p-5 sm:p-6 rounded-xl bg-[#F4F7FB] border border-[#D6E0EC] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-sm sm:text-base font-bold text-[#071A32]">
                {EXTRA_COMBINED_TRACK.title[lang]}{' '}
                <span className="font-mono text-[#134E9E] tabular-nums ml-1">
                  — {formatFcfa(EXTRA_COMBINED_TRACK.price, lang)}
                </span>
              </p>
              <p className="mt-1 text-xs sm:text-sm text-[#475870]">
                {lang === 'fr'
                  ? 'Besoin d’aide pour choisir votre parcours ? Échangez directement avec notre équipe sur WhatsApp.'
                  : 'Need help choosing your track? Chat directly with our team on WhatsApp.'}
              </p>
            </div>
            <a
              href={buildWhatsAppUrl(EXTRA_COMBINED_TRACK.whatsappMessage[lang])}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#071A32] bg-white border border-[#D6E0EC] hover:border-[#134E9E] rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4 text-[#15803D]" />
              <span>{SOCI_CONTACT.whatsappDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Interactive Center & Schedule Explorer */}
      <ScheduleExplorer lang={lang} onSelectModule={onSelectModule} />

      {/* Asymmetric Editorial Project Gallery */}
      <section id="gallery" className="bg-white border-b border-[#D6E0EC] scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-22">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#134E9E] mb-2.5">
                {lang === 'fr' ? 'Galerie visuelle' : 'Visual gallery'}
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#071A32] tracking-tight">
                {UI.sections.galleryTitle[lang]}
              </h2>
              <p className="mt-3 text-sm text-[#475870] leading-relaxed">
                {UI.sections.galleryNote[lang]}
              </p>
            </div>

            {/* Interactive Filter Tabs */}
            <div
              className="flex items-center gap-1 p-1 bg-[#F4F7FB] border border-[#D6E0EC] rounded-lg overflow-x-auto max-w-full"
              role="tablist"
              aria-label={lang === 'fr' ? 'Filtrer la galerie' : 'Filter gallery'}
            >
              <button
                type="button"
                role="tab"
                aria-selected={galleryFilter === 'all'}
                onClick={() => setGalleryFilter('all')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  galleryFilter === 'all'
                    ? 'bg-[#071A32] text-white'
                    : 'text-[#475870] hover:text-[#071A32]'
                }`}
              >
                {UI.labels.allFilter[lang]}
              </button>
              {MODULES.map((mod) => (
                <button
                  key={mod.id}
                  type="button"
                  role="tab"
                  aria-selected={galleryFilter === mod.id}
                  onClick={() => setGalleryFilter(mod.id)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    galleryFilter === mod.id
                      ? 'bg-[#071A32] text-white'
                      : 'text-[#475870] hover:text-[#071A32]'
                  }`}
                >
                  {mod.shortTitle[lang]}
                </button>
              ))}
            </div>
          </div>

          <div
            key={galleryFilter}
            className={`grid gap-5 animate-panel-enter ${
              galleryFilter === 'all'
                ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 lg:auto-rows-[230px]'
                : 'grid-cols-1 max-w-3xl'
            }`}
          >
            {filteredGallery.map((mod, idx) => {
              const isFeatured = galleryFilter === 'all' && idx === 0;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => setLightboxSlug(mod.id)}
                  className={`group relative rounded-xl overflow-hidden border border-[#D6E0EC] bg-[#0B2545] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C] ${
                    isFeatured
                      ? 'md:col-span-2 lg:col-span-2 lg:row-span-2 aspect-[4/3] lg:aspect-auto'
                      : galleryFilter === 'all'
                        ? 'aspect-[4/3] lg:aspect-auto'
                        : 'aspect-[16/10]'
                  }`}
                >
                  <SafeImage
                    src={mod.image}
                    alt={mod.imageAlt[lang]}
                    fallbackLabel={mod.title[lang]}
                    className="w-full h-full object-cover transition-transform duration-500 ease-architectural group-hover:scale-[1.05]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071A32]/85 via-[#071A32]/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-4">
                    <div>
                      <p className="font-mono text-xs text-[#FDBA74]">
                        {mod.index} · {mod.software}
                      </p>
                      <p
                        className={`font-bold text-white mt-0.5 ${
                          isFeatured ? 'text-2xl' : 'text-lg'
                        }`}
                      >
                        {mod.title[lang]}
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-white/90 group-hover:text-[#FDBA74] transition-colors shrink-0">
                      {lang === 'fr' ? 'Agrandir' : 'Expand'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose SOCI — Architectural Split */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-22">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-[#EA580C] mb-2.5">
                {lang === 'fr' ? 'Bureau d’études & formation' : 'Design office & training'}
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#071A32] tracking-tight">
                {UI.sections.whyTitle[lang]}
              </h2>
              <p className="mt-4 text-base text-[#475870] leading-relaxed">
                {lang === 'fr'
                  ? 'Choisir SOCI SARL, c’est apprendre les logiciels du bâtiment et de la conception industrielle dans un cadre structuré, avec des horaires compatibles avec votre activité.'
                  : 'Choosing SOCI SARL means learning building and industrial design software in a structured environment, on an evening schedule designed around your commitments.'}
              </p>
            </div>

            <div className="mt-8 rounded-xl overflow-hidden border border-[#D6E0EC] aspect-[16/10] bg-[#071A32] relative shadow-architectural">
              <SafeImage
                src={SOCI_CONTACT.heroImage}
                alt="SOCI SARL studio"
                fallbackLabel="SOCI SARL"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#071A32]/90 via-[#071A32]/40 to-transparent p-5">
                <p className="text-sm font-semibold text-white">
                  {SOCI_CONTACT.slogan}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {WHY_SOCI.map((item) => (
              <div
                key={item.index}
                className="bg-white border border-[#D6E0EC] rounded-xl p-6 sm:p-7 flex flex-col justify-between hover:border-[#134E9E] transition-colors shadow-[0_8px_20px_-16px_rgba(7,26,50,0.18)]"
              >
                <div>
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-[#E8F0FA] text-[#134E9E] font-mono text-sm font-bold">
                    {item.index}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-[#071A32]">
                    {item.title[lang]}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#475870] leading-relaxed">
                    {item.description[lang]}
                  </p>
                </div>
                <div className="mt-6 h-px w-full bg-[#D6E0EC]" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Connected 5-Step Journey Timeline */}
      <section
        id="journey"
        className="bg-white border-y border-[#D6E0EC] scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-22">
          <div className="max-w-2xl mb-14">
            <p className="text-xs font-semibold text-[#134E9E] mb-2.5">
              {lang === 'fr' ? 'Parcours apprenant' : 'Trainee roadmap'}
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#071A32]">
              {UI.sections.journeyTitle[lang]}
            </h2>
            <p className="mt-3 text-base text-[#475870]">
              {lang === 'fr'
                ? 'Cinq étapes claires jusqu’à votre attestation de fin de formation.'
                : 'Five clear steps from registration to your certificate of completion.'}
            </p>
          </div>

          <div className="relative">
            {/* Desktop horizontal connecting line */}
            <div
              className="hidden lg:block absolute top-6 left-8 right-8 h-px bg-[#D6E0EC]"
              aria-hidden="true"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
              {JOURNEY_STEPS.map((item, idx) => (
                <div key={item.step} className="relative">
                  <div
                    className={`relative z-10 w-12 h-12 rounded-full flex items-center justify-center font-mono text-sm font-bold border-4 border-white ${
                      idx === JOURNEY_STEPS.length - 1
                        ? 'bg-[#EA580C] text-white shadow-[0_6px_16px_-6px_rgba(234,88,12,0.8)]'
                        : 'bg-[#071A32] text-white'
                    }`}
                  >
                    {item.step}
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#071A32]">
                    {item.title[lang]}
                  </h3>
                  <p className="mt-2 text-sm text-[#475870] leading-relaxed">
                    {item.description[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Pricing Calculator + Full Comparison Table */}
      <section
        id="pricing"
        className="relative blueprint-grid-light scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-22 space-y-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#EA580C] mb-2.5">
              {lang === 'fr' ? 'Transparence tarifaire' : 'Transparent pricing'}
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#071A32] tracking-tight">
              {UI.sections.pricingTitle[lang]}
            </h2>
            <p className="mt-3 text-base text-[#475870] leading-relaxed">
              {UI.sections.pricingSubtitle[lang]}
            </p>
          </div>

          <PricingCalculator lang={lang} onSelectModule={onSelectModule} />

          {/* Summary Comparison Table */}
          <div className="bg-white border border-[#D6E0EC] rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[700px]">
                <thead>
                  <tr className="bg-[#071A32] text-xs font-semibold text-[#D6E2F0]">
                    <th className="py-4 px-5">{lang === 'fr' ? 'Module' : 'Module'}</th>
                    <th className="py-4 px-4">{UI.labels.software[lang]}</th>
                    <th className="py-4 px-4">{lang === 'fr' ? 'Heure' : 'Start time'}</th>
                    <th className="py-4 px-4 text-right">
                      {lang === 'fr' ? 'Tarif promo' : 'Promo price'}
                    </th>
                    <th className="py-4 px-4 text-right">
                      {lang === 'fr' ? 'Tarif normal' : 'Normal price'}
                    </th>
                    <th className="py-4 px-4 text-right">70% / 30%</th>
                    <th className="py-4 px-5 text-right">{lang === 'fr' ? 'Lien direct' : 'Direct link'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D6E0EC] text-sm tabular-nums">
                  {MODULES.map((mod) => {
                    const first =
                      mod.pricePromo !== null ? Math.round(mod.pricePromo * 0.7) : null;
                    const second =
                      mod.pricePromo !== null && first !== null
                        ? mod.pricePromo - first
                        : null;
                    return (
                      <tr key={mod.id} className="hover:bg-[#F4F7FB] transition-colors">
                        <td className="py-4 px-5 font-bold text-[#071A32]">
                          {mod.title[lang]}
                        </td>
                        <td className="py-4 px-4 text-[#475870]">{mod.software}</td>
                        <td
                          className={`py-4 px-4 font-medium ${
                            mod.startTimeHighlight ? 'text-[#EA580C]' : 'text-[#0D1B2F]'
                          }`}
                        >
                          {mod.startTime[lang]}
                        </td>
                        <td className="py-4 px-4 text-right font-bold text-[#071A32]">
                          {mod.pricePromo !== null
                            ? formatFcfa(mod.pricePromo, lang)
                            : UI.labels.askWhatsApp[lang]}
                        </td>
                        <td className="py-4 px-4 text-right text-[#475870] line-through">
                          {mod.priceNormal !== null
                            ? formatFcfa(mod.priceNormal, lang)
                            : '—'}
                        </td>
                        <td className="py-4 px-4 text-right text-xs text-[#475870]">
                          {first !== null && second !== null
                            ? `${formatFcfa(first, lang)} / ${formatFcfa(second, lang)}`
                            : '—'}
                        </td>
                        <td className="py-4 px-5 text-right">
                          <button
                            type="button"
                            onClick={() => onSelectModule(mod.id)}
                            className="text-xs font-semibold text-[#EA580C] hover:text-[#C2410C] cursor-pointer whitespace-nowrap"
                          >
                            {UI.labels.viewModule[lang]}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div className="bg-[#F4F7FB] border-t border-[#D6E0EC] px-5 py-3.5 text-xs text-[#475870] flex flex-col sm:flex-row sm:items-center justify-between gap-2 tabular-nums">
              <span>
                <strong className="text-[#071A32]">{UI.labels.registrationFee[lang]} :</strong>{' '}
                {formatFcfa(SOCI_CONTACT.registrationFeePromo, lang)} (
                {UI.labels.normally[lang]} {formatFcfa(SOCI_CONTACT.registrationFeeNormal, lang)})
              </span>
              <span>
                {lang === 'fr'
                  ? 'Lun, Mer, Ven (ou Mar, Jeu, Sam si groupe déjà en cours)'
                  : 'Mon, Wed, Fri (or Tue, Thu, Sat if a group is already running)'}
              </span>
            </div>
          </div>

          {/* Official Payment Methods Band */}
          <div className="bg-white border border-[#D6E0EC] rounded-xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#134E9E]">
                <Smartphone className="w-4 h-4" />
                <span>
                  {lang === 'fr' ? 'Moyens de paiement officiels' : 'Official payment methods'}
                </span>
              </div>
              <p className="text-sm sm:text-base font-bold text-[#071A32] tabular-nums">
                Orange Money : {SOCI_PAYMENT_METHODS.orangeMoney} · Mobile Money :{' '}
                {SOCI_PAYMENT_METHODS.mobileMoney}
              </p>
              <p className="text-xs sm:text-sm text-[#475870]">
                {lang === 'fr' ? 'Bénéficiaire :' : 'Beneficiary:'}{' '}
                <strong className="text-[#071A32]">{SOCI_PAYMENT_METHODS.beneficiary}</strong> ·{' '}
                {SOCI_PAYMENT_METHODS.mobileApps.join(', ')} ·{' '}
                {SOCI_PAYMENT_METHODS.internationalTransfers.join(', ')}
              </p>
            </div>
            <p className="text-xs text-[#9A3412] bg-[#FFF2EB] border border-[#FDBA74]/60 rounded-lg p-3.5 max-w-md leading-relaxed">
              {SOCI_PAYMENT_METHODS.notice[lang]}
            </p>
          </div>
        </div>
      </section>

      {/* Authentic Campus Videos & Graduate Certificate Ceremony */}
      <section className="bg-white border-y border-[#D6E0EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#EA580C] mb-2">
              <Video className="w-4 h-4" />
              <span>{lang === 'fr' ? 'Preuves réelles en images & vidéos' : 'Real photos & classroom videos'}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#071A32] tracking-tight">
              {lang === 'fr'
                ? 'Vie du centre & remise d’attestations'
                : 'Campus life & certificate ceremonies'}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#475870] leading-relaxed">
              {lang === 'fr'
                ? 'Découvrez une séance pratique réelle sur Revit ainsi que nos lauréats recevant leurs attestations et le Prix d’Excellence SOCI SARL (50 000 FCFA).'
                : 'Watch a real Revit classroom session and see our graduates receiving their certificates and the SOCI SARL Excellence Award (50,000 FCFA).'}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {REAL_CAMPUS_VIDEOS.map((vid, idx) => (
              <div
                key={idx}
                className="bg-[#071A32] rounded-xl overflow-hidden border border-[#D6E0EC] shadow-[0_12px_28px_-18px_rgba(7,26,50,0.3)]"
              >
                <video
                  src={vid.src}
                  controls
                  playsInline
                  preload="metadata"
                  className="w-full aspect-video bg-black object-contain"
                />
                <div className="p-5 text-white">
                  <h3 className="text-base font-bold">{vid.title[lang]}</h3>
                  <p className="mt-1.5 text-xs text-[#C7D7EA] leading-relaxed">
                    {vid.caption[lang]}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {REAL_CAMPUS_PHOTOS.map((photo, idx) => (
              <figure
                key={idx}
                className="bg-[#F4F7FB] border border-[#D6E0EC] rounded-xl overflow-hidden"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#0B2545]">
                  <SafeImage
                    src={photo.src}
                    alt={photo.alt[lang]}
                    fallbackLabel="SOCI SARL"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <figcaption className="p-4 text-xs text-[#475870] leading-relaxed">
                  {photo.caption[lang]}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Honest Testimonials Section */}
      <section className="bg-white border-y border-[#D6E0EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold text-[#134E9E] mb-2">
                {UI.sections.testimonialsTitle[lang]}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#071A32]">
                {UI.sections.testimonialsEmptyTitle[lang]}
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-[#475870] leading-relaxed max-w-2xl">
                {UI.sections.testimonialsEmptyBody[lang]}
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <a
                href={buildWhatsAppUrl(generalWaMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#071A32] border border-[#D6E0EC] hover:border-[#071A32] rounded-md transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#15803D]" />
                <span>{lang === 'fr' ? 'Poser une question' : 'Ask a question'}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Centers & High-Contrast Conversion CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-22">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold text-[#EA580C] mb-2.5">
            {lang === 'fr' ? 'Implantations' : 'Locations'}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#071A32] tracking-tight">
            {UI.sections.contactTitle[lang]}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {LOCATIONS.map((loc) => (
            <div
              key={loc.id}
              className="bg-white border border-[#D6E0EC] rounded-xl p-6 hover:border-[#134E9E] transition-colors"
            >
              <div className="w-10 h-10 rounded-lg bg-[#071A32] text-white flex items-center justify-center mb-4">
                {loc.id === 'online' ? (
                  <Monitor className="w-5 h-5 text-[#F97316]" />
                ) : (
                  <MapPin className="w-5 h-5 text-[#F97316]" />
                )}
              </div>
              <p className="text-xs font-semibold text-[#134E9E]">
                {loc.format[lang]}
              </p>
              <h3 className="mt-1 text-xl font-bold text-[#071A32]">{loc.title[lang]}</h3>
              <p className="mt-2 text-sm text-[#475870] leading-relaxed">
                {loc.address[lang]}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 relative overflow-hidden bg-[#071A32] blueprint-grid-dark text-white rounded-xl p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8 shadow-architectural">
          <div>
            <p className="text-xs font-semibold text-[#FDBA74] mb-2">
              {SOCI_CONTACT.slogan}
            </p>
            <h3 className="text-2xl sm:text-3xl font-bold text-white">
              {lang === 'fr'
                ? 'Prêt à réserver votre place ?'
                : 'Ready to reserve your seat?'}
            </h3>
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#D6E2F0] tabular-nums">
              <a
                href={buildWhatsAppUrl(generalWaMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-[#FDBA74] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#F97316]" />
                <span>WhatsApp : {SOCI_CONTACT.whatsappDisplay}</span>
              </a>
              <a
                href={SOCI_CONTACT.phoneHref}
                className="inline-flex items-center gap-2 hover:text-[#FDBA74] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#F97316]" />
                <span>{SOCI_CONTACT.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <a
              href={SOCI_CONTACT.formUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#EA580C] hover:bg-[#C2410C] rounded-md transition-colors whitespace-nowrap"
            >
              <span>{UI.labels.registerNow[lang]}</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <a
              href={buildWhatsAppUrl(generalWaMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-white border border-white/30 hover:bg-white/10 rounded-md transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* FAQ Section — Two-Column Editorial Layout */}
      <section id="faq" className="bg-white border-t border-[#D6E0EC] scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-22">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold text-[#134E9E] mb-2.5">
                {lang === 'fr' ? 'Informations pratiques' : 'Practical answers'}
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#071A32] tracking-tight">
                {UI.sections.faqTitle[lang]}
              </h2>
              <p className="mt-4 text-sm text-[#475870] leading-relaxed">
                {lang === 'fr'
                  ? 'Une autre question sur le démarrage des sessions ou le paiement ?'
                  : 'Have another question about upcoming cohorts or payment?'}
              </p>
              <a
                href={buildWhatsAppUrl(generalWaMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#EA580C] hover:text-[#C2410C]"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{SOCI_CONTACT.whatsappDisplay}</span>
              </a>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#D6E0EC] border-y border-[#D6E0EC]">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={idx}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                    >
                      <span className="text-base font-semibold text-[#071A32] group-hover:text-[#134E9E] transition-colors">
                        {item.q[lang]}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#475870] shrink-0 transition-transform duration-150 ${
                          isOpen ? 'rotate-180 text-[#EA580C]' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-5 text-sm sm:text-base text-[#475870] leading-relaxed animate-panel-enter">
                        {item.a[lang]}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Lightbox Modal with Prev / Next Navigation */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-[#071A32]/90 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title[lang]}
          onClick={() => setLightboxSlug(null)}
        >
          <div
            className="bg-white rounded-xl max-w-4xl w-full overflow-hidden shadow-2xl animate-panel-enter"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] bg-[#071A32]">
              <SafeImage
                src={lightboxItem.image}
                alt={lightboxItem.imageAlt[lang]}
                fallbackLabel={lightboxItem.title[lang]}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setLightboxSlug(null)}
                aria-label="Close"
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-black/65 hover:bg-black text-white inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {filteredGallery.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label={lang === 'fr' ? 'Image précédente' : 'Previous image'}
                    onClick={() => {
                      const prev =
                        filteredGallery[
                          (lightboxIndex - 1 + filteredGallery.length) %
                            filteredGallery.length
                        ];
                      setLightboxSlug(prev.id);
                    }}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-black text-white inline-flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label={lang === 'fr' ? 'Image suivante' : 'Next image'}
                    onClick={() => {
                      const next =
                        filteredGallery[
                          (lightboxIndex + 1) % filteredGallery.length
                        ];
                      setLightboxSlug(next.id);
                    }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-black text-white inline-flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-mono text-xs font-semibold text-[#134E9E]">
                  {lightboxItem.index} · {lightboxItem.software}
                </p>
                <h3 className="text-xl font-bold text-[#071A32]">
                  {lightboxItem.title[lang]}
                </h3>
                <p className="text-xs text-[#475870] mt-1">
                  {lightboxItem.isRealImage
                    ? UI.labels.realAssetCaption[lang]
                    : UI.labels.illustrationCaption[lang]}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const target = lightboxItem.id;
                  setLightboxSlug(null);
                  onSelectModule(target);
                }}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#EA580C] hover:bg-[#C2410C] rounded-md transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>{UI.labels.viewModule[lang]}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Layers,
  MapPin,
  MessageCircle,
  Monitor,
  Smartphone,
  Target,
  Users,
  Video,
  X,
  Clock,
} from 'lucide-react';
import {
  Lang,
  LOCATIONS,
  ModuleItem,
  MODULES,
  ModuleSlug,
  SOCI_CONTACT,
  SOCI_PAYMENT_METHODS,
  UI,
  buildWhatsAppUrl,
  formatFcfa,
} from '../data/sociData';
import { SafeImage } from './SafeImage';

interface ModuleDetailViewProps {
  module: ModuleItem;
  lang: Lang;
  onBackHome: () => void;
  onSelectModule: (slug: ModuleSlug) => void;
}

export const ModuleDetailView: React.FC<ModuleDetailViewProps> = ({
  module,
  lang,
  onBackHome,
  onSelectModule,
}) => {
  const [copied, setCopied] = useState(false);
  const [lightboxPhoto, setLightboxPhoto] = useState<{
    src: string;
    alt: string;
    caption: string;
  } | null>(null);

  const directUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}#/${module.id}`
      : `#/${module.id}`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(directUrl);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = directUrl;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  const hasPrice = module.pricePromo !== null && module.priceNormal !== null;
  const savings = hasPrice
    ? (module.priceNormal as number) - (module.pricePromo as number)
    : null;
  const firstSplit = hasPrice ? Math.round((module.pricePromo as number) * 0.7) : null;
  const secondSplit =
    hasPrice && firstSplit !== null
      ? (module.pricePromo as number) - firstSplit
      : null;

  const otherModules = MODULES.filter((m) => m.id !== module.id);

  const syllabusGroups = module.syllabusGroups ?? [];
  const totalSyllabusCount = syllabusGroups.reduce(
    (sum, group) => sum + group.items.filter((item) => item.code !== 'Ref.').length,
    0
  );

  return (
    <div className="bg-[#F4F7FB]">
      {/* Top Breadcrumb & Direct Shareable Link Bar */}
      <div className="bg-white border-b border-[#D6E0EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#134E9E] hover:text-[#071A32] transition-colors w-fit cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{UI.labels.backToAll[lang]}</span>
          </button>

          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="text-xs text-[#475870] font-medium">
              {UI.labels.directLinkLabel[lang]} :
            </span>
            <code className="text-xs font-mono text-[#071A32] bg-[#F4F7FB] border border-[#D6E0EC] px-2.5 py-1 rounded">
              #/{module.id}
            </code>
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#071A32] bg-white border border-[#D6E0EC] hover:border-[#134E9E] rounded transition-colors cursor-pointer whitespace-nowrap"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#15803D]" />
                  <span className="text-[#15803D]">{UI.labels.linkCopied[lang]}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>{UI.labels.copyLink[lang]}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Blueprint-Textured Flagship Hero */}
      <section className="relative bg-[#071A32] text-white blueprint-grid-dark overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-[#BFD3EB] mb-4">
                <span className="font-mono font-semibold text-[#FDBA74]">
                  {module.index}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-white">{module.software}</span>
                <span aria-hidden="true">·</span>
                <span>{module.duration[lang]}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.08]">
                {module.title[lang]}
              </h1>

              <p className="mt-5 text-base sm:text-lg text-[#DCE6F2] leading-relaxed max-w-xl">
                {module.summary[lang]}
              </p>

              {/* Pricing highlight block */}
              <div className="mt-7 p-5 sm:p-6 rounded-xl bg-white/8 border border-white/20 backdrop-blur-sm">
                {hasPrice ? (
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-3">
                    <div>
                      <p className="text-xs text-[#BFD3EB]">
                        {UI.labels.tuition[lang]} (
                        {lang === 'fr' ? 'tarif promotionnel' : 'promotional rate'})
                      </p>
                      <div className="flex items-baseline gap-3 mt-1 tabular-nums">
                        <span className="text-3xl sm:text-4xl font-bold text-white">
                          {formatFcfa(module.pricePromo as number, lang)}
                        </span>
                        <span className="text-sm text-[#9BB3CE] line-through">
                          {formatFcfa(module.priceNormal as number, lang)}
                        </span>
                      </div>
                      {savings !== null && savings > 0 && (
                        <p className="mt-1 text-xs font-semibold text-[#86EFAC] tabular-nums">
                          {lang === 'fr' ? 'Vous économisez' : 'You save'}{' '}
                          {formatFcfa(savings, lang)}
                        </p>
                      )}
                    </div>
                    <div className="sm:text-right text-xs text-[#D6E2F0] tabular-nums">
                      <p>
                        {UI.labels.registrationFee[lang]} :{' '}
                        <strong className="text-white">
                          {formatFcfa(SOCI_CONTACT.registrationFeePromo, lang)}
                        </strong>
                      </p>
                      <p className="text-[#9BB3CE] line-through">
                        {formatFcfa(SOCI_CONTACT.registrationFeeNormal, lang)}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <p className="text-xs text-[#BFD3EB]">{UI.labels.tuition[lang]}</p>
                      <p className="text-2xl sm:text-3xl font-bold text-[#FDBA74] mt-0.5">
                        {UI.labels.askWhatsApp[lang]}
                      </p>
                    </div>
                    <div className="sm:text-right text-xs text-[#D6E2F0] tabular-nums">
                      <p>
                        {UI.labels.registrationFee[lang]} :{' '}
                        <strong className="text-white">
                          {formatFcfa(SOCI_CONTACT.registrationFeePromo, lang)}
                        </strong>
                      </p>
                      <p className="text-[#9BB3CE] line-through">
                        {formatFcfa(SOCI_CONTACT.registrationFeeNormal, lang)}
                      </p>
                    </div>
                  </div>
                )}

                <div className="mt-4 pt-3.5 border-t border-white/15 flex flex-wrap items-center justify-between gap-2 text-xs text-[#C7D7EA]">
                  <span>
                    {lang === 'fr'
                      ? 'Paiement en 2 tranches : 70 % puis 30 %'
                      : 'Split in 2 installments: 70% then 30%'}
                  </span>
                  <span>
                    {lang === 'fr'
                      ? 'Projet final & attestation inclus'
                      : 'Final project & certificate included'}
                  </span>
                </div>
              </div>

              <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <a
                  href={SOCI_CONTACT.formUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#EA580C] hover:bg-[#C2410C] rounded-md transition-colors whitespace-nowrap shadow-[0_12px_28px_-12px_rgba(234,88,12,0.85)]"
                >
                  <span>{UI.labels.registerNow[lang]}</span>
                  <ExternalLink className="w-4 h-4 shrink-0" />
                </a>
                {module.pdfUrl ? (
                  <a
                    href={module.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-white border border-white/30 hover:bg-white/10 rounded-md transition-colors whitespace-nowrap"
                  >
                    <Download className="w-4 h-4 shrink-0" />
                    <span>{lang === 'fr' ? 'Programme PDF' : 'Syllabus PDF'}</span>
                  </a>
                ) : (
                  <a
                    href={buildWhatsAppUrl(module.whatsappMessage[lang])}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-white border border-white/30 hover:bg-white/10 rounded-md transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    <span>{UI.labels.askWhatsApp[lang]}</span>
                  </a>
                )}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-72 sm:h-96 lg:h-full rounded-xl overflow-hidden border border-white/20 bg-[#0B2545] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.65)]">
                <SafeImage
                  src={module.image}
                  alt={module.imageAlt[lang]}
                  fallbackLabel={module.title[lang]}
                  loading="eager"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#071A32]/90 via-[#071A32]/40 to-transparent p-5">
                  <p className="text-xs text-white/90">
                    {module.isRealImage
                      ? UI.labels.realAssetCaption[lang]
                      : UI.labels.illustrationCaption[lang]}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specifications Ribbon */}
      <section className="bg-white border-b border-[#D6E0EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-[#475870] mb-1">
                <Layers className="w-4 h-4 text-[#134E9E]" />
                <span>{UI.labels.software[lang]}</span>
              </div>
              <p className="text-sm font-bold text-[#071A32]">{module.software}</p>
            </div>
            <div className="lg:pl-6 lg:border-l lg:border-[#D6E0EC]">
              <div className="flex items-center gap-2 text-xs font-medium text-[#475870] mb-1">
                <Check className="w-4 h-4 text-[#134E9E]" />
                <span>{UI.labels.level[lang]}</span>
              </div>
              <p className="text-sm font-bold text-[#071A32]">{module.level[lang]}</p>
            </div>
            <div className="lg:pl-6 lg:border-l lg:border-[#D6E0EC]">
              <div className="flex items-center gap-2 text-xs font-medium text-[#475870] mb-1">
                <Calendar className="w-4 h-4 text-[#134E9E]" />
                <span>{UI.labels.duration[lang]}</span>
              </div>
              <p className="text-sm font-bold text-[#071A32] tabular-nums">
                {module.duration[lang]} · {module.sessionsPerWeek[lang]}
              </p>
            </div>
            <div className="lg:pl-6 lg:border-l lg:border-[#D6E0EC]">
              <div className="flex items-center gap-2 text-xs font-medium text-[#475870] mb-1">
                <Clock
                  className={`w-4 h-4 ${
                    module.startTimeHighlight ? 'text-[#EA580C]' : 'text-[#134E9E]'
                  }`}
                />
                <span>{UI.labels.schedule[lang]}</span>
              </div>
              <p
                className={`text-sm font-bold ${
                  module.startTimeHighlight ? 'text-[#EA580C]' : 'text-[#071A32]'
                }`}
              >
                {module.startTime[lang]}
              </p>
              <p className="text-xs text-[#475870] mt-0.5">{module.daysPrimary[lang]}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-14">
        {/* Official Objectives & Target Audience (when provided via PDF) */}
        {module.objectives && module.targetAudience && (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 bg-white border border-[#D6E0EC] rounded-xl p-6 sm:p-8 shadow-[0_8px_20px_-16px_rgba(7,26,50,0.16)]">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#EA580C] mb-2">
                <Target className="w-4 h-4" />
                <span>{lang === 'fr' ? 'Objectifs officiels (PDF)' : 'Official objectives (PDF)'}</span>
              </div>
              <h2 className="text-2xl font-bold text-[#071A32]">
                {lang === 'fr'
                  ? 'À la fin de la formation, vous saurez'
                  : 'By the end of the training, you will be able to'}
              </h2>
              <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {module.objectives[lang].map((obj, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm font-medium text-[#0D1B2F] p-3 rounded-lg bg-[#F4F7FB] border border-[#D6E0EC]"
                  >
                    <Check className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 bg-white border border-[#D6E0EC] rounded-xl p-6 sm:p-8 shadow-[0_8px_20px_-16px_rgba(7,26,50,0.16)]">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#134E9E] mb-2">
                <Users className="w-4 h-4" />
                <span>{lang === 'fr' ? 'Public cible' : 'Target audience'}</span>
              </div>
              <h2 className="text-2xl font-bold text-[#071A32]">
                {lang === 'fr' ? 'À qui s’adresse ce module ?' : 'Who is this module for?'}
              </h2>
              <div className="mt-5 divide-y divide-[#D6E0EC] text-sm text-[#0D1B2F]">
                {module.targetAudience[lang].map((aud, idx) => (
                  <p key={idx} className="py-2.5 font-medium">
                    {aud}
                  </p>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* REAL Official Training Programme OR Pending Card */}
        {syllabusGroups.length > 0 ? (
          <section className="bg-white border border-[#D6E0EC] rounded-xl overflow-hidden shadow-[0_8px_24px_-18px_rgba(7,26,50,0.2)]">
            <div className="h-1.5 bg-gradient-to-r from-[#071A32] via-[#134E9E] to-[#EA580C]" />
            <div className="p-6 sm:p-8 lg:p-10">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-8 border-b border-[#D6E0EC]">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#134E9E] mb-2">
                    <FileText className="w-4 h-4" />
                    <span>
                      {lang === 'fr'
                        ? 'Programme officiel extrait du PDF SOCI SARL'
                        : 'Official syllabus from the SOCI SARL PDF'}
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#071A32]">
                    {lang === 'fr'
                      ? `Programme détaillé (${totalSyllabusCount} chapitres)`
                      : `Full training programme (${totalSyllabusCount} topics)`}
                  </h2>
                </div>
                {module.pdfUrl && (
                  <a
                    href={module.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#071A32] hover:bg-[#134E9E] rounded-md transition-colors whitespace-nowrap shrink-0"
                  >
                    <Download className="w-4 h-4" />
                    <span>{module.pdfLabel?.[lang] ?? 'PDF'}</span>
                  </a>
                )}
              </div>

              <div
                className={`mt-8 grid grid-cols-1 gap-8 ${
                  syllabusGroups.length === 1
                    ? 'lg:grid-cols-1'
                    : syllabusGroups.length === 2
                      ? 'lg:grid-cols-12'
                      : 'lg:grid-cols-3'
                }`}
              >
                {syllabusGroups.map((group, pIdx) => (
                  <div
                    key={pIdx}
                    className={
                      syllabusGroups.length === 2
                        ? pIdx === 0 && group.items.length === 1
                          ? 'lg:col-span-4'
                          : syllabusGroups[0].items.length === 1
                            ? 'lg:col-span-8'
                            : 'lg:col-span-6'
                        : ''
                    }
                  >
                    <h3 className="text-sm font-bold text-[#071A32] pb-3 border-b-2 border-[#EA580C] mb-4">
                      {group.title[lang]}
                    </h3>
                    <ul className="space-y-2.5">
                      {group.items.map((item) => (
                        <li
                          key={item.code}
                          className="flex items-start gap-2.5 text-sm text-[#0D1B2F] leading-snug"
                        >
                          <span className="font-mono text-xs font-semibold text-[#134E9E] mt-0.5 shrink-0 w-8 tabular-nums">
                            {item.code}
                          </span>
                          {item.code === 'Ref.' && module.id === 'plumbing' ? (
                            <button
                              type="button"
                              onClick={() => onSelectModule('architecture')}
                              className="text-left text-[#134E9E] hover:text-[#EA580C] font-semibold underline underline-offset-2 transition-colors cursor-pointer"
                            >
                              {item.title[lang]}
                            </button>
                          ) : (
                            <span>{item.title[lang]}</span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {module.admission && (
                <div className="mt-10 pt-8 border-t border-[#D6E0EC] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 text-sm">
                  <div className="p-4 rounded-lg bg-[#F4F7FB] border border-[#D6E0EC]">
                    <p className="text-xs font-bold text-[#071A32] mb-1">
                      {lang === 'fr' ? 'Admission (PDF)' : 'Admission (PDF)'}
                    </p>
                    <p className="text-xs text-[#475870] leading-relaxed">
                      {module.admission.level[lang]}
                    </p>
                  </div>
                  <div className="p-4 rounded-lg bg-[#F4F7FB] border border-[#D6E0EC]">
                    <p className="text-xs font-bold text-[#071A32] mb-1">
                      {lang === 'fr' ? 'Matériel nécessaire' : 'Required gear'}
                    </p>
                    <p className="text-xs text-[#475870] leading-relaxed">
                      {module.admission.materials[lang]}
                    </p>
                  </div>
                  <div className="p-4 rounded-lg bg-[#F4F7FB] border border-[#D6E0EC]">
                    <p className="text-xs font-bold text-[#071A32] mb-1">
                      {lang === 'fr' ? 'Évaluation' : 'Assessment'}
                    </p>
                    <p className="text-xs text-[#475870] leading-relaxed">
                      {module.admission.evaluation[lang]}
                    </p>
                  </div>
                  <div className="p-4 rounded-lg bg-[#F4F7FB] border border-[#D6E0EC]">
                    <p className="text-xs font-bold text-[#071A32] mb-1">
                      {lang === 'fr' ? 'Accompagnement' : 'Support'}
                    </p>
                    <p className="text-xs text-[#475870] leading-relaxed">
                      {module.admission.support[lang]}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </section>
        ) : (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-6 bg-white border border-[#D6E0EC] rounded-xl p-6 sm:p-8 shadow-[0_8px_20px_-16px_rgba(7,26,50,0.16)]">
              <p className="text-xs font-semibold text-[#EA580C] mb-1.5">
                {lang === 'fr' ? 'Cas pratiques' : 'Practical focus'}
              </p>
              <h2 className="text-2xl font-bold text-[#071A32]">
                {lang === 'fr' ? 'Types de projets abordés' : 'Types of projects covered'}
              </h2>
              <ul className="mt-6 space-y-3.5">
                {module.projectTypes[lang].map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm sm:text-base text-[#0D1B2F] pb-3.5 border-b border-[#D6E0EC] last:border-b-0 last:pb-0"
                  >
                    <span className="font-mono text-xs font-bold text-[#EA580C] mt-1 shrink-0">
                      0{idx + 1}.
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6 bg-white border border-[#D6E0EC] rounded-xl p-6 sm:p-8 shadow-[0_8px_20px_-16px_rgba(7,26,50,0.16)]">
              <p className="text-xs font-semibold text-[#134E9E] mb-1.5">
                {lang === 'fr' ? 'Objectifs du module' : 'Learning outcomes'}
              </p>
              <h2 className="text-2xl font-bold text-[#071A32]">
                {lang === 'fr' ? 'Compétences acquises' : 'Skills gained'}
              </h2>
              <ul className="mt-6 space-y-3.5">
                {module.skillsGained[lang].map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm sm:text-base text-[#0D1B2F] pb-3.5 border-b border-[#D6E0EC] last:border-b-0 last:pb-0"
                  >
                    <Check className="w-4 h-4 text-[#134E9E] shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* REAL Project Drawings & Screenshots */}
        {module.projectPhotos && module.projectPhotos.length > 0 && (
          <section className="bg-white border border-[#D6E0EC] rounded-xl p-6 sm:p-8 shadow-[0_8px_20px_-16px_rgba(7,26,50,0.16)]">
            <p className="text-xs font-semibold text-[#134E9E] mb-2">
              {lang === 'fr' ? 'Plans & réalisations réels' : 'Real project drawings'}
            </p>
            <h2 className="text-2xl font-bold text-[#071A32] mb-6">
              {lang === 'fr'
                ? 'Exemples de plans produits chez SOCI SARL'
                : 'Sample drawings produced at SOCI SARL'}
            </h2>
            <div
              className={`grid grid-cols-1 gap-6 ${
                module.projectPhotos.length === 1
                  ? 'max-w-4xl mx-auto'
                  : 'md:grid-cols-2'
              }`}
            >
              {module.projectPhotos.map((photo, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() =>
                    setLightboxPhoto({
                      src: photo.src,
                      alt: photo.alt[lang],
                      caption: photo.caption[lang],
                    })
                  }
                  className="group text-left rounded-xl overflow-hidden border border-[#D6E0EC] bg-[#F4F7FB] cursor-pointer"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-[#0B2545]">
                    <SafeImage
                      src={photo.src}
                      alt={photo.alt[lang]}
                      fallbackLabel={module.title[lang]}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="p-4 text-xs text-[#475870] leading-relaxed">
                    {photo.caption[lang]}
                  </p>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* REAL Playable Videos (when uploaded) OR Pending Card (other modules) */}
        {module.videos && module.videos.length > 0 ? (
          <section className="bg-white border border-[#D6E0EC] rounded-xl p-6 sm:p-8 shadow-[0_8px_20px_-16px_rgba(7,26,50,0.16)]">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#EA580C] mb-2">
              <Video className="w-4 h-4" />
              <span>{lang === 'fr' ? 'Vidéos réelles SOCI SARL' : 'Real SOCI SARL videos'}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#071A32] mb-6">
              {module.videosHeading
                ? module.videosHeading[lang]
                : lang === 'fr'
                  ? 'En salle pratique & remise des prix'
                  : 'Live classroom & award ceremony'}
            </h2>
            <div
              className={
                module.videos.length === 1
                  ? 'max-w-4xl mx-auto'
                  : 'grid grid-cols-1 lg:grid-cols-2 gap-6'
              }
            >
              {module.videos.map((vid, idx) => (
                <div
                  key={idx}
                  className="bg-[#071A32] rounded-xl overflow-hidden border border-[#D6E0EC] flex flex-col"
                >
                  <video
                    src={vid.src}
                    controls
                    playsInline
                    preload="metadata"
                    className="w-full aspect-video bg-black object-contain"
                  />
                  <div className="p-5 text-white">
                    <h3 className="text-base font-bold text-white">{vid.title[lang]}</h3>
                    <p className="mt-1.5 text-xs text-[#C7D7EA] leading-relaxed">
                      {vid.caption[lang]}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ) : (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {!module.pdfUrl && (
              <div className="lg:col-span-7 bg-white border border-[#D6E0EC] rounded-xl overflow-hidden flex flex-col justify-between shadow-[0_8px_20px_-16px_rgba(7,26,50,0.16)]">
                <div className="h-1.5 bg-[#134E9E]" />
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#134E9E] mb-3">
                      <FileText className="w-4 h-4" />
                      <span>
                        {lang === 'fr'
                          ? 'Programme de formation (PDF)'
                          : 'Training programme (PDF)'}
                      </span>
                    </div>
                    <h2 className="text-2xl font-bold text-[#071A32]">
                      {UI.labels.syllabusPendingTitle[lang]}
                    </h2>
                    <p className="mt-3 text-sm text-[#475870] leading-relaxed">
                      {UI.labels.syllabusPendingBody[lang]}
                    </p>
                  </div>
                  <div className="mt-6">
                    <a
                      href={buildWhatsAppUrl(module.whatsappMessage[lang])}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#071A32] hover:bg-[#134E9E] rounded-md transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>{UI.labels.requestPdfWhatsApp[lang]}</span>
                    </a>
                  </div>
                </div>
              </div>
            )}

            <div
              className={`${
                module.pdfUrl ? 'lg:col-span-12' : 'lg:col-span-5'
              } bg-white border border-[#D6E0EC] rounded-xl overflow-hidden flex flex-col justify-between shadow-[0_8px_20px_-16px_rgba(7,26,50,0.16)]`}
            >
              <div className="h-1.5 bg-[#EA580C]" />
              <div className="p-6 sm:p-8 flex-1 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div>
                  <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#EA580C] mb-3">
                    <Video className="w-4 h-4" />
                    <span>{lang === 'fr' ? 'Vidéos pratiques' : 'Practical videos'}</span>
                  </div>
                  <h2 className="text-xl font-bold text-[#071A32]">
                    {UI.labels.videosPendingTitle[lang]}
                  </h2>
                  <p className="mt-3 text-sm text-[#475870] leading-relaxed max-w-2xl">
                    {UI.labels.videosPendingBody[lang]}
                  </p>
                </div>
                <div className="shrink-0">
                  <a
                    href={buildWhatsAppUrl(
                      lang === 'fr'
                        ? `Bonjour SOCI SARL, pouvez-vous m'envoyer une vidéo pratique du module ${module.title.fr} ?`
                        : `Hello SOCI SARL, could you share a practical video clip for the ${module.title.en} module?`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#071A32] border border-[#D6E0EC] hover:border-[#071A32] rounded-md transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 text-[#15803D]" />
                    <span>{UI.labels.requestVideoWhatsApp[lang]}</span>
                  </a>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* REAL Ceremony & Certificate Photos */}
        {module.realPhotos && module.realPhotos.length > 0 && (
          <section className="bg-white border border-[#D6E0EC] rounded-xl p-6 sm:p-8 shadow-[0_8px_20px_-16px_rgba(7,26,50,0.16)]">
            <p className="text-xs font-semibold text-[#134E9E] mb-2">
              {lang === 'fr' ? 'Photos réelles du centre' : 'Real training center photos'}
            </p>
            <h2 className="text-2xl font-bold text-[#071A32] mb-6">
              {lang === 'fr'
                ? 'Nos lauréats & attestations de fin de formation'
                : 'Graduates & completion certificates'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {module.realPhotos.map((photo, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() =>
                    setLightboxPhoto({
                      src: photo.src,
                      alt: photo.alt[lang],
                      caption: photo.caption[lang],
                    })
                  }
                  className="group text-left rounded-xl overflow-hidden border border-[#D6E0EC] bg-[#F4F7FB] cursor-pointer"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-[#0B2545]">
                    <SafeImage
                      src={photo.src}
                      alt={photo.alt[lang]}
                      fallbackLabel="SOCI SARL"
                      className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                  </div>
                  <p className="p-3.5 text-xs text-[#475870] leading-relaxed">
                    {photo.caption[lang]}
                  </p>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Payment Split Bar, Official Payment Methods & Centers */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-[#071A32] blueprint-grid-dark text-white rounded-xl p-6 sm:p-8 shadow-architectural">
            <h2 className="text-2xl font-bold text-white">
              {lang === 'fr'
                ? 'Tarifs & moyens de paiement officiels'
                : 'Official pricing & payment methods'}
            </h2>

            {firstSplit !== null && secondSplit !== null && (
              <div className="mt-6">
                <div className="flex items-center justify-between text-xs font-semibold mb-2 tabular-nums">
                  <span className="text-[#FDBA74]">
                    {UI.labels.firstInstallment[lang]} : {formatFcfa(firstSplit, lang)}
                  </span>
                  <span className="text-[#D6E2F0]">
                    {UI.labels.secondInstallment[lang]} : {formatFcfa(secondSplit, lang)}
                  </span>
                </div>
                <div className="h-3 w-full rounded-md overflow-hidden flex bg-white/15">
                  <div className="h-full bg-[#EA580C]" style={{ width: '70%' }} />
                  <div className="h-full bg-[#60A5FA]" style={{ width: '30%' }} />
                </div>
              </div>
            )}

            <div className="mt-6 divide-y divide-white/15 text-sm tabular-nums">
              <div className="py-3 flex items-center justify-between gap-4">
                <span className="text-[#D6E2F0]">{UI.labels.registrationFee[lang]}</span>
                <div className="text-right">
                  <span className="font-bold text-white">
                    {formatFcfa(SOCI_CONTACT.registrationFeePromo, lang)}
                  </span>
                  <span className="ml-2 text-xs text-[#9BB3CE] line-through">
                    {formatFcfa(SOCI_CONTACT.registrationFeeNormal, lang)}
                  </span>
                </div>
              </div>

              <div className="py-3 flex items-center justify-between gap-4">
                <span className="text-[#D6E2F0]">{UI.labels.tuition[lang]}</span>
                <div className="text-right">
                  {hasPrice ? (
                    <>
                      <span className="font-bold text-white">
                        {formatFcfa(module.pricePromo as number, lang)}
                      </span>
                      <span className="ml-2 text-xs text-[#9BB3CE] line-through">
                        {formatFcfa(module.priceNormal as number, lang)}
                      </span>
                    </>
                  ) : (
                    <span className="font-bold text-[#FDBA74]">
                      {UI.labels.askWhatsApp[lang]}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Official Mobile Money & Transfer Details */}
            <div className="mt-5 p-4 rounded-lg bg-white/8 border border-white/15 text-xs space-y-2">
              <div className="flex items-center gap-2 font-semibold text-[#FDBA74]">
                <Smartphone className="w-4 h-4 shrink-0" />
                <span>
                  {lang === 'fr' ? 'Paiement en ligne / Mobile Money' : 'Online / Mobile Money payment'}
                </span>
              </div>
              <p className="text-[#E2EBF6] tabular-nums">
                Orange Money : <strong>{SOCI_PAYMENT_METHODS.orangeMoney}</strong> · Mobile Money :{' '}
                <strong>{SOCI_PAYMENT_METHODS.mobileMoney}</strong>
              </p>
              <p className="text-[#E2EBF6]">
                {lang === 'fr' ? 'Bénéficiaire :' : 'Beneficiary:'}{' '}
                <strong>{SOCI_PAYMENT_METHODS.beneficiary}</strong>
              </p>
              <p className="text-[#C7D7EA]">
                {SOCI_PAYMENT_METHODS.mobileApps.join(', ')} ·{' '}
                {SOCI_PAYMENT_METHODS.internationalTransfers.join(', ')}
              </p>
              <p className="text-[#FDBA74]/95 pt-1 leading-relaxed">
                {SOCI_PAYMENT_METHODS.notice[lang]}
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={SOCI_CONTACT.formUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#EA580C] hover:bg-[#C2410C] rounded-md transition-colors whitespace-nowrap"
              >
                <span>{UI.labels.registerNow[lang]}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <a
                href={buildWhatsAppUrl(module.whatsappMessage[lang])}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white border border-white/25 hover:bg-white/10 rounded-md transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{SOCI_CONTACT.whatsappDisplay}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-[#D6E0EC] rounded-xl p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[#071A32] mb-5">
              {lang === 'fr' ? 'Où suivre ce module ?' : 'Where to attend?'}
            </h2>
            <ul className="space-y-4">
              {LOCATIONS.map((loc) => (
                <li
                  key={loc.id}
                  className="flex items-start gap-3 pb-4 border-b border-[#D6E0EC] last:border-b-0 last:pb-0"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#F4F7FB] border border-[#D6E0EC] flex items-center justify-center shrink-0">
                    {loc.id === 'online' ? (
                      <Monitor className="w-4 h-4 text-[#EA580C]" />
                    ) : (
                      <MapPin className="w-4 h-4 text-[#EA580C]" />
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#071A32]">
                      {loc.title[lang]}{' '}
                      <span className="text-xs font-normal text-[#475870]">
                        · {loc.format[lang]}
                      </span>
                    </p>
                    <p className="text-sm text-[#475870] mt-0.5 leading-relaxed">
                      {loc.address[lang]}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Honest Testimonials */}
        <section className="bg-white border border-[#D6E0EC] rounded-xl p-6 sm:p-8">
          <p className="text-xs font-semibold text-[#134E9E] mb-1.5">
            {UI.sections.testimonialsTitle[lang]}
          </p>
          <h2 className="text-xl sm:text-2xl font-bold text-[#071A32]">
            {UI.sections.testimonialsEmptyTitle[lang]}
          </h2>
          <p className="mt-2 text-sm text-[#475870] max-w-3xl leading-relaxed">
            {UI.sections.testimonialsEmptyBody[lang]}
          </p>
        </section>

        {/* Other Modules */}
        <section>
          <h2 className="text-2xl font-bold text-[#071A32] mb-6">
            {UI.labels.otherModules[lang]}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {otherModules.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectModule(item.id)}
                className="group text-left bg-white border border-[#D6E0EC] hover:border-[#134E9E] rounded-xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5 cursor-pointer flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#0B2545] relative">
                  <SafeImage
                    src={item.image}
                    alt={item.imageAlt[lang]}
                    fallbackLabel={item.title[lang]}
                    className="w-full h-full object-cover transition-transform duration-500 ease-architectural group-hover:scale-[1.05]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071A32]/75 via-transparent to-transparent" />
                  <span className="absolute bottom-2.5 left-3 font-mono text-xs font-semibold text-[#FDBA74]">
                    {item.index}
                  </span>
                </div>
                <div className="p-4 flex flex-col flex-1 justify-between">
                  <div>
                    <p className="text-xs text-[#475870]">{item.software}</p>
                    <h3 className="mt-1 text-base font-bold text-[#071A32] group-hover:text-[#134E9E] transition-colors">
                      {item.title[lang]}
                    </h3>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-xs font-bold text-[#EA580C]">
                    <span className="tabular-nums">
                      {item.pricePromo !== null
                        ? formatFcfa(item.pricePromo, lang)
                        : UI.labels.askWhatsApp[lang]}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>
      </div>

      {/* Photo Lightbox */}
      {lightboxPhoto && (
        <div
          className="fixed inset-0 z-50 bg-[#071A32]/90 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxPhoto(null)}
        >
          <div
            className="bg-white rounded-xl max-w-4xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-[#071A32] max-h-[75vh] overflow-hidden">
              <SafeImage
                src={lightboxPhoto.src}
                alt={lightboxPhoto.alt}
                fallbackLabel="SOCI SARL"
                className="w-full h-full max-h-[75vh] object-contain"
              />
              <button
                type="button"
                onClick={() => setLightboxPhoto(null)}
                aria-label="Close"
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-black/65 hover:bg-black text-white inline-flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="p-4 text-sm text-[#475870]">{lightboxPhoto.caption}</p>
          </div>
        </div>
      )}
    </div>
  );
};

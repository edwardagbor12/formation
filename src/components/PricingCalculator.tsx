import React, { useState } from 'react';
import { ExternalLink, MessageCircle, ArrowRight } from 'lucide-react';
import {
  Lang,
  MODULES,
  ModuleSlug,
  SOCI_CONTACT,
  UI,
  buildWhatsAppUrl,
  formatFcfa,
} from '../data/sociData';

interface PricingCalculatorProps {
  lang: Lang;
  onSelectModule: (slug: ModuleSlug) => void;
}

export const PricingCalculator: React.FC<PricingCalculatorProps> = ({
  lang,
  onSelectModule,
}) => {
  const [selectedSlug, setSelectedSlug] = useState<ModuleSlug>('architecture');
  const [includeRegistration, setIncludeRegistration] = useState<boolean>(true);

  const mod = MODULES.find((m) => m.id === selectedSlug) ?? MODULES[0];

  const hasPrice = mod.pricePromo !== null && mod.priceNormal !== null;
  const firstInstallment = hasPrice ? Math.round((mod.pricePromo as number) * 0.7) : null;
  const secondInstallment =
    hasPrice && firstInstallment !== null
      ? (mod.pricePromo as number) - firstInstallment
      : null;

  const regPromo = SOCI_CONTACT.registrationFeePromo;
  const regNormal = SOCI_CONTACT.registrationFeeNormal;
  const regSavings = regNormal - regPromo;

  const tuitionSavings = hasPrice
    ? (mod.priceNormal as number) - (mod.pricePromo as number)
    : 0;

  const totalPromo = hasPrice
    ? (mod.pricePromo as number) + (includeRegistration ? regPromo : 0)
    : null;
  const totalNormal = hasPrice
    ? (mod.priceNormal as number) + (includeRegistration ? regNormal : 0)
    : null;
  const totalSavings = tuitionSavings + (includeRegistration ? regSavings : 0);

  return (
    <div className="bg-white border border-[#D6E0EC] rounded-xl overflow-hidden shadow-architectural">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Module Selector */}
        <div className="lg:col-span-5 bg-[#F4F7FB] border-b lg:border-b-0 lg:border-r border-[#D6E0EC] p-6 sm:p-8">
          <p className="text-xs font-semibold text-[#134E9E] mb-1.5">
            {lang === 'fr' ? 'Simulateur de paiement' : 'Payment estimator'}
          </p>
          <h3 className="text-xl font-bold text-[#071A32]">
            {lang === 'fr' ? 'Calculez vos tranches 70 % / 30 %' : 'Calculate your 70% / 30% split'}
          </h3>
          <p className="mt-2 text-xs text-[#475870] leading-relaxed">
            {lang === 'fr'
              ? 'Sélectionnez un module pour voir le détail exact en FCFA à partir de nos tarifs promotionnels.'
              : 'Select a module to see the exact FCFA breakdown based on our promotional rates.'}
          </p>

          <div className="mt-5 space-y-2">
            {MODULES.map((item) => {
              const isActive = item.id === selectedSlug;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedSlug(item.id)}
                  className={`w-full px-4 py-3 rounded-lg border text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#071A32] border-[#071A32] text-white'
                      : 'bg-white border-[#D6E0EC] text-[#071A32] hover:border-[#134E9E]'
                  }`}
                >
                  <div>
                    <p className="text-sm font-bold leading-tight">{item.title[lang]}</p>
                    <p
                      className={`text-xs mt-0.5 ${
                        isActive ? 'text-[#BFD3EB]' : 'text-[#475870]'
                      }`}
                    >
                      {item.software}
                    </p>
                  </div>
                  <span
                    className={`text-xs font-semibold tabular-nums shrink-0 ${
                      isActive ? 'text-[#FDBA74]' : 'text-[#EA580C]'
                    }`}
                  >
                    {item.pricePromo !== null
                      ? formatFcfa(item.pricePromo, lang)
                      : 'WhatsApp'}
                  </span>
                </button>
              );
            })}
          </div>

          <label className="mt-5 flex items-center gap-2.5 text-sm text-[#0D1B2F] cursor-pointer select-none">
            <input
              type="checkbox"
              checked={includeRegistration}
              onChange={(e) => setIncludeRegistration(e.target.checked)}
              className="w-4 h-4 accent-[#EA580C] rounded cursor-pointer"
            />
            <span>
              {lang === 'fr'
                ? 'Inclure les frais d’inscription (15 000 FCFA promo)'
                : 'Include registration fee (15,000 FCFA promo)'}
            </span>
          </label>
        </div>

        {/* Right Breakdown Output */}
        <div
          key={`${selectedSlug}-${includeRegistration}`}
          className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between animate-panel-enter"
        >
          <div>
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 pb-6 border-b border-[#D6E0EC]">
              <div>
                <p className="text-xs font-semibold text-[#475870]">
                  {mod.index} · {mod.software} · {mod.startTime[lang]}
                </p>
                <h4 className="mt-1 text-2xl sm:text-3xl font-bold text-[#071A32]">
                  {mod.title[lang]}
                </h4>
              </div>

              {totalPromo !== null && totalNormal !== null ? (
                <div className="sm:text-right tabular-nums">
                  <p className="text-xs text-[#475870]">
                    {lang === 'fr' ? 'Total promotionnel' : 'Promotional total'}
                  </p>
                  <p className="text-3xl font-bold text-[#071A32]">
                    {formatFcfa(totalPromo, lang)}
                  </p>
                  <p className="text-xs text-[#475870]">
                    <span className="line-through mr-2">
                      {formatFcfa(totalNormal, lang)}
                    </span>
                    <span className="font-semibold text-[#15803D]">
                      −{formatFcfa(totalSavings, lang)}
                    </span>
                  </p>
                </div>
              ) : (
                <div className="sm:text-right">
                  <p className="text-xs text-[#475870]">
                    {lang === 'fr' ? 'Formation' : 'Tuition'}
                  </p>
                  <p className="text-xl font-bold text-[#EA580C]">
                    {UI.labels.askWhatsApp[lang]}
                  </p>
                </div>
              )}
            </div>

            {hasPrice && firstInstallment !== null && secondInstallment !== null ? (
              <>
                {/* Visual 70/30 Split Bar */}
                <div className="mt-6">
                  <div className="flex items-center justify-between text-xs font-semibold mb-2 tabular-nums">
                    <span className="text-[#EA580C]">
                      {UI.labels.firstInstallment[lang]} : {formatFcfa(firstInstallment, lang)}
                    </span>
                    <span className="text-[#071A32]">
                      {UI.labels.secondInstallment[lang]} : {formatFcfa(secondInstallment, lang)}
                    </span>
                  </div>
                  <div className="h-3.5 w-full rounded-md overflow-hidden flex bg-[#E8F0FA]">
                    <div
                      className="h-full bg-[#EA580C] transition-all duration-300"
                      style={{ width: '70%' }}
                      aria-hidden="true"
                    />
                    <div
                      className="h-full bg-[#071A32] transition-all duration-300"
                      style={{ width: '30%' }}
                      aria-hidden="true"
                    />
                  </div>
                </div>

                {/* Line-item breakdown */}
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 tabular-nums">
                  {includeRegistration && (
                    <div className="p-4 rounded-lg bg-[#F4F7FB] border border-[#D6E0EC]">
                      <p className="text-xs text-[#475870]">
                        {UI.labels.registrationFee[lang]}
                      </p>
                      <p className="mt-1 text-lg font-bold text-[#071A32]">
                        {formatFcfa(regPromo, lang)}
                      </p>
                      <p className="text-xs text-[#475870] line-through">
                        {formatFcfa(regNormal, lang)}
                      </p>
                    </div>
                  )}
                  <div className="p-4 rounded-lg bg-[#FFF2EB] border border-[#FDBA74]/60">
                    <p className="text-xs text-[#9A3412] font-medium">
                      {UI.labels.firstInstallment[lang]}
                    </p>
                    <p className="mt-1 text-lg font-bold text-[#071A32]">
                      {formatFcfa(firstInstallment, lang)}
                    </p>
                    <p className="text-xs text-[#9A3412]">
                      {lang === 'fr' ? '70 % de la formation' : '70% of tuition'}
                    </p>
                  </div>
                  <div className="p-4 rounded-lg bg-[#E8F0FA] border border-[#BFDBFE]">
                    <p className="text-xs text-[#134E9E] font-medium">
                      {UI.labels.secondInstallment[lang]}
                    </p>
                    <p className="mt-1 text-lg font-bold text-[#071A32]">
                      {formatFcfa(secondInstallment, lang)}
                    </p>
                    <p className="text-xs text-[#134E9E]">
                      {lang === 'fr' ? '30 % de la formation' : '30% of tuition'}
                    </p>
                  </div>
                </div>
              </>
            ) : (
              <div className="mt-6 p-5 rounded-lg bg-[#FFF2EB] border border-[#FDBA74]/60">
                <p className="text-sm font-semibold text-[#071A32]">
                  {lang === 'fr'
                    ? 'Le tarif du module Rendu 3D (Lumion) est communiqué directement sur WhatsApp.'
                    : 'Tuition for the 3D Rendering (Lumion) module is shared directly on WhatsApp.'}
                </p>
                <p className="mt-2 text-xs text-[#475870] tabular-nums">
                  {lang === 'fr'
                    ? `Frais d’inscription promotionnels : ${formatFcfa(regPromo, lang)} (au lieu de ${formatFcfa(regNormal, lang)}). Paiement de la formation en 70 % puis 30 %.`
                    : `Promotional registration fee: ${formatFcfa(regPromo, lang)} (normally ${formatFcfa(regNormal, lang)}). Tuition payable as 70% then 30%.`}
                </p>
              </div>
            )}
          </div>

          <div className="mt-8 pt-5 border-t border-[#D6E0EC] flex flex-wrap items-center gap-3">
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
              href={buildWhatsAppUrl(mod.whatsappMessage[lang])}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#071A32] border border-[#D6E0EC] hover:border-[#071A32] rounded-md transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 text-[#15803D]" />
              <span>{UI.labels.askWhatsApp[lang]}</span>
            </a>
            <button
              type="button"
              onClick={() => onSelectModule(mod.id)}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#134E9E] hover:text-[#EA580C] transition-colors sm:ml-auto cursor-pointer whitespace-nowrap"
            >
              <span>{UI.labels.viewModule[lang]}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

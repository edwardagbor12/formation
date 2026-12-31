import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Monitor, ExternalLink, ArrowRight } from 'lucide-react';
import {
  Lang,
  LOCATIONS,
  MODULES,
  ModuleSlug,
  SOCI_CONTACT,
} from '../data/sociData';

interface ScheduleExplorerProps {
  lang: Lang;
  onSelectModule: (slug: ModuleSlug) => void;
}

export const ScheduleExplorer: React.FC<ScheduleExplorerProps> = ({
  lang,
  onSelectModule,
}) => {
  const [selectedLoc, setSelectedLoc] = useState<'douala' | 'yaounde' | 'online'>('douala');
  const [selectedGroup, setSelectedGroup] = useState<'primary' | 'alternate'>('primary');

  const activeLocation = LOCATIONS.find((l) => l.id === selectedLoc) ?? LOCATIONS[0];

  const groupDays =
    selectedGroup === 'primary'
      ? lang === 'fr'
        ? ['Lundi', 'Mercredi', 'Vendredi']
        : ['Monday', 'Wednesday', 'Friday']
      : lang === 'fr'
        ? ['Mardi', 'Jeudi', 'Samedi']
        : ['Tuesday', 'Thursday', 'Saturday'];

  return (
    <section
      id="schedule"
      className="relative bg-[#071A32] text-white blueprint-grid-dark scroll-mt-16 border-y border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-22">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left intro & selectors */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold text-[#FDBA74] mb-3">
              {lang === 'fr' ? 'Organisation des séances' : 'Session schedule'}
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              {lang === 'fr'
                ? 'Choisissez votre ville et votre rythme'
                : 'Choose your location and group'}
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#C7D7EA] leading-relaxed">
              {lang === 'fr'
                ? 'Chaque module s’étend sur 2 mois à raison de 3 séances par semaine en soirée. Si la session Lundi/Mercredi/Vendredi est déjà en cours, le nouveau groupe utilise Mardi/Jeudi/Samedi.'
                : 'Each module runs for 2 months with 3 evening sessions per week. When the Monday/Wednesday/Friday session is already running, the new group uses Tuesday/Thursday/Saturday.'}
            </p>

            {/* Location tabs */}
            <div className="mt-8">
              <p className="text-xs font-semibold text-[#A7BDD6] mb-2.5">
                {lang === 'fr' ? 'Centre ou format' : 'Center or format'}
              </p>
              <div
                className="grid grid-cols-3 gap-1.5 p-1 bg-white/8 border border-white/15 rounded-lg"
                role="tablist"
              >
                {LOCATIONS.map((loc) => {
                  const active = selectedLoc === loc.id;
                  return (
                    <button
                      key={loc.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedLoc(loc.id as 'douala' | 'yaounde' | 'online')}
                      className={`py-2.5 px-2 text-xs sm:text-sm font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-[#EA580C] text-white'
                          : 'text-[#D6E2F0] hover:bg-white/10'
                      }`}
                    >
                      {loc.title[lang]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Group toggle */}
            <div className="mt-6">
              <p className="text-xs font-semibold text-[#A7BDD6] mb-2.5">
                {lang === 'fr' ? 'Créneau de groupe' : 'Group cohort'}
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setSelectedGroup('primary')}
                  className={`p-3.5 text-left rounded-lg border transition-colors cursor-pointer ${
                    selectedGroup === 'primary'
                      ? 'bg-[#134E9E] border-[#60A5FA]/50 text-white'
                      : 'bg-white/5 border-white/15 text-[#C7D7EA] hover:bg-white/10'
                  }`}
                >
                  <span className="block text-xs text-[#FDBA74] font-semibold">
                    {lang === 'fr' ? 'Groupe standard' : 'Standard group'}
                  </span>
                  <span className="block text-sm font-bold mt-1">
                    {lang === 'fr' ? 'Lun · Mer · Ven' : 'Mon · Wed · Fri'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedGroup('alternate')}
                  className={`p-3.5 text-left rounded-lg border transition-colors cursor-pointer ${
                    selectedGroup === 'alternate'
                      ? 'bg-[#134E9E] border-[#60A5FA]/50 text-white'
                      : 'bg-white/5 border-white/15 text-[#C7D7EA] hover:bg-white/10'
                  }`}
                >
                  <span className="block text-xs text-[#FDBA74] font-semibold">
                    {lang === 'fr' ? 'Nouveau groupe' : 'New group'}
                  </span>
                  <span className="block text-sm font-bold mt-1">
                    {lang === 'fr' ? 'Mar · Jeu · Sam' : 'Tue · Thu · Sat'}
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Right interactive schedule sheet */}
          <div
            key={`${selectedLoc}-${selectedGroup}`}
            className="lg:col-span-7 bg-white text-[#0D1B2F] rounded-xl overflow-hidden shadow-architectural animate-panel-enter"
          >
            <div className="bg-[#F4F7FB] border-b border-[#D6E0EC] px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#071A32] text-white flex items-center justify-center shrink-0">
                  {selectedLoc === 'online' ? (
                    <Monitor className="w-5 h-5 text-[#F97316]" />
                  ) : (
                    <MapPin className="w-5 h-5 text-[#F97316]" />
                  )}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#071A32]">
                    {activeLocation.title[lang]}{' '}
                    <span className="text-sm font-medium text-[#475870]">
                      · {activeLocation.format[lang]}
                    </span>
                  </h3>
                  <p className="text-sm text-[#475870] mt-0.5">
                    {activeLocation.address[lang]}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#134E9E] shrink-0">
                <Calendar className="w-4 h-4" />
                <span>{groupDays.join(' · ')}</span>
              </div>
            </div>

            <div className="divide-y divide-[#D6E0EC]">
              {MODULES.map((mod) => (
                <div
                  key={mod.id}
                  className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#F4F7FB]/60 transition-colors"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-[#EA580C]">
                        {mod.index}
                      </span>
                      <button
                        type="button"
                        onClick={() => onSelectModule(mod.id)}
                        className="text-sm sm:text-base font-bold text-[#071A32] hover:text-[#134E9E] transition-colors cursor-pointer text-left"
                      >
                        {mod.title[lang]}
                      </button>
                    </div>
                    <p className="text-xs text-[#475870] mt-0.5">{mod.software}</p>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-5">
                    <div className="inline-flex items-center gap-1.5 text-sm font-semibold tabular-nums">
                      <Clock
                        className={`w-4 h-4 ${
                          mod.startTimeHighlight ? 'text-[#EA580C]' : 'text-[#134E9E]'
                        }`}
                      />
                      <span
                        className={
                          mod.startTimeHighlight ? 'text-[#EA580C]' : 'text-[#071A32]'
                        }
                      >
                        {mod.startTime[lang]}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectModule(mod.id)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#134E9E] hover:text-[#EA580C] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <span>{lang === 'fr' ? 'Détails' : 'Details'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-[#F4F7FB] border-t border-[#D6E0EC] px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-xs text-[#475870]">
                {selectedLoc === 'online'
                  ? lang === 'fr'
                    ? 'Cours en direct sur Google Meet + accès aux enregistrements.'
                    : 'Live Google Meet sessions + access to class recordings.'
                  : lang === 'fr'
                    ? 'Durée : 2 mois · 3 séances / semaine · Projet final et attestation.'
                    : 'Duration: 2 months · 3 sessions / week · Final project and certificate.'}
              </p>
              <a
                href={SOCI_CONTACT.formUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#EA580C] hover:bg-[#C2410C] rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <span>{lang === 'fr' ? 'Réserver ma place' : 'Reserve my seat'}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

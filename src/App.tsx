import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { ModuleDetailView } from './components/ModuleDetailView';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { Lang, MODULES, ModuleSlug } from './data/sociData';

const VALID_SLUGS: ModuleSlug[] = [
  'architecture',
  'structure',
  'plumbing',
  'electricity',
  'rendering',
];

function parseModuleSlugFromLocation(): ModuleSlug | null {
  if (typeof window === 'undefined') return null;

  // Support ?module=architecture
  const params = new URLSearchParams(window.location.search);
  const querySlug = params.get('module')?.toLowerCase() as ModuleSlug | undefined;
  if (querySlug && VALID_SLUGS.includes(querySlug)) {
    return querySlug;
  }

  // Support #/architecture or #architecture
  const rawHash = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();
  const hashSlug = rawHash.split(/[/?#]/)[0] as ModuleSlug;
  if (VALID_SLUGS.includes(hashSlug)) {
    return hashSlug;
  }

  // Support /architecture path if served via SPA fallback
  const pathSegments = window.location.pathname
    .split('/')
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
  const lastSegment = pathSegments[pathSegments.length - 1] as ModuleSlug | undefined;
  if (lastSegment && VALID_SLUGS.includes(lastSegment)) {
    return lastSegment;
  }

  return null;
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const saved = window.localStorage.getItem('soci_lang');
      return saved === 'en' || saved === 'fr' ? saved : 'fr';
    } catch {
      return 'fr';
    }
  });

  const [activeSlug, setActiveSlug] = useState<ModuleSlug | null>(() =>
    parseModuleSlugFromLocation()
  );

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem('soci_lang', lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    const syncFromHash = () => {
      setActiveSlug(parseModuleSlugFromLocation());
    };
    window.addEventListener('hashchange', syncFromHash);
    window.addEventListener('popstate', syncFromHash);
    return () => {
      window.removeEventListener('hashchange', syncFromHash);
      window.removeEventListener('popstate', syncFromHash);
    };
  }, []);

  const activeModule = activeSlug
    ? MODULES.find((m) => m.id === activeSlug) ?? null
    : null;

  useEffect(() => {
    if (activeModule) {
      document.title = `${activeModule.title[lang]} — SOCI SARL`;
    } else {
      document.title = 'SOCI SARL — La SOlution de vos Conceptions Industrielles';
    }
  }, [activeModule, lang]);

  const handleSelectModule = (slug: ModuleSlug) => {
    window.location.hash = `#/${slug}`;
    setActiveSlug(slug);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateHome = (sectionId?: string) => {
    const wasOnModule = activeSlug !== null;
    if (window.location.hash) {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
    setActiveSlug(null);

    if (sectionId) {
      window.setTimeout(
        () => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        },
        wasOnModule ? 60 : 0
      );
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const whatsappMessage = activeModule
    ? activeModule.whatsappMessage[lang]
    : lang === 'fr'
      ? 'Bonjour SOCI SARL, je souhaite avoir des informations sur vos formations.'
      : 'Hello SOCI SARL, I would like information about your training programs.';

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8FB] text-[#0F1F36]">
      <Header
        lang={lang}
        onChangeLang={setLang}
        onNavigateHome={handleNavigateHome}
      />

      <main className="flex-1">
        {activeModule ? (
          <ModuleDetailView
            module={activeModule}
            lang={lang}
            onBackHome={() => handleNavigateHome()}
            onSelectModule={handleSelectModule}
          />
        ) : (
          <HomeView lang={lang} onSelectModule={handleSelectModule} />
        )}
      </main>

      <Footer
        lang={lang}
        onSelectModule={handleSelectModule}
        onNavigateHome={handleNavigateHome}
      />

      <WhatsAppFloat lang={lang} message={whatsappMessage} />
    </div>
  );
}

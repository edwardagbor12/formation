export type Lang = 'fr' | 'en';

export type ModuleSlug =
  | 'architecture'
  | 'structure'
  | 'plumbing'
  | 'electricity'
  | 'rendering';

export interface LocalizedText {
  fr: string;
  en: string;
}

export interface SyllabusEntry {
  code: string;
  title: LocalizedText;
}

export interface SyllabusGroup {
  title: LocalizedText;
  items: SyllabusEntry[];
}

export interface ModuleVideo {
  src: string;
  title: LocalizedText;
  caption: LocalizedText;
}

export interface ModulePhoto {
  src: string;
  alt: LocalizedText;
  caption: LocalizedText;
}

export interface ModuleItem {
  id: ModuleSlug;
  index: string;
  title: LocalizedText;
  shortTitle: LocalizedText;
  software: string;
  summary: LocalizedText;
  level: LocalizedText;
  duration: LocalizedText;
  sessionsPerWeek: LocalizedText;
  daysPrimary: LocalizedText;
  daysAlternate: LocalizedText;
  startTime: LocalizedText;
  startTimeHighlight?: boolean;
  pricePromo: number | null;
  priceNormal: number | null;
  priceNote?: LocalizedText;
  image: string;
  isRealImage?: boolean;
  imageAlt: LocalizedText;
  projectTypes: {
    fr: string[];
    en: string[];
  };
  skillsGained: {
    fr: string[];
    en: string[];
  };
  whatsappMessage: LocalizedText;
  pdfUrl?: string;
  pdfLabel?: LocalizedText;
  syllabusGroups?: SyllabusGroup[];
  objectives?: {
    fr: string[];
    en: string[];
  };
  targetAudience?: {
    fr: string[];
    en: string[];
  };
  admission?: {
    level: LocalizedText;
    materials: LocalizedText;
    evaluation: LocalizedText;
    support: LocalizedText;
  };
  videosHeading?: LocalizedText;
  videos?: ModuleVideo[];
  projectPhotos?: ModulePhoto[];
  realPhotos?: ModulePhoto[];
}

export const SOCI_CONTACT = {
  brandName: 'SOCI SARL',
  slogan: 'La SOlution de vos Conceptions Industrielles',
  activities: {
    fr: 'Fabrications des équipements industriels, Génie Civil, Conception industrielle, Maintenance industrielle et Formations',
    en: 'Industrial equipment manufacturing, Civil engineering, Industrial design, Industrial maintenance, and Training',
  },
  niu: 'M102316150513w',
  rccm: 'RC/DLA/2023/B/633',
  formUrl:
    'https://docs.google.com/forms/d/e/1FAIpQLScH9EgD1c8KJlrPsoStmEUUHSpv6F4ZFRaKf9cpB0hNPq2K7Q/viewform',
  whatsappDisplay: '+237 677 171 966',
  whatsappDigits: '237677171966',
  phoneDisplay: '+237 694 098 084',
  phoneHref: 'tel:+237694098084',
  registrationFeePromo: 15000,
  registrationFeeNormal: 40000,
  paymentSplitPrimary: 70,
  paymentSplitSecondary: 30,
  heroImage: '/src/assets/images/hero_soci_engineering_1798691658297.jpg',
};

export const SOCI_PAYMENT_METHODS = {
  orangeMoney: '+237 694 098 084',
  mobileMoney: '+237 677 171 966',
  beneficiary: 'MODJO POUOKAMDASI Clinton',
  internationalTransfers: ['Western Union', 'Ria', 'Express Union'],
  mobileApps: ['Wave', 'Orange Money', 'Mobile Money'],
  notice: {
    fr: 'Avant d’effectuer toute transaction, veuillez d’abord consulter la Direction pour autorisation de l’envoi, puis transmettre la capture d’écran sur WhatsApp.',
    en: 'Before making any transfer, please contact Management for authorization first, then send the payment screenshot on WhatsApp.',
  },
};

export const REAL_CAMPUS_VIDEOS: ModuleVideo[] = [
  {
    src: '/assets/aistudio/WhatsApp_Video_2026-12-30_at_13.09.09_3d70254c.mp4',
    title: {
      fr: 'Séance pratique en salle — Plans et coupes 3D sur Revit',
      en: 'In-person lab session — Revit floor plans & 3D sections',
    },
    caption: {
      fr: 'Extrait réel d’une séance d’architecture chez SOCI SARL : mise en page, plans d’étage, coupes 3D et façades.',
      en: 'Real SOCI SARL classroom clip: sheet layout, floor plans, 3D section cuts, and building elevations.',
    },
  },
  {
    src: '/assets/aistudio/WhatsApp_Video_2026-12-30_at_10.03.54_7e121379.mp4',
    title: {
      fr: 'Remise du Prix d’Excellence SOCI SARL (50 000 FCFA)',
      en: 'SOCI SARL Excellence Award Ceremony (50,000 FCFA)',
    },
    caption: {
      fr: 'Récompense du meilleur apprenant (Deutou Emalieu Patrick) lors de la cérémonie de remise des attestations.',
      en: 'Best student award (Deutou Emalieu Patrick) during the certificate graduation ceremony.',
    },
  },
];

export const REAL_CAMPUS_PHOTOS: ModulePhoto[] = [
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-30_at_10.03.02_40e9eae4.jpeg',
    alt: {
      fr: 'Lauréats SOCI SARL tenant leurs attestations et le certificat d’excellence',
      en: 'SOCI SARL graduates holding their certificates and excellence award',
    },
    caption: {
      fr: 'Remise d’attestations de fin de formation et certificat d’excellence (50 000 FCFA).',
      en: 'Certificate ceremony and Excellence Award (50,000 FCFA).',
    },
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-30_at_10.03.02__1__21609adf.jpeg',
    alt: {
      fr: 'Photo de groupe des apprenants diplômés avec l’équipe SOCI SARL',
      en: 'Group photo of graduated trainees with the SOCI SARL team',
    },
    caption: {
      fr: 'Lauréats et encadreurs lors de la cérémonie de fin de session chez SOCI SARL.',
      en: 'Graduates and instructors at the SOCI SARL closing ceremony.',
    },
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-30_at_10.03.02__2__d561e2b5.jpeg',
    alt: {
      fr: 'Équipe d’organisation SOCI SARL lors de la remise d’attestations',
      en: 'SOCI SARL organizers during the graduation ceremony',
    },
    caption: {
      fr: 'Équipe SOCI SARL en salle (aux couleurs bleu, orange et blanc).',
      en: 'SOCI SARL team inside our training center.',
    },
  },
];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SOCI_CONTACT.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export function formatFcfa(amount: number, lang: Lang): string {
  const formatted = amount
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, lang === 'fr' ? ' ' : ',');
  return `${formatted} FCFA`;
}

export const MODULES: ModuleItem[] = [
  {
    id: 'architecture',
    index: '01',
    title: {
      fr: 'Architecture béton',
      en: 'Concrete Architecture',
    },
    shortTitle: {
      fr: 'Architecture',
      en: 'Architecture',
    },
    software: 'Revit Architecture (+ synchronisation Lumion)',
    summary: {
      fr: 'Formation BIM complète en architecture béton : modélisation de bâtiments sur Revit Architecture, plans d’exécution, coupes, façades, nomenclatures, textures et rendu avec synchronisation Revit-Lumion.',
      en: 'Complete BIM concrete architecture training: Revit Architecture building modeling, execution drawings, sections, elevations, schedules, textures, and Revit-Lumion rendering.',
    },
    level: {
      fr: 'Aucun niveau requis',
      en: 'No level required',
    },
    duration: {
      fr: '2 mois',
      en: '2 months',
    },
    sessionsPerWeek: {
      fr: '3 séances / semaine',
      en: '3 sessions / week',
    },
    daysPrimary: {
      fr: 'Lundi, Mercredi, Vendredi',
      en: 'Monday, Wednesday, Friday',
    },
    daysAlternate: {
      fr: 'Mardi, Jeudi, Samedi (si une session est déjà en cours)',
      en: 'Tuesday, Thursday, Saturday (if a session is already running)',
    },
    startTime: {
      fr: 'À partir de 18h00',
      en: 'From 6:00 PM',
    },
    pricePromo: 85000,
    priceNormal: 100000,
    image: '/assets/aistudio/image.png_6c19a880_2K_03a4c86e.jpg',
    isRealImage: true,
    imageAlt: {
      fr: 'Maquette 3D architecturale sous Revit Architecture fournie par SOCI SARL',
      en: '3D architectural model inside Revit Architecture provided by SOCI SARL',
    },
    pdfUrl: '/assets/aistudio/PROGRAMME_BIM_ARCHITECT_YDE_e6048c39.pdf',
    pdfLabel: {
      fr: 'Télécharger le support PDF officiel (8 pages)',
      en: 'Download official PDF syllabus (8 pages)',
    },
    objectives: {
      fr: [
        'Maîtriser les normes architecturales',
        'Maîtriser les modélisations des structures',
        'Maîtriser l’établissement des plans d’exécution',
        'Sortir le devis',
        'Être efficient',
      ],
      en: [
        'Master architectural standards',
        'Master structural modeling basics',
        'Produce execution drawing sets',
        'Generate bills of quantities / estimates',
        'Work efficiently inside BIM workflows',
      ],
    },
    targetAudience: {
      fr: [
        'Étudiants',
        'Dessinateurs',
        'Techniciens',
        'Ingénieurs',
        'Responsables de bureau d’études',
        'Entrepreneurs & chefs d’équipe',
      ],
      en: [
        'Students',
        'Draftspersons',
        'Technicians',
        'Engineers',
        'Design office managers',
        'Contractors & site supervisors',
      ],
    },
    admission: {
      level: {
        fr: 'BEPC / CAP Industriel ou diplôme équivalent, ou personne travaillant déjà sur le terrain (notions de dessin technique et lecture de plans recommandées).',
        en: 'BEPC / Industrial CAP or equivalent, or active field practitioner (basic technical drawing and plan reading helpful).',
      },
      materials: {
        fr: 'Ordinateur et connexion internet.',
        en: 'Laptop / computer and internet connection.',
      },
      evaluation: {
        fr: 'Contrôle continu (quiz, exercices de modélisation, études de cas), travaux pratiques par module et projet final.',
        en: 'Continuous assessment (quizzes, modeling exercises, case studies), practical labs per unit, and final project.',
      },
      support: {
        fr: 'Installation du logiciel par le formateur après inscription, envoi de la documentation et des cours enregistrés sur Google Meet.',
        en: 'Software installation support after registration, documentation package, and recorded Google Meet sessions.',
      },
    },
    projectTypes: {
      fr: [
        'Création d’un RDC complet et aménagement intérieur',
        'Immeubles R+N, toitures, escaliers, coupes et élévations automatiques',
        'Cartouches, cotations, nomenclatures et plans d’exécution',
        'Habillage, textures, espaces verts et rendu image/vidéo (Revit–Lumion)',
      ],
      en: [
        'Full ground-floor modeling and interior layout',
        'Multi-story buildings, roofs, stairs, sections, and automatic elevations',
        'Title blocks, dimensioning, schedules, and execution sheets',
        'Materials, textures, landscaping, and image/video rendering (Revit–Lumion)',
      ],
    },
    skillsGained: {
      fr: [
        'Configuration complète de Revit Architecture (niveaux, gabarits, familles)',
        'Modélisation des murs, portes, fenêtres, planchers, toitures et mobilier',
        'Production de détails 2D, coupes 3D, cartouches et exports conformes',
        'Synchronisation Revit–Lumion pour images et vidéos de présentation',
      ],
      en: [
        'Full Revit Architecture setup (levels, templates, system families)',
        'Modeling walls, doors, windows, floors, roofs, and interior furniture',
        'Creating 2D details, 3D sections, title blocks, and compliant exports',
        'Revit–Lumion synchronization for presentation stills and videos',
      ],
    },
    syllabusGroups: [
      {
        title: {
          fr: 'Phase 1 · Mise en place & modélisation',
          en: 'Phase 1 · Setup & core modeling',
        },
        items: [
          { code: '1.1', title: { fr: 'Introduction et Revit architecture', en: 'Introduction to Revit Architecture' } },
          { code: '1.2', title: { fr: 'Installation des outils de travail', en: 'Installing working tools' } },
          { code: '1.3', title: { fr: 'Interface et configuration du projet', en: 'Interface and project configuration' } },
          { code: '1.4', title: { fr: 'Niveaux', en: 'Levels' } },
          { code: '1.5', title: { fr: 'Gabarits et familles systèmes', en: 'Templates and system families' } },
          { code: '1.6', title: { fr: 'Murs, portes, fenêtres et plancher', en: 'Walls, doors, windows, and floors' } },
          { code: '1.7', title: { fr: 'Création du RDC complet', en: 'Building the complete ground floor' } },
          { code: '1.8', title: { fr: 'Aménagement du RDC', en: 'Ground floor interior layout' } },
        ],
      },
      {
        title: {
          fr: 'Phase 2 · Vues, plans & documentation BIM',
          en: 'Phase 2 · Views, sheets & BIM documentation',
        },
        items: [
          { code: '1.9', title: { fr: 'Création des vues 3D', en: 'Creating 3D views' } },
          { code: '1.10', title: { fr: 'Coupes', en: 'Sections' } },
          { code: '1.11', title: { fr: 'Élévation automatique', en: 'Automatic elevations' } },
          { code: '1.12', title: { fr: 'Toiture', en: 'Roofing' } },
          { code: '1.13', title: { fr: 'Mobilier et cloisonnements', en: 'Furniture and partitions' } },
          { code: '1.14', title: { fr: 'Détails 2D', en: '2D details' } },
          { code: '1.15', title: { fr: 'Cartouches et mise en page', en: 'Title blocks and sheet layouts' } },
          { code: '1.16', title: { fr: 'Ajout de matériaux', en: 'Adding materials' } },
          { code: '1.17', title: { fr: 'Textures', en: 'Textures' } },
          { code: '1.18', title: { fr: 'Rendus de base', en: 'Basic rendering' } },
          { code: '1.19', title: { fr: 'Cotation et nomenclature', en: 'Dimensioning and schedules' } },
          { code: '1.20', title: { fr: 'Contrôle et conformité', en: 'Review and compliance checks' } },
          { code: '1.21', title: { fr: 'Préparation et export', en: 'Preparation and export' } },
        ],
      },
      {
        title: {
          fr: 'Phase 3 · Matériaux, Revit–Lumion & rendu',
          en: 'Phase 3 · Materials, Revit–Lumion & rendering',
        },
        items: [
          { code: '1.22', title: { fr: 'Vérification de la maquette architecturale', en: 'Architectural model verification' } },
          { code: '1.23', title: { fr: 'Mise en place de textures', en: 'Applying textures' } },
          { code: '1.24', title: { fr: 'Configuration externe et espace vert', en: 'Exterior staging and green spaces' } },
          { code: '1.25', title: { fr: 'Synchronisation de Revit-Lumion', en: 'Revit–Lumion synchronization' } },
          { code: '1.26', title: { fr: 'Matériaux', en: 'Materials' } },
          { code: '1.27', title: { fr: 'Placer des objets', en: 'Placing scene objects' } },
          { code: '1.28', title: { fr: 'Création d’images', en: 'Creating rendered images' } },
          { code: '1.29', title: { fr: 'Création rendu vidéo', en: 'Creating rendered videos' } },
          { code: '1.30', title: { fr: 'Importation de textures extérieures', en: 'Importing external textures' } },
        ],
      },
    ],
    videos: REAL_CAMPUS_VIDEOS,
    realPhotos: REAL_CAMPUS_PHOTOS,
    whatsappMessage: {
      fr: 'Bonjour SOCI SARL, je souhaite m’inscrire à la formation Architecture béton (Revit Architecture) et confirmer la prochaine session.',
      en: 'Hello SOCI SARL, I would like to register for the Concrete Architecture (Revit Architecture) training and confirm the next session.',
    },
  },
  {
    id: 'structure',
    index: '02',
    title: {
      fr: 'Calcul de structure béton',
      en: 'Concrete Structural Analysis',
    },
    shortTitle: {
      fr: 'Structure',
      en: 'Structure',
    },
    software: 'Robot Structural Analysis + Revit',
    summary: {
      fr: 'Modélisation, descente de charges, analyse et dimensionnement des structures en béton armé avec liaison BIM entre Revit et Robot.',
      en: 'Modeling, load distribution, analysis, and design of reinforced concrete structures using the Revit and Robot BIM workflow.',
    },
    level: {
      fr: 'Connaissances de base en structures requises',
      en: 'Basic knowledge of structures required',
    },
    duration: {
      fr: '2 mois',
      en: '2 months',
    },
    sessionsPerWeek: {
      fr: '3 séances / semaine',
      en: '3 sessions / week',
    },
    daysPrimary: {
      fr: 'Lundi, Mercredi, Vendredi',
      en: 'Monday, Wednesday, Friday',
    },
    daysAlternate: {
      fr: 'Mardi, Jeudi, Samedi (si une session est déjà en cours)',
      en: 'Tuesday, Thursday, Saturday (if a session is already running)',
    },
    startTime: {
      fr: 'À partir de 18h00',
      en: 'From 6:00 PM',
    },
    pricePromo: 90000,
    priceNormal: 100000,
    image: '/src/assets/images/module_structure_1798691657890.jpg',
    imageAlt: {
      fr: 'Illustration 3D d’une structure en béton armé analysée par éléments finis',
      en: '3D structural engineering illustration of a reinforced concrete frame',
    },
    pdfUrl: '/assets/aistudio/FORMATION_ROBOT_STRUCTURE0_4d68bfd3.pdf',
    pdfLabel: {
      fr: 'Télécharger le support PDF officiel (8 pages)',
      en: 'Download official PDF syllabus (8 pages)',
    },
    objectives: {
      fr: [
        'Maîtriser les normes',
        'Maîtriser le calcul de structure selon les normes',
        'Savoir optimiser sa structure',
        'Sortir les plans de ferraillage',
        'Sortir les notes de calcul',
        'Être efficient',
      ],
      en: [
        'Master structural design standards',
        'Perform structural calculations to code',
        'Optimize reinforced concrete structures',
        'Generate reinforcement drawing sets',
        'Produce structural calculation reports',
        'Work efficiently inside BIM workflows',
      ],
    },
    targetAudience: {
      fr: [
        'Étudiants',
        'Dessinateurs',
        'Techniciens',
        'Ingénieurs',
        'Responsables de bureau d’études',
      ],
      en: [
        'Students',
        'Draftspersons',
        'Technicians',
        'Engineers',
        'Design office managers',
      ],
    },
    admission: {
      level: {
        fr: 'Connaissances de base en structures. BEPC / CAP Industriel ou diplôme équivalent, ou personne travaillant déjà sur le terrain (notions de dessin technique et lecture de plans).',
        en: 'Basic knowledge of structures. BEPC / Industrial CAP or equivalent, or active field experience (technical drawing and plan reading basics).',
      },
      materials: {
        fr: 'Ordinateur et connexion internet.',
        en: 'Laptop / computer and internet connection.',
      },
      evaluation: {
        fr: 'Contrôle continu (quiz, exercices de modélisation, études de cas), travaux pratiques suivant chaque module et projet final.',
        en: 'Continuous assessment (quizzes, modeling exercises, case studies), practical labs per unit, and final project.',
      },
      support: {
        fr: 'Installation du logiciel par le formateur après inscription, envoi de la documentation et des cours enregistrés sur Google Meet.',
        en: 'Software installation support after registration, documentation package, and recorded Google Meet sessions.',
      },
    },
    projectTypes: {
      fr: [
        'Ossatures poteaux-poutres et refends en béton armé',
        'Dalles, escaliers et systèmes de fondations',
        'Modèles analytiques transférés de Revit vers Robot',
        'Notes de calcul et interprétation des sollicitations',
      ],
      en: [
        'Reinforced concrete beam-column frames and shear walls',
        'Slabs, stairs, and foundation systems',
        'Analytical models transferred from Revit to Robot',
        'Calculation reports and internal force interpretation',
      ],
    },
    skillsGained: {
      fr: [
        'Modélisation structurale sur Revit et transfert vers Robot',
        'Définition des appuis, charges et combinaisons d’actions',
        'Analyse des efforts internes et vérification des éléments en béton',
        'Validation d’un projet final de calcul de structure',
      ],
      en: [
        'Structural modeling in Revit and transfer to Robot',
        'Defining supports, loads, and load combinations',
        'Analyzing internal forces and verifying concrete members',
        'Delivering a final structural analysis project',
      ],
    },
    syllabusGroups: [
      {
        title: {
          fr: 'Partie 1 · Revit Structure',
          en: 'Part 1 · Revit Structure',
        },
        items: [
          { code: '1.1', title: { fr: 'Importation du fichier architectural', en: 'Importing the architectural file' } },
          { code: '1.2', title: { fr: 'Préparation du fichier lié', en: 'Preparing the linked file' } },
          { code: '1.3', title: { fr: 'Modélisation des amorces', en: 'Modeling starter columns' } },
          { code: '1.4', title: { fr: 'Modélisation des semelles', en: 'Modeling footings / foundations' } },
          { code: '1.5', title: { fr: 'Poteaux – poutre – dalle', en: 'Columns – beams – slabs' } },
          { code: '1.6', title: { fr: 'Création des plans de plafond', en: 'Creating ceiling plans' } },
          { code: '1.7', title: { fr: 'Motif de coupe et surface des éléments porteurs', en: 'Cut and surface patterns for load-bearing elements' } },
          { code: '1.8', title: { fr: 'Création des étiquettes (poutre – longrine – poteaux – semelles – dalles – escalier)', en: 'Tagging (beams, ground beams, columns, footings, slabs, stairs)' } },
          { code: '1.9', title: { fr: 'Coupe et détail', en: 'Sections and details' } },
          { code: '1.10', title: { fr: 'Création des plans', en: 'Creating sheets and plans' } },
          { code: '1.11', title: { fr: 'Métrés', en: 'Quantity takeoffs' } },
          { code: '1.12', title: { fr: 'Impression des plans', en: 'Printing drawings' } },
        ],
      },
      {
        title: {
          fr: 'Partie 2 · Robot Structural Analysis',
          en: 'Part 2 · Robot Structural Analysis',
        },
        items: [
          { code: '2.1', title: { fr: 'Envoi du fichier Revit dans Robot', en: 'Sending the Revit model into Robot' } },
          { code: '2.2', title: { fr: 'Prise en main du logiciel Robot', en: 'Getting started with Robot' } },
          { code: '2.3', title: { fr: 'Paramétrage du logiciel', en: 'Software settings and preferences' } },
          { code: '2.4', title: { fr: 'Choix des matériaux', en: 'Material selection' } },
          { code: '2.5', title: { fr: 'Cas des charges statiques', en: 'Static load cases' } },
          { code: '2.6', title: { fr: 'Chargement et pondération', en: 'Loads and load factors' } },
          { code: '2.7', title: { fr: 'Étude du vent', en: 'Wind analysis' } },
          { code: '2.8', title: { fr: 'Création des combinaisons des charges', en: 'Creating load combinations' } },
          { code: '2.9', title: { fr: 'Descente des charges', en: 'Load takedown / distribution' } },
          { code: '2.10', title: { fr: 'Interprétation des résultats', en: 'Interpreting analysis results' } },
          { code: '2.11', title: { fr: 'Ferraillage des éléments structuraux', en: 'Reinforcement design of structural members' } },
          { code: '2.12', title: { fr: 'Extraction des plans d’exécutions', en: 'Extracting execution drawings' } },
          { code: '2.13', title: { fr: 'Extraction des notes de calcul', en: 'Extracting calculation reports' } },
          { code: '2.14', title: { fr: 'Exporter les résultats issus de Robot dans Revit', en: 'Exporting Robot results back to Revit' } },
          { code: '2.15', title: { fr: 'Sortir les quantitatifs', en: 'Generating quantities' } },
          { code: '2.16', title: { fr: 'Sortir les plans de détail de ferraillage dans Revit issus de Robot', en: 'Detailed reinforcement drawings in Revit from Robot' } },
        ],
      },
      {
        title: {
          fr: 'Partie 3 · Robot Structural Analysis — Devis',
          en: 'Part 3 · Robot Structural Analysis — BOQ',
        },
        items: [
          { code: '3.1', title: { fr: 'Devis estimatif', en: 'Cost estimate' } },
          { code: '3.2', title: { fr: 'Devis quantitatif', en: 'Bill of quantities' } },
        ],
      },
    ],
    videos: [
      {
        src: '/assets/aistudio/WhatsApp_Video_2026-12-30_at_10.03.00_ff0ca123.mp4',
        title: {
          fr: 'Démonstration BIM : Revit Architecture → Structure → Robot & Métré',
          en: 'BIM Workflow: Revit Architecture → Structure → Robot & BOQ',
        },
        caption: {
          fr: 'Extrait officiel SOCI SARL montrant la coordination BIM entre architecture, structure, transfert vers Robot Structural Analysis et métrés automatiques.',
          en: 'Official SOCI SARL walkthrough showing BIM coordination from architecture to structure, Robot transfer, and automated quantity takeoffs.',
        },
      },
      {
        src: '/assets/aistudio/WhatsApp_Video_2026-12-30_at_10.01.53_c60e20e4.mp4',
        title: {
          fr: 'Séance pratique en salle — Métrés automatiques sur Revit',
          en: 'Live classroom session — Automated takeoffs in Revit',
        },
        caption: {
          fr: 'Cours réel chez SOCI SARL sur le calcul automatique des quantités (agglos, enduits, composition des murs) directement dans Revit.',
          en: 'Real SOCI SARL class covering automated quantity schedules (blocks, plastering, wall layers) inside Revit.',
        },
      },
    ],
    realPhotos: REAL_CAMPUS_PHOTOS,
    whatsappMessage: {
      fr: 'Bonjour SOCI SARL, je souhaite m’inscrire à la formation Calcul de structure béton (Robot + Revit) et confirmer la prochaine session.',
      en: 'Hello SOCI SARL, I would like to register for Concrete Structural Analysis (Robot + Revit) and confirm the next session.',
    },
  },
  {
    id: 'plumbing',
    index: '03',
    title: {
      fr: 'Plomberie',
      en: 'Plumbing',
    },
    shortTitle: {
      fr: 'Plomberie',
      en: 'Plumbing',
    },
    software: 'Revit MEP',
    summary: {
      fr: 'Conception et modélisation BIM des réseaux d’alimentation (eau froide/chaude), d’évacuation sanitaire, fosses septiques, calcul sanitaire et devis sur Revit MEP. Séances en ligne à partir de 19h00.',
      en: 'BIM design and modeling of cold/hot water supply, sanitary drainage, septic tanks, sanitary calculations, and BOQ in Revit MEP. Online sessions from 7:00 PM.',
    },
    level: {
      fr: 'Aucun niveau requis',
      en: 'No level required',
    },
    duration: {
      fr: '2 mois',
      en: '2 months',
    },
    sessionsPerWeek: {
      fr: '3 séances / semaine (2h sur Google Meet)',
      en: '3 sessions / week (2h on Google Meet)',
    },
    daysPrimary: {
      fr: 'Mardi, Jeudi, Samedi (en ligne)',
      en: 'Tuesday, Thursday, Saturday (online)',
    },
    daysAlternate: {
      fr: 'Lundi, Mercredi, Vendredi (selon la session en cours)',
      en: 'Monday, Wednesday, Friday (depending on active cohort)',
    },
    startTime: {
      fr: 'À partir de 19h00',
      en: 'From 7:00 PM',
    },
    startTimeHighlight: true,
    pricePromo: 85000,
    priceNormal: 150000,
    image: '/assets/aistudio/Pasted_image_268f994a.png',
    isRealImage: true,
    imageAlt: {
      fr: 'Vue 3D Revit Plomberie des réseaux eau chaude/froide et appareils sanitaires fournie par SOCI SARL',
      en: 'Revit 3D Plumbing view showing hot/cold water pipes and sanitary fixtures supplied by SOCI SARL',
    },
    pdfUrl: '/assets/aistudio/support_plomberie_BIM_f790d74d.pdf',
    pdfLabel: {
      fr: 'Télécharger le support PDF officiel (8 pages)',
      en: 'Download official PDF syllabus (8 pages)',
    },
    objectives: {
      fr: [
        'Modéliser un bâtiment 3D (R+)',
        'Faire l’installation sanitaire des équipements (toilette, cuisine, lavabos…) du niveau supérieur jusqu’au RDC',
        'Dimensionner la tuyauterie et les éléments selon le débit et les pressions',
        'Sortir les plans d’installation 2D',
        'Sortir un devis',
        'Sortir le rendu pour une bonne présentation',
        'Sortir prêt pour le terrain et savoir résoudre les problèmes techniques',
      ],
      en: [
        'Model a 3D multi-story building (R+)',
        'Install sanitary fixtures (toilets, kitchen, sinks…) from upper floors down to the ground floor',
        'Size pipes and components according to flow rates and pressure',
        'Produce 2D installation drawings',
        'Generate a bill of quantities / estimate',
        'Deliver clean presentation visuals',
        'Graduate field-ready to troubleshoot and solve site problems',
      ],
    },
    targetAudience: {
      fr: [
        'Étudiants',
        'Dessinateurs',
        'Techniciens',
        'Ingénieurs',
        'Responsables de bureau d’études',
      ],
      en: [
        'Students',
        'Draftspersons',
        'Technicians',
        'Engineers',
        'Design office managers',
      ],
    },
    admission: {
      level: {
        fr: 'BEPC / CAP Industriel ou diplôme équivalent, ou personne travaillant déjà sur le terrain (notions de dessin technique et lecture de plans).',
        en: 'BEPC / Industrial CAP or equivalent, or active field practitioner (basic technical drawing and plan reading).',
      },
      materials: {
        fr: 'Ordinateur et connexion internet.',
        en: 'Laptop / computer and internet connection.',
      },
      evaluation: {
        fr: 'Contrôle continu (quiz, exercices de modélisation, études de cas), travaux pratiques suivant chaque module et projet final.',
        en: 'Continuous assessment (quizzes, modeling exercises, case studies), practical labs per unit, and final project.',
      },
      support: {
        fr: 'Installation du logiciel par le service digital après inscription, envoi de la documentation et séances de 2h sur Google Meet enregistrées.',
        en: 'Online software installation after registration, full documentation, and recorded 2-hour Google Meet live sessions.',
      },
    },
    projectTypes: {
      fr: [
        'Réseaux d’alimentation eau froide et eau chaude sur immeuble R+2',
        'Réseaux d’évacuation des eaux usées et vannes avec colonnes montantes',
        'Fosses septiques et connexion des tuyauteries à la GTL',
        'Plans d’installation 2D, calcul sanitaire et devis quantitatif',
      ],
      en: [
        'Cold and hot water supply networks across a multi-story (R+2) building',
        'Wastewater and soil drainage networks with vertical risers',
        'Septic tanks and pipe connections to the main technical duct (GTL)',
        '2D installation sheets, sanitary sizing, and bill of quantities',
      ],
    },
    skillsGained: {
      fr: [
        'Gestion des gabarits, modèles liés et coupes sur Revit MEP',
        'Création et routage 3D de tous les réseaux sanitaires et fosses septiques',
        'Renseignement des types de tuyauterie, calcul sanitaire et quantitatifs',
        'Mise en page, impression des plans et présentation du projet final',
      ],
      en: [
        'Managing templates, linked models, and sections in Revit MEP',
        '3D modeling and routing of sanitary networks and septic tanks',
        'Configuring pipe types, sanitary calculations, and quantity takeoffs',
        'Sheet layout, printing, and presenting the final project',
      ],
    },
    syllabusGroups: [
      {
        title: {
          fr: 'Partie 1 · Revit Architecture (socle)',
          en: 'Part 1 · Revit Architecture (foundation)',
        },
        items: [
          {
            code: 'Ref.',
            title: {
              fr: 'Voir programme complet formation BIM Architecture (30 chapitres, module #/architecture)',
              en: 'See full BIM Architecture training syllabus (30 topics, module #/architecture)',
            },
          },
        ],
      },
      {
        title: {
          fr: 'Partie 2 · Revit Plomberie',
          en: 'Part 2 · Revit Plumbing',
        },
        items: [
          { code: '2.1', title: { fr: 'Installation du logiciel Revit', en: 'Installing Revit software' } },
          { code: '2.2', title: { fr: 'Présentation de l’interface et de quelques outils de création', en: 'Interface overview and core creation tools' } },
          { code: '2.3', title: { fr: 'Gestion des gabarits', en: 'Managing project templates' } },
          { code: '2.4', title: { fr: 'Importation des modèles dans Revit et gestion', en: 'Importing and managing models in Revit' } },
          { code: '2.5', title: { fr: 'Création des modèles dans Revit', en: 'Creating models in Revit' } },
          { code: '2.6', title: { fr: 'Gestion des coupes', en: 'Managing section views' } },
          { code: '2.7', title: { fr: 'Création des différents réseaux', en: 'Creating plumbing networks' } },
          { code: '2.8', title: { fr: 'Création des fosses septiques', en: 'Designing septic tanks' } },
          { code: '2.9', title: { fr: 'Connexion des tuyauteries à GTL', en: 'Connecting pipes to the GTL technical shaft' } },
          { code: '2.10', title: { fr: 'Renseignement des différents types de tuyauterie utilisés sur le projet', en: 'Specifying pipe types across the project' } },
          { code: '2.11', title: { fr: 'Génération des quantitatifs', en: 'Generating quantity takeoffs' } },
          { code: '2.12', title: { fr: 'Calcul sanitaire', en: 'Sanitary calculations and sizing' } },
          { code: '2.13', title: { fr: 'Mise en page et impression', en: 'Sheet layout and printing' } },
        ],
      },
    ],
    videosHeading: {
      fr: 'Démonstration pratique — Projet sanitaire R+2 sur Revit',
      en: 'Practical demo — R+2 building plumbing project in Revit',
    },
    videos: [
      {
        src: '/assets/aistudio/WhatsApp_Video_2026-12-30_at_10.18.39_b546e26d.mp4',
        title: {
          fr: 'Installation sanitaire complète d’un immeuble R+2 sur Revit MEP',
          en: 'Complete sanitary installation of an R+2 building in Revit MEP',
        },
        caption: {
          fr: 'Extrait réel SOCI SARL : château d’eau en toiture, colonnes d’alimentation eau froide/chaude et évacuations sanitaires dimensionnées sur 3 niveaux.',
          en: 'Real SOCI SARL project clip: rooftop water tank, hot/cold water supply risers, and sized sanitary drainage across 3 floors.',
        },
      },
    ],
    realPhotos: REAL_CAMPUS_PHOTOS,
    whatsappMessage: {
      fr: 'Bonjour SOCI SARL, je souhaite m’inscrire à la formation Plomberie (Revit MEP, dès 19h) et confirmer la prochaine session.',
      en: 'Hello SOCI SARL, I would like to register for the Plumbing training (Revit MEP, from 7:00 PM) and confirm the next session.',
    },
  },
  {
    id: 'electricity',
    index: '04',
    title: {
      fr: 'Électricité',
      en: 'Electricity',
    },
    shortTitle: {
      fr: 'Électricité',
      en: 'Electricity',
    },
    software: 'Revit MEP',
    summary: {
      fr: 'Modélisation et câblage BIM des installations électriques sur Revit MEP : disjoncteurs, tableaux, circuits, éclairage, plan unifilaire, planification PERT/GANTT, plugins PyRevit et devis.',
      en: 'BIM modeling and wiring of electrical installations in Revit MEP: breakers, panels, circuits, lighting, single-line diagrams, PERT/GANTT scheduling, PyRevit plugins, and BOQ.',
    },
    level: {
      fr: 'Aucun niveau requis',
      en: 'No level required',
    },
    duration: {
      fr: '2 mois',
      en: '2 months',
    },
    sessionsPerWeek: {
      fr: '3 séances / semaine',
      en: '3 sessions / week',
    },
    daysPrimary: {
      fr: 'Mardi, Jeudi, Vendredi',
      en: 'Tuesday, Thursday, Friday',
    },
    daysAlternate: {
      fr: 'Lundi, Mercredi, Vendredi (ou Mar/Jeu/Sam selon la session)',
      en: 'Monday, Wednesday, Friday (or Tue/Thu/Sat depending on cohort)',
    },
    startTime: {
      fr: 'À partir de 18h00',
      en: 'From 6:00 PM',
    },
    pricePromo: 85000,
    priceNormal: 150000,
    image: '/assets/aistudio/image_863fdf4b.png',
    isRealImage: true,
    imageAlt: {
      fr: 'Plan électrique BIM (éclairage, climatisation, ventilateurs, tableaux MDB/DB) fourni par SOCI SARL',
      en: 'BIM electrical layout plan (lighting, AC, fans, MDB/DB panels) supplied by SOCI SARL',
    },
    pdfUrl: '/assets/aistudio/PROGRAMME_REVIT_ELECT_53a88a0f.pdf',
    pdfLabel: {
      fr: 'Télécharger le support PDF officiel (8 pages)',
      en: 'Download official PDF syllabus (8 pages)',
    },
    objectives: {
      fr: [
        'Modéliser un bâtiment 3D (R+)',
        'Faire le câblage électrique des équipements du niveau supérieur jusqu’au RDC',
        'Dimensionner les câblages et éléments selon la puissance',
        'Sortir les plans d’installation 2D de câblage niveau par niveau et élévation',
      ],
      en: [
        'Model a 3D multi-story building (R+)',
        'Wire electrical equipment from upper floors down to the ground floor',
        'Size cables and electrical components based on power loads',
        'Produce 2D wiring installation drawings by floor and elevation',
      ],
    },
    targetAudience: {
      fr: [
        'Étudiants',
        'Dessinateurs',
        'Techniciens',
        'Ingénieurs',
        'Responsables de bureau d’études',
      ],
      en: [
        'Students',
        'Draftspersons',
        'Technicians',
        'Engineers',
        'Design office managers',
      ],
    },
    admission: {
      level: {
        fr: 'BEPC / CAP Industriel ou diplôme équivalent, ou personne travaillant déjà sur le terrain (notions de dessin technique et lecture de plans).',
        en: 'BEPC / Industrial CAP or equivalent, or active field practitioner (basic technical drawing and plan reading).',
      },
      materials: {
        fr: 'Ordinateur et connexion internet.',
        en: 'Laptop / computer and internet connection.',
      },
      evaluation: {
        fr: 'Contrôle continu (quiz, exercices de modélisation, études de cas), travaux pratiques suivant chaque module et projet final.',
        en: 'Continuous assessment (quizzes, modeling exercises, case studies), practical labs per unit, and final project.',
      },
      support: {
        fr: 'Installation du logiciel par le formateur en présentiel ou le service digital en ligne après inscription, documentation et séances Google Meet enregistrées.',
        en: 'Software installation in person or remotely after registration, documentation package, and recorded Google Meet sessions.',
      },
    },
    projectTypes: {
      fr: [
        'Plans d’éclairage, ventilateurs, climatiseurs et prises (tableaux MDB/DB)',
        'Schémas de circuits étiquetés, éclairage de sécurité (BAES) et plan unifilaire',
        'Planification de projet électrique (PERT, GANTT, chemin critique)',
        'Métrés et devis multi-lots avec plugins PyRevit',
      ],
      en: [
        'Lighting, fan, AC, and power outlet layouts (MDB/DB panels)',
        'Tagged circuit drawings, emergency lighting (BAES), and single-line diagrams',
        'Project scheduling (PERT, GANTT, critical path)',
        'Quantity takeoffs and multi-discipline estimates using PyRevit',
      ],
    },
    skillsGained: {
      fr: [
        'Configuration des gabarits, familles systèmes, disjoncteurs et tableaux sur Revit',
        'Conception des circuits d’éclairage, prises, interrupteurs et plans unifilaires',
        'Planification des travaux (PERT, GANTT, jalons et gestion des délais)',
        'Automatisation du métré avec PyRevit et devis architecture / plomberie / électricité',
      ],
      en: [
        'Setting up templates, system families, breakers, and panels in Revit',
        'Designing lighting, socket, switch circuits, and single-line diagrams',
        'Scheduling works (PERT, GANTT, milestones, and timelines)',
        'Automating takeoffs with PyRevit and multi-trade estimates',
      ],
    },
    syllabusGroups: [
      {
        title: {
          fr: 'Revit Électricité (1.1 – 1.7)',
          en: 'Revit Electrical (1.1 – 1.7)',
        },
        items: [
          { code: '1.1', title: { fr: 'Revit électricité – principes', en: 'Revit Electrical – core principles' } },
          { code: '1.2', title: { fr: 'Interface et configuration du projet', en: 'Interface and project configuration' } },
          { code: '1.3', title: { fr: 'Gabarits et familles systèmes', en: 'Templates and system families' } },
          { code: '1.4', title: { fr: 'Disjoncteurs, Tableaux, Circuits', en: 'Breakers, panels, and circuits' } },
          { code: '1.5', title: { fr: 'Éclairage, prises', en: 'Lighting and power outlets' } },
          { code: '1.6', title: { fr: 'Interrupteurs, plan unifilaire', en: 'Switches and single-line diagram' } },
          { code: '1.7', title: { fr: 'Normes de sécurité', en: 'Safety standards' } },
        ],
      },
      {
        title: {
          fr: 'Planification & suivi (1.8 – 1.13)',
          en: 'Planning & scheduling (1.8 – 1.13)',
        },
        items: [
          { code: '1.8', title: { fr: 'Introduction à la planification', en: 'Introduction to planning' } },
          { code: '1.9', title: { fr: 'Méthode PERT et GANTT', en: 'PERT and GANTT methods' } },
          { code: '1.10', title: { fr: 'Création d’un planning', en: 'Creating a project schedule' } },
          { code: '1.11', title: { fr: 'Suivi, jalon', en: 'Tracking and milestones' } },
          { code: '1.12', title: { fr: 'Chemin critique', en: 'Critical path analysis' } },
          { code: '1.13', title: { fr: 'Gestion des délais', en: 'Schedule and deadline control' } },
        ],
      },
      {
        title: {
          fr: 'Métrés, PyRevit & devis (1.14 – 1.19)',
          en: 'Takeoffs, PyRevit & BOQ (1.14 – 1.19)',
        },
        items: [
          { code: '1.14', title: { fr: 'Notion de métré', en: 'Quantity takeoff fundamentals' } },
          { code: '1.15', title: { fr: 'Plugins PyRevit', en: 'PyRevit plugins' } },
          { code: '1.16', title: { fr: 'Devis projet architectural', en: 'Architectural project estimate' } },
          { code: '1.17', title: { fr: 'Architecture', en: 'Architecture quantities' } },
          { code: '1.18', title: { fr: 'Plomberie', en: 'Plumbing quantities' } },
          { code: '1.19', title: { fr: 'Électricité', en: 'Electrical quantities' } },
        ],
      },
    ],
    projectPhotos: [
      {
        src: '/assets/aistudio/image_863fdf4b.png',
        alt: {
          fr: 'Plan électrique complet avec tableau principal MDB, tableaux divisionnaires DB, éclairage, climatisation et ventilateurs',
          en: 'Complete electrical plan showing MDB main panel, DB sub-panels, lighting, AC units, and ceiling fans',
        },
        caption: {
          fr: 'Plan d’éclairage et alimentation : tableau général MDB, tableaux DB, climatiseurs et ventilateurs.',
          en: 'Lighting and power distribution plan: MDB main board, DB sub-boards, AC, and ceiling fans.',
        },
      },
      {
        src: '/assets/aistudio/image_3bf3655a.png',
        alt: {
          fr: 'Plan électrique d’exécution détaillé avec circuits étiquetés ECL, éclairage de sécurité BAES et TGS PK',
          en: 'Detailed electrical execution plan with tagged ECL circuits, BAES emergency lights, and TGS PK feed',
        },
        caption: {
          fr: 'Plan d’exécution étiqueté : circuits d’éclairage ECL, blocs de secours BAES et alimentation TGS PK.',
          en: 'Tagged execution drawing: ECL lighting circuits, BAES emergency units, and TGS PK supply.',
        },
      },
    ],
    whatsappMessage: {
      fr: 'Bonjour SOCI SARL, je souhaite m’inscrire à la formation Électricité (Revit MEP) et confirmer la prochaine session.',
      en: 'Hello SOCI SARL, I would like to register for the Electricity training (Revit MEP) and confirm the next session.',
    },
  },
  {
    id: 'rendering',
    index: '05',
    title: {
      fr: 'Rendu 3D',
      en: '3D Rendering',
    },
    shortTitle: {
      fr: 'Rendu 3D',
      en: '3D Rendering',
    },
    software: 'Lumion',
    summary: {
      fr: 'Visualisation architecturale photoréaliste en temps réel avec Lumion : matériaux, éclairage naturel, aménagement paysager, images et animations.',
      en: 'Photorealistic real-time architectural visualization with Lumion: materials, daylighting, landscaping, stills, and walkthrough animations.',
    },
    level: {
      fr: 'Aucun niveau requis',
      en: 'No level required',
    },
    duration: {
      fr: '2 mois',
      en: '2 months',
    },
    sessionsPerWeek: {
      fr: '3 séances / semaine',
      en: '3 sessions / week',
    },
    daysPrimary: {
      fr: 'Lundi, Mercredi, Vendredi',
      en: 'Monday, Wednesday, Friday',
    },
    daysAlternate: {
      fr: 'Mardi, Jeudi, Samedi (si une session est déjà en cours)',
      en: 'Tuesday, Thursday, Saturday (if a session is already running)',
    },
    startTime: {
      fr: 'À partir de 18h00',
      en: 'From 6:00 PM',
    },
    pricePromo: null,
    priceNormal: null,
    priceNote: {
      fr: 'Tarif communiqué sur WhatsApp',
      en: 'Price shared on WhatsApp',
    },
    image: '/assets/aistudio/WhatsApp_Image_2026-12-30_at_10.38.10__1__651cbde2.jpeg',
    isRealImage: true,
    imageAlt: {
      fr: 'Rendu architectural 3D réaliste d’une villa contemporaine en bois et verre fourni par SOCI SARL',
      en: 'Photorealistic 3D architectural render of a contemporary wood and glass villa supplied by SOCI SARL',
    },
    projectTypes: {
      fr: [
        'Perspectives extérieures de villas et d’immeubles',
        'Scènes intérieures avec éclairage artificiel et naturel',
        'Aménagements de cours, végétation et voirie',
        'Vidéos de présentation architecturale',
      ],
      en: [
        'Exterior perspectives of villas and multi-story buildings',
        'Interior scenes with natural and artificial lighting',
        'Courtyard, landscaping, and site context staging',
        'Architectural presentation videos',
      ],
    },
    skillsGained: {
      fr: [
        'Import et préparation de maquettes architecturales dans Lumion',
        'Paramétrage des matériaux, réflexions, ciel et éclairage',
        'Habillage réaliste des scènes extérieures et intérieures',
        'Export d’images haute définition et séquences vidéo',
      ],
      en: [
        'Importing and preparing architectural models in Lumion',
        'Setting up materials, reflections, sky, and lighting',
        'Realistic staging of exterior and interior scenes',
        'Exporting high-resolution stills and video sequences',
      ],
    },
    projectPhotos: [
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-30_at_10.38.10__1__651cbde2.jpeg',
        alt: {
          fr: 'Rendu 3D extérieur d’une villa contemporaine avec façade vitrée et parements bois',
          en: '3D exterior render of a contemporary villa with glazed facades and wood cladding',
        },
        caption: {
          fr: 'Perspective extérieure jour : vitrages, réflexions, parements bois et aménagement paysager.',
          en: 'Daylight exterior perspective: glazing, reflections, timber cladding, and landscaping.',
        },
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-30_at_10.38.10_b6cc2166.jpeg',
        alt: {
          fr: 'Rendu 3D extérieur d’une villa minimaliste blanche avec terrasse en bois et jardin',
          en: '3D exterior render of a minimalist white villa with wooden deck and garden',
        },
        caption: {
          fr: 'Villa moderne blanche : gestion de la lumière naturelle, ombres douces, terrasse bois et pavage.',
          en: 'Modern white villa: natural daylighting, soft shadows, wood deck, and stone paving.',
        },
      },
    ],
    realPhotos: REAL_CAMPUS_PHOTOS,
    whatsappMessage: {
      fr: 'Bonjour SOCI SARL, je souhaite connaître le tarif promotionnel et le programme PDF de la formation Rendu 3D (Lumion).',
      en: 'Hello SOCI SARL, I would like to ask about the promotional price and PDF syllabus for the 3D Rendering training (Lumion).',
    },
  },
];

export interface TrainingPack {
  id: string;
  label: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  included: {
    fr: string[];
    en: string[];
  };
  pricePromo: number;
  priceNormal: number;
  featured?: boolean;
  whatsappMessage: LocalizedText;
}

export const PACKS_PDF_URL =
  '/assets/aistudio/Offre_de_formation_Soci_Ingenierie_V2_ea1d6bcb.pdf';

export const EXTRA_COMBINED_TRACK = {
  title: {
    fr: 'Autre parcours : Calcul de structure + BIM',
    en: 'Additional track: Structural Analysis + BIM',
  },
  price: 270000,
  whatsappMessage: {
    fr: 'Bonjour SOCI SARL, je souhaite des informations sur le parcours Calcul de structure + BIM à 270 000 FCFA.',
    en: 'Hello SOCI SARL, I would like information about the Structural Analysis + BIM track at 270,000 FCFA.',
  },
};

export const TRAINING_PACKS: TrainingPack[] = [
  {
    id: 'formule-1',
    label: { fr: 'Formule 1', en: 'Pack 1' },
    title: {
      fr: 'Architecture + Calcul de structure + BIM',
      en: 'Architecture + Structural Analysis + BIM',
    },
    description: {
      fr: 'Un parcours qui associe la conception architecturale, le calcul de structure et l’approche BIM.',
      en: 'A combined path bringing together architectural design, structural analysis, and BIM methodology.',
    },
    included: {
      fr: ['Architecture', 'Calcul de structure', 'Approche BIM'],
      en: ['Architecture', 'Structural Analysis', 'BIM workflow'],
    },
    pricePromo: 250000,
    priceNormal: 350000,
    whatsappMessage: {
      fr: 'Bonjour SOCI SARL, je suis intéressé(e) par la Formule 1 (Architecture + Calcul de structure + BIM) à 250 000 FCFA.',
      en: 'Hello SOCI SARL, I am interested in Pack 1 (Architecture + Structural Analysis + BIM) at 250,000 FCFA.',
    },
  },
  {
    id: 'formule-2',
    label: { fr: 'Formule 2', en: 'Pack 2' },
    title: {
      fr: 'Architecture + Plomberie + Électricité',
      en: 'Architecture + Plumbing + Electricity',
    },
    description: {
      fr: 'Une combinaison qui permet d’aborder l’architecture et plusieurs lots techniques du bâtiment.',
      en: 'A combination covering architecture alongside core MEP building trades.',
    },
    included: {
      fr: ['Architecture', 'Plomberie', 'Électricité'],
      en: ['Architecture', 'Plumbing', 'Electricity'],
    },
    pricePromo: 200000,
    priceNormal: 300000,
    whatsappMessage: {
      fr: 'Bonjour SOCI SARL, je suis intéressé(e) par la Formule 2 (Architecture + Plomberie + Électricité) à 200 000 FCFA.',
      en: 'Hello SOCI SARL, I am interested in Pack 2 (Architecture + Plumbing + Electricity) at 200,000 FCFA.',
    },
  },
  {
    id: 'formule-3',
    label: { fr: 'Formule 3', en: 'Pack 3' },
    title: {
      fr: 'Parcours complet',
      en: 'Complete Track',
    },
    description: {
      fr: 'Architecture + Plomberie + Électricité + Calcul de structure + BIM pour une maîtrise globale du projet BTP.',
      en: 'Architecture + Plumbing + Electricity + Structural Analysis + BIM for complete end-to-end project mastery.',
    },
    included: {
      fr: [
        'Architecture',
        'Plomberie',
        'Électricité',
        'Calcul de structure',
        'Approche BIM',
      ],
      en: [
        'Architecture',
        'Plumbing',
        'Electricity',
        'Structural Analysis',
        'BIM workflow',
      ],
    },
    pricePromo: 350000,
    priceNormal: 550000,
    featured: true,
    whatsappMessage: {
      fr: 'Bonjour SOCI SARL, je suis intéressé(e) par la Formule 3 — Parcours complet (350 000 FCFA).',
      en: 'Hello SOCI SARL, I am interested in Pack 3 — Complete Track (350,000 FCFA).',
    },
  },
];

export const LOCATIONS = [
  {
    id: 'douala',
    title: { fr: 'Douala', en: 'Douala' },
    format: { fr: 'Direction générale · Présentiel', en: 'Head office · In-person' },
    address: {
      fr: 'Sable Bonamoussadi, face Ad-Lucem',
      en: 'Sable Bonamoussadi, opposite Ad-Lucem',
    },
  },
  {
    id: 'yaounde',
    title: { fr: 'Yaoundé', en: 'Yaoundé' },
    format: { fr: 'Antenne · Présentiel', en: 'Branch · In-person' },
    address: {
      fr: 'Montée Madison, Essos, face école primaire bilingue Good News',
      en: 'Montée Madison, Essos, opposite Good News bilingual primary school',
    },
  },
  {
    id: 'online',
    title: { fr: 'En ligne', en: 'Online' },
    format: { fr: 'Google Meet', en: 'Google Meet' },
    address: {
      fr: 'Séances en direct sur Google Meet avec cours enregistrés',
      en: 'Live sessions on Google Meet with recorded classes',
    },
  },
];

export const JOURNEY_STEPS = [
  {
    step: '01',
    title: { fr: 'Inscription', en: 'Registration' },
    description: {
      fr: 'Remplissez le formulaire officiel en ligne et réglez les frais d’inscription promotionnels de 15 000 FCFA (au lieu de 40 000 FCFA).',
      en: 'Complete the official online form and pay the promotional registration fee of 15,000 FCFA (normally 40,000 FCFA).',
    },
  },
  {
    step: '02',
    title: { fr: 'Affectation au groupe', en: 'Group assignment' },
    description: {
      fr: 'Installation du logiciel par le formateur et accès au groupe Lun/Mer/Ven (ou Mar/Jeu/Sam si une session est déjà en cours).',
      en: 'Software installation support and placement into the Mon/Wed/Fri group (or Tue/Thu/Sat if a session is already running).',
    },
  },
  {
    step: '03',
    title: { fr: '2 mois de pratique', en: '2 months of training' },
    description: {
      fr: '3 séances par semaine dès 18h00 (19h00 pour la plomberie). Paiement en deux tranches : 70 % puis 30 %.',
      en: '3 sessions per week starting at 6:00 PM (7:00 PM for plumbing). Tuition paid in two installments: 70% then 30%.',
    },
  },
  {
    step: '04',
    title: { fr: 'Projet de fin de formation', en: 'Final project' },
    description: {
      fr: 'Contrôle continu, travaux pratiques et présentation du projet final devant le bureau d’études.',
      en: 'Continuous assessment, practical exercises, and presentation of your final project.',
    },
  },
  {
    step: '05',
    title: { fr: 'Attestation', en: 'Certificate' },
    description: {
      fr: 'Remise de votre attestation de fin de formation après validation du projet final.',
      en: 'Receive your certificate of completion once your final project is completed.',
    },
  },
];

export const WHY_SOCI = [
  {
    index: '01',
    title: {
      fr: 'Un bureau d’études en activité',
      en: 'An active design office',
    },
    description: {
      fr: 'SOCI SARL accompagne entreprises et particuliers en génie civil, conception et maintenance industrielle tout en formant sur les logiciels CAO/DAO.',
      en: 'SOCI SARL supports businesses and individuals in civil engineering, industrial design, and maintenance while training on CAD/BIM software.',
    },
  },
  {
    index: '02',
    title: {
      fr: 'Installation & suivi de A à Z',
      en: 'Software setup & end-to-end coaching',
    },
    description: {
      fr: 'Installation des logiciels par le formateur après inscription, documentation fournie, exercices pratiques et accompagnement jusqu’à la maîtrise.',
      en: 'Instructors help install the software after registration, provide documentation, practical labs, and guidance through completion.',
    },
  },
  {
    index: '03',
    title: {
      fr: 'Douala, Yaoundé ou en ligne avec enregistrements',
      en: 'Douala, Yaoundé, or online with recordings',
    },
    description: {
      fr: 'Suivez les cours en présentiel dans nos deux centres ou à distance sur Google Meet avec accès aux cours enregistrés.',
      en: 'Attend in person at either of our two centers or join live on Google Meet with recorded classes.',
    },
  },
  {
    index: '04',
    title: {
      fr: 'Paiement échelonné et tarifs promotionnels',
      en: 'Split payment and promotional fees',
    },
    description: {
      fr: 'Inscription à 15 000 FCFA (au lieu de 40 000 FCFA), réductions sur les frais de formation et règlement en deux fois : 70 % puis 30 %.',
      en: 'Registration at 15,000 FCFA (normally 40,000 FCFA), promotional module tuition, and payment in two steps: 70% then 30%.',
    },
  },
];

export const FAQ_ITEMS = [
  {
    q: {
      fr: 'Quels sont les jours et horaires des formations ?',
      en: 'What are the training days and hours?',
    },
    a: {
      fr: 'Chaque module dure 2 mois à raison de 3 séances par semaine : Lundi, Mercredi et Vendredi. Si une session est déjà en cours, le nouveau groupe passe sur Mardi, Jeudi et Samedi. Les cours débutent à 18h00 (à 19h00 pour la plomberie).',
      en: 'Each module lasts 2 months with 3 sessions per week: Monday, Wednesday, and Friday. If a session is already running, the new group uses Tuesday, Thursday, and Saturday. Classes start at 6:00 PM (7:00 PM for plumbing).',
    },
  },
  {
    q: {
      fr: 'Comment régler les frais de formation à distance ?',
      en: 'How can I pay for training remotely?',
    },
    a: {
      fr: 'Vous pouvez régler via Mobile Money (+237 677 171 966), Orange Money (+237 694 098 084), Wave, Western Union, Ria ou Express Union au nom de MODJO POUOKAMDASI Clinton. Veuillez d’abord consulter la Direction pour autorisation avant tout envoi, puis transmettre la capture d’écran sur WhatsApp.',
      en: 'You can pay via Mobile Money (+237 677 171 966), Orange Money (+237 694 098 084), Wave, Western Union, Ria, or Express Union under the name MODJO POUOKAMDASI Clinton. Contact Management for authorization before sending, then share your receipt screenshot on WhatsApp.',
    },
  },
  {
    q: {
      fr: 'Puis-je suivre la formation à distance si je ne suis pas à Douala ou Yaoundé ?',
      en: 'Can I attend remotely if I am not in Douala or Yaoundé?',
    },
    a: {
      fr: 'Oui. Les formations sont aussi dispensées en ligne sur Google Meet et les séances sont enregistrées pour que vous puissiez réviser.',
      en: 'Yes. Training is also delivered live online via Google Meet, with classes recorded so you can review them.',
    },
  },
  {
    q: {
      fr: 'Faut-il déjà un niveau technique pour s’inscrire ?',
      en: 'Do I need prior technical knowledge to register?',
    },
    a: {
      fr: 'Aucun niveau n’est requis pour Architecture béton, Plomberie, Électricité et Rendu 3D. Seul le module Calcul de structure béton demande des connaissances de base en structures.',
      en: 'No prior level is required for Concrete Architecture, Plumbing, Electricity, and 3D Rendering. Only Concrete Structural Analysis requires basic knowledge of structures.',
    },
  },
  {
    q: {
      fr: 'Reçoit-on une attestation à la fin ?',
      en: 'Do I receive a certificate at the end?',
    },
    a: {
      fr: 'Oui. Chaque formation se termine par un projet de fin de formation, suivi de la remise d’une attestation de fin de formation.',
      en: 'Yes. Every training ends with a final project, followed by a certificate of completion.',
    },
  },
  {
    q: {
      fr: 'Où télécharger le programme détaillé PDF ?',
      en: 'Where can I download the detailed PDF syllabus?',
    },
    a: {
      fr: 'Les programmes officiels complets (PDF 8 pages) sont téléchargeables directement sur les pages Architecture béton (#/architecture), Calcul de structure béton (#/structure), Plomberie (#/plumbing) et Électricité (#/electricity). Le PDF du module Rendu 3D est disponible sur demande via WhatsApp.',
      en: 'Official 8-page PDF syllabuses are directly downloadable on Concrete Architecture (#/architecture), Concrete Structural Analysis (#/structure), Plumbing (#/plumbing), and Electricity (#/electricity). The 3D Rendering PDF can be requested on WhatsApp.',
    },
  },
];

export const UI = {
  nav: {
    programs: { fr: 'Formations', en: 'Programs' },
    gallery: { fr: 'Galerie', en: 'Gallery' },
    method: { fr: 'Parcours', en: 'Process' },
    faq: { fr: 'FAQ', en: 'FAQ' },
    register: { fr: 'S’inscrire', en: 'Register' },
  },
  hero: {
    eyebrow: {
      fr: 'Bureau d’études · Génie civil & Conception industrielle · Formations',
      en: 'Design office · Civil engineering & Industrial design · Training',
    },
    headline: {
      fr: 'La SOlution de vos Conceptions Industrielles',
      en: 'La SOlution de vos Conceptions Industrielles',
    },
    subheadline: {
      fr: 'Formez-vous sur les logiciels BIM et de rendu 3D au sein d’un bureau d’études. 5 modules pratiques à Douala, Yaoundé et en ligne sur Google Meet.',
      en: 'Build practical BIM and 3D rendering skills inside an active design office. 5 hands-on modules in Douala, Yaoundé, and online via Google Meet.',
    },
    primaryCta: {
      fr: 'Voir les 5 modules',
      en: 'Explore 5 modules',
    },
    secondaryCta: {
      fr: 'S’inscrire au formulaire',
      en: 'Open registration form',
    },
  },
  factsBar: [
    {
      value: '5',
      label: { fr: 'Modules spécialisés', en: 'Specialized modules' },
      sub: { fr: 'Revit, Robot, Lumion', en: 'Revit, Robot, Lumion' },
    },
    {
      value: '2 mois',
      label: { fr: '3 séances / semaine', en: '3 sessions / week' },
      sub: { fr: 'Dès 18h (plomberie 19h)', en: 'From 6 PM (plumbing 7 PM)' },
    },
    {
      value: '15 000 FCFA',
      label: { fr: 'Inscription promo', en: 'Promo registration' },
      sub: { fr: 'Au lieu de 40 000 FCFA', en: 'Normally 40,000 FCFA' },
    },
    {
      value: '70% / 30%',
      label: { fr: 'Paiement échelonné', en: 'Split payment' },
      sub: { fr: 'Douala, Yaoundé & en ligne', en: 'Douala, Yaoundé & online' },
    },
  ],
  sections: {
    modulesTitle: {
      fr: 'Choisissez votre module de formation',
      en: 'Choose your training module',
    },
    modulesSubtitle: {
      fr: 'Chaque module possède son propre lien direct à partager. Les programmes PDF officiels complets sont déjà en ligne pour Architecture béton, Calcul de structure béton, Plomberie et Électricité.',
      en: 'Each module has its own shareable direct link. Full official PDF syllabuses are already live for Concrete Architecture, Concrete Structural Analysis, Plumbing, and Electricity.',
    },
    galleryTitle: {
      fr: 'Aperçu des disciplines et maquettes',
      en: 'Disciplines and model showcase',
    },
    galleryNote: {
      fr: 'Les visuels Architecture, Plomberie, Électricité et Rendu 3D proviennent directement des éléments fournis par SOCI SARL ; Calcul de structure affiche encore une illustration en attendant une image statique réelle.',
      en: 'Architecture, Plumbing, Electricity, and 3D Rendering visuals are directly supplied by SOCI SARL; Concrete Structural Analysis still shows an illustration until a static real project image is shared.',
    },
    whyTitle: {
      fr: 'Pourquoi choisir SOCI SARL ?',
      en: 'Why choose SOCI SARL?',
    },
    journeyTitle: {
      fr: 'De l’inscription à l’attestation',
      en: 'From registration to certificate',
    },
    pricingTitle: {
      fr: 'Tarifs promotionnels en FCFA',
      en: 'Promotional pricing in FCFA',
    },
    pricingSubtitle: {
      fr: 'Frais d’inscription promotionnels : 15 000 FCFA (au lieu de 40 000 FCFA). Frais de formation payables en deux tranches : 70 % puis 30 %.',
      en: 'Promotional registration fee: 15,000 FCFA (normally 40,000 FCFA). Training tuition payable in two installments: 70% then 30%.',
    },
    testimonialsTitle: {
      fr: 'Témoignages d’apprenants',
      en: 'Trainee testimonials',
    },
    testimonialsEmptyTitle: {
      fr: 'Avis écrits vérifiés en cours d’ajout',
      en: 'Verified written reviews coming soon',
    },
    testimonialsEmptyBody: {
      fr: 'Découvrez dès maintenant nos photos et vidéos réelles de remise d’attestations et de séance pratique ci-dessus. Aucun témoignage écrit n’est inventé : les citations authentiques seront publiées dès réception.',
      en: 'Explore our real certificate ceremony photos and live classroom video clips above. No written testimonials are invented—verified quotes will be published once supplied.',
    },
    contactTitle: {
      fr: 'Nos centres & contact direct',
      en: 'Our centers & direct contact',
    },
    faqTitle: {
      fr: 'Questions fréquentes',
      en: 'Frequently asked questions',
    },
  },
  labels: {
    viewModule: { fr: 'Voir le module', en: 'View module' },
    copyLink: { fr: 'Copier le lien direct', en: 'Copy direct link' },
    linkCopied: { fr: 'Lien copié !', en: 'Link copied!' },
    backToAll: { fr: 'Tous les modules', en: 'All modules' },
    askWhatsApp: { fr: 'Demander sur WhatsApp', en: 'Ask on WhatsApp' },
    registerNow: { fr: 'S’inscrire maintenant', en: 'Register now' },
    normally: { fr: 'au lieu de', en: 'normally' },
    software: { fr: 'Logiciel', en: 'Software' },
    level: { fr: 'Niveau requis', en: 'Required level' },
    duration: { fr: 'Durée', en: 'Duration' },
    schedule: { fr: 'Jours & heure', en: 'Days & time' },
    locations: { fr: 'Formats', en: 'Formats' },
    registrationFee: { fr: 'Frais d’inscription', en: 'Registration fee' },
    tuition: { fr: 'Formation', en: 'Tuition' },
    firstInstallment: { fr: '1re tranche (70 %)', en: '1st installment (70%)' },
    secondInstallment: { fr: '2e tranche (30 %)', en: '2nd installment (30%)' },
    allFilter: { fr: 'Tous', en: 'All' },
    directLinkLabel: { fr: 'Lien direct de ce module', en: 'Direct link for this module' },
    syllabusPendingTitle: {
      fr: 'Programme détaillé (PDF) à joindre',
      en: 'Detailed syllabus (PDF) awaiting upload',
    },
    syllabusPendingBody: {
      fr: 'Envoyez le PDF officiel de ce module pour l’afficher ici. En attendant, les clients peuvent le demander directement sur WhatsApp.',
      en: 'Send the official PDF for this module to display it here. Meanwhile, visitors can request it directly on WhatsApp.',
    },
    videosPendingTitle: {
      fr: 'Vidéos pratiques à intégrer',
      en: 'Practical videos awaiting upload',
    },
    videosPendingBody: {
      fr: 'Cet espace est réservé aux vidéos réelles de ce module. Envoyez vos séquences pratiques pour les publier ici.',
      en: 'This space is reserved for real video clips of this module. Send your practical footage to publish it here.',
    },
    requestPdfWhatsApp: {
      fr: 'Recevoir le PDF sur WhatsApp',
      en: 'Request PDF on WhatsApp',
    },
    requestVideoWhatsApp: {
      fr: 'Demander un extrait vidéo',
      en: 'Request video preview',
    },
    otherModules: {
      fr: 'Découvrir les autres modules',
      en: 'Explore other modules',
    },
    illustrationCaption: {
      fr: 'Illustration du domaine — photos réelles des projets SOCI SARL à insérer',
      en: 'Domain illustration — real SOCI SARL project photos to be added',
    },
    realAssetCaption: {
      fr: 'Visuel officiel fourni par SOCI SARL',
      en: 'Official visual supplied by SOCI SARL',
    },
    whatsappTooltip: {
      fr: 'Écrire sur WhatsApp',
      en: 'Chat on WhatsApp',
    },
  },
};

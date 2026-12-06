const LOGOS = {
  site:          "logo-full.png",
  favicon:       "favicon-icon.png",

  diba:          "diba.png",
  dicm:          "dicm.png",
  dioa:          "dioa.png",
  iconicDesktop: "iconic-desktop.png",
  chakchoka:     "chakchoka.png",
  raccourcisArche: "raccourcis-arche.png",
};

const PROFILE = {
  githubUsername: "Bilel-Ben-Jmaa",
  name: "Bilel Ben Jmaa",
  role: "Ingénieur en génie civil",
  school: "ENIS · Sfax, Tunisie",
  chips: ["Créativité", "Innovation", "Précision"],
  tagline:
    "Je relie le calcul de structures et la programmation : des outils qui automatisent les vérifications et les plans.",
  email: "bilelbenjmaa.pro@gmail.com",
  linkedin: "https://www.linkedin.com/in/bilelbenjmaa",
  youtube: "https://www.youtube.com/@Bilel_Ben_Jmaa",
  phone: "+216 99 70 30 24",
  qrUrl: "https://linktr.ee/bilelbenjmaa",
};

const CV = {
  formation: [
    { when: "2022",           what: "Baccalauréat technique" },
    { when: "2023 – 2024",    what: "Cycle préparatoire (PT)" },
    { when: "2025 – 2027", what: "Cycle ingénieur en génie civil", where: "ENIS · Sfax" },
  ],
  experiences: [
    { when: "2 mois", what: "Stage ouvrier",    where: "Entreprise de Saïd Fakhfakh" },
    { when: "1 mois", what: "Stage technicien", where: "Bureau d’études Moalla Anouar" },
    { when: "1 mois", what: "Stage technicien", where: "Bureau d’études SCAM" },
  ],
  // Formations que j’ai animées (moi le formateur)
  teaching: [
    // Pour ajouter une formation : copie le bloc { … } ci-dessous et colle-le à la suite
    { when: "YouTube", what: "Formation AutoCAD",
      url: "https://www.youtube.com/playlist?list=PLHeHdC0Jwbeo",
      urlLabel: "▶ Voir la playlist ↗" },
  ],
  skills: [
    { title: "Génie civil",
      items: ["AutoCAD", "Robot Structural Analysis", "Revit", "Tekla Structures", "Arche", "Piste", "Global Mapper", "Alizé"] },
    { title: "Bureautique & création",
      items: ["Word", "PowerPoint", "Excel", "Access", "Photoshop", "Illustrator", "Premiere Pro", "After Effects"] },
    { title: "Programmation", items: ["Python", "VBA"] },
  ],
  interests: [
    "Construction en béton", "Construction métallique", "Ouvrages d’art / Routes",
    "Hydrologie / Hydraulique", "BIM / Modélisation", "Programmation",
  ],

};

const PROJECTS = [
  {
    name: "DIBA",
    soon: true,                 // « Bientôt » tant qu'il n'y a pas de release sur GitHub
    tag: "Génie civil",
    category: "civil",
    license: "paid",
    description:
      "Calcul de béton armé, avec vue 3D, plans PDF, export DXF et export IFC.",
    long:
      "DIBA est un programme de calcul de béton armé. À partir des données de l’ouvrage, il effectue les vérifications selon le BAEL et l’Eurocode, affiche le modèle en vue 3D, puis génère les plans et les fichiers d’échange (DXF, IFC).",
    features: [
      "Calcul de béton armé selon le BAEL et l’Eurocode",
      "Vue 3D du modèle dans l’application",
      "Génération des plans en PDF",
      "Export DXF",
      "Export IFC (BIM)",
    ],
    tech: ["Poteau", "Semelle", "Dalle"],
    repo: "DIBA-Releases",
    icon: LOGOS.diba,
    accent: "#0e9aa7",
  },
  {
    name: "DICM",
    soon: true,                 // « Bientôt » tant qu'il n'y a pas de release sur GitHub
    tag: "Génie civil",
    category: "civil",
    license: "paid",
    description:
      "Calcul de charpente métallique, avec vue 3D, plans PDF, export DXF et export IFC.",
    long:
      "DICM est un programme de calcul de charpente métallique. il affiche le modèle en vue 3D et génère les plans et les fichiers d’échange (DXF, IFC) à partir des résultats du calcul.",
    features: [
      "Calcul de charpente métallique selon le NV65 et l’Eurocode",
      "Vue 3D du modèle dans l’application",
      "Génération des plans en PDF",
      "Export DXF",
      "Export IFC (BIM)",
    ],
    tech: ["Vent", "Panne", "Ferme", "Assemblage"],
    repo: "DICM-Releases",
    tagPrefix: "dicm-",         // ne montre que les releases dont le tag commence par dicm-
    icon: LOGOS.dicm,
    accent: "#ec4899",
  },
  {
    name: "DIOA",
    soon: true,                 // « Bientôt » tant qu'il n'y a pas de release sur GitHub ; devient normale automatiquement après
    tag: "Génie civil",
    category: "civil",
    license: "paid",
    description:
      "Calcul et dimensionnement des ouvrages d’art, avec vue 3D, plans PDF et export DXF.",
    long:
      "DIOA est un programme de calcul et de dimensionnement des ouvrages d’art. Il permet de concevoir et d’analyser différents types d’ouvrages, avec une visualisation 3D du modèle et la génération des plans et des fichiers d’échange à partir des résultats du calcul.",
    features: [
      "Calcul et dimensionnement des ouvrages d’art",
      "Étude des dalots, buses et ponts",
      "Vue 3D du modèle dans l’application",
      "Génération des plans en PDF",
      "Export DXF",
      "Export IFC (BIM)",
    ],
    tech: ["Dalots", "Buses", "Ponts"],
    repo: "DIOA-Releases",
    tagPrefix: "dioa-",
    icon: LOGOS.dioa,
    accent: "#ee6c2d",
  },
  {
    name: "Raccourcis ARCHE",
    tag: "Outil",
    description:
      "Raccourcis clavier pour ARCHE 2024 : une touche suffit pour les manipulations répétitives.",
    long:
      "Raccourcis ARCHE automatise les manipulations répétitives dans GRAITEC ARCHE 2024 (Ossature et Poutre BAEL / EC2). Une seule touche ouvre le module ferraillage, saisit Fc28 / FeL / FeT, supprime les ailes d'une section, applique une section à toutes les travées ou passe les charges ponctuelles en barres bateaux. Le programme retrouve tout seul les menus, boutons et fenêtres d'ARCHE, même s'ils changent de place, et s'adapte à la mise à l'échelle de l'écran.",
    features: [
      "Ouverture du module ferraillage et saisie de Fc28 / FeL / FeT en une touche",
      "Suppression des ailes de la travée sélectionnée",
      "Section de la travée active appliquée à toutes les travées",
      "Charges ponctuelles en barres bateaux (ou l'inverse) sur la travée sélectionnée",
      "Configurations enregistrées (Fc28, FeL, FeT) et raccourcis personnalisables",
      "Bouton ON / OFF, historique des actions et réduction près de l'horloge",
      "Interface en français, anglais et arabe, thème clair ou sombre",
    ],
    tech: ["ARCHE 2024", "BAEL / EC2", "Windows"],
    license: "free",
    repo: "Raccourcis-ARCHE",
    icon: LOGOS.raccourcisArche,
    accent: "#22c55e",
    downloads: [],
  },
  {
    name: "Iconic Desktop",
    tag: "Outil",
    description:
      "Organise les icônes du bureau en groupes et accélère l'accès aux applications sous Windows.",
    long:
      "Iconic Desktop est un utilitaire Windows conçu pour mieux organiser le bureau grâce à la gestion des groupes d'applications, la personnalisation de l'affichage des icônes et une recherche rapide accessible via Ctrl+Alt+Space. Il permet de verrouiller la position des icônes, d'afficher des indicateurs sur les applications ouvertes et de gérer facilement chaque groupe.",
    features: [
      "Recherche rapide via le raccourci Ctrl+Alt+Space",
      "Gestion des groupes d'applications (création, renommage, duplication, affichage en dossier et suppression)",
      "Personnalisation de la taille, de la disposition, des bordures et du verrouillage des icônes",
      "Indicateur sur les applications ouvertes et liste des applications dans l'info-bulle",
      "Démarrage automatique avec Windows et choix de la langue",
    ],
    tech: ["Windows", "Desktop"],
    license: "free",
    repo: "Iconic-Desktop-Setup",
    icon: LOGOS.iconicDesktop,
    accent: "#a78bfa",
    downloads: [],
  },
  {
    name: "ChakChoka",
    tag: "Outil",
    description:
      "Corrige instantanément les textes tapés avec la mauvaise langue de clavier.",
    long:
      "ChakChoka est un utilitaire léger fonctionnant en arrière-plan sous Windows qui résout les erreurs de frappe liées au changement de langue ou de disposition du clavier (par exemple entre l'arabe et le français). Déclenchable instantanément via un raccourci clavier (Ctrl + Alt + D) ou un clic molette (Ctrl + clic molette), il offre également des outils pratiques de traduction, de modification de la casse et de basculement automatique de clavier, tout en restant hautement personnalisable.",
    features: [
      "Correction instantanée des textes mal saisis (Arabe / Français)",
      "Déclenchement rapide via Ctrl + Alt + D ou Ctrl + clic molette",
      "Basculement automatique de la langue du clavier et choix des dispositions",
      "Outils intégrés de traduction et de changement de casse",
      "Personnalisation complète : raccourcis, animations, retour sonore et applications exclues",
      "Lancement automatique au démarrage de Windows",
    ],
    tech: ["Windows"],
    license: "free",
    repo: "ChakChoka-Setup",
    icon: LOGOS.chakchoka,
    accent: "#f97316",
    downloads: [],
  },
];

// Abonnements des applications payantes (modifie les prix ici)
const PLANS = [
  { id: "monthly", name: "Mensuel", price: 18,  unit: "/ mois" },
  { id: "yearly",  name: "Annuel",  price: 200, unit: "/ an", best: true },
  { id: "student", name: "Étudiant", price: 0,  unit: "pendant 1 an",
    note: "Sur présentation de la carte étudiant." },
];

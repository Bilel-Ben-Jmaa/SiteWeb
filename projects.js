// =====================================================================
//  Contenu du site.
//  Un texte peut être :
//    - une simple chaîne  -> identique dans les 3 langues ("AutoCAD")
//    - un objet { fr: "...", en: "...", ar: "..." } -> traduit
//  (s'il manque une langue, le texte français est utilisé)
// =====================================================================

const LOGOS = {
  site:          "logo-full.png",
  favicon:       "favicon-icon.png",

  diba:          "diba.png",
  dicm:          "dicm.png",
  dioa:          "dioa.png",
  iconicDesktop: "iconic-desktop.png",
  chakchoka:     "chakchoka.png",
  arx:           "arx.png",
};

const PROFILE = {
  githubUsername: "Bilel-Ben-Jmaa",
  name: "Bilel Ben Jmaa",
  role: { fr: "Ingénieur en génie civil", en: "Civil engineer", ar: "مهندس في الهندسة المدنية" },
  school: { fr: "ENIS · Sfax, Tunisie", en: "ENIS · Sfax, Tunisia", ar: "ENIS · صفاقس، تونس" },
  chips: [
    { fr: "Créativité", en: "Creativity", ar: "إبداع" },
    { fr: "Innovation", en: "Innovation", ar: "ابتكار" },
    { fr: "Précision",  en: "Precision",  ar: "دقّة" },
  ],
  tagline: {
    fr: "Je relie le calcul de structures et la programmation : des outils qui automatisent les vérifications et les plans.",
    en: "I bring structural design and programming together: tools that automate checks and drawings.",
    ar: "أربط بين حساب المنشآت والبرمجة: أدوات تُؤتمت عمليات التحقّق وإعداد المخطّطات.",
  },
  email: "bilelbenjmaa.pro@gmail.com",
  linkedin: "https://www.linkedin.com/in/bilelbenjmaa",
  youtube: "https://www.youtube.com/@Bilel_Ben_Jmaa",
  phone: "+216 99 70 30 24",
  qrUrl: "https://linktr.ee/bilelbenjmaa",
};

const CV = {
  formation: [
    { when: "2022",        what: { fr: "Baccalauréat technique", en: "Technical baccalaureate", ar: "باكالوريا تقنية" } },
    { when: "2023 – 2024", what: { fr: "Cycle préparatoire (PT)", en: "Preparatory classes (PT)", ar: "المرحلة التحضيرية (PT)" } },
    { when: "2025 – 2027", what: { fr: "Cycle ingénieur en génie civil", en: "Civil engineering degree", ar: "مرحلة مهندس في الهندسة المدنية" },
      where: { fr: "ENIS · Sfax", en: "ENIS · Sfax", ar: "ENIS · صفاقس" } },
  ],
  experiences: [
    { when: { fr: "2 mois", en: "2 months", ar: "شهران" },
      what: { fr: "Stage ouvrier", en: "Worker internship", ar: "تربّص عامل" },
      where: { fr: "Entreprise de Saïd Fakhfakh", en: "Saïd Fakhfakh company", ar: "مؤسسة سعيد الفخفاخ" } },
    { when: { fr: "1 mois", en: "1 month", ar: "شهر" },
      what: { fr: "Stage technicien", en: "Technician internship", ar: "تربّص تقني" },
      where: { fr: "Bureau d’études Moalla Anouar", en: "Moalla Anouar design office", ar: "مكتب دراسات المعلّى أنور" } },
    { when: { fr: "1 mois", en: "1 month", ar: "شهر" },
      what: { fr: "Stage technicien", en: "Technician internship", ar: "تربّص تقني" },
      where: { fr: "Bureau d’études SCAM", en: "SCAM design office", ar: "مكتب دراسات SCAM" } },
  ],
  // Formations que j’ai animées (moi le formateur)
  teaching: [
    // Pour ajouter une formation : copie le bloc { … } ci-dessous et colle-le à la suite
    { when: "YouTube",
      what: { fr: "Formation AutoCAD", en: "AutoCAD course", ar: "تكوين AutoCAD" },
      url: "https://www.youtube.com/playlist?list=PLHeHdC0Jwbeo",
      urlLabel: { fr: "▶ Voir la playlist ↗", en: "▶ Watch the playlist ↗", ar: "▶ مشاهدة القائمة ↗" } },
  ],
  skills: [
    { title: { fr: "Génie civil", en: "Civil engineering", ar: "الهندسة المدنية" },
      items: ["AutoCAD", "Robot Structural Analysis", "Revit", "Tekla Structures", "Arche", "Piste", "Global Mapper", "Alizé"] },
    { title: { fr: "Bureautique & création", en: "Office & design", ar: "المكتبية والتصميم" },
      items: ["Word", "PowerPoint", "Excel", "Access", "Photoshop", "Illustrator", "Premiere Pro", "After Effects"] },
    { title: { fr: "Programmation", en: "Programming", ar: "البرمجة" }, items: ["Python", "VBA"] },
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
    category: "civil",
    license: "paid",
    description: {
      fr: "Calcul de béton armé, avec vue 3D, plans PDF, export DXF et export IFC.",
      en: "Reinforced concrete design, with 3D view, PDF drawings, DXF and IFC export.",
      ar: "حساب الخرسانة المسلّحة مع عرض ثلاثي الأبعاد ومخطّطات PDF وتصدير DXF وIFC.",
    },
    long: {
      fr: "DIBA est un programme de calcul de béton armé. À partir des données de l’ouvrage, il effectue les vérifications selon le BAEL et l’Eurocode, affiche le modèle en vue 3D, puis génère les plans et les fichiers d’échange (DXF, IFC).",
      en: "DIBA is a reinforced concrete design program. From the structure data, it performs the checks according to BAEL and Eurocode, shows the model in 3D, then generates the drawings and exchange files (DXF, IFC).",
      ar: "DIBA برنامج لحساب الخرسانة المسلّحة. انطلاقًا من معطيات المنشأة، يُجري التحقّقات وفق BAEL والأوروكود، ويعرض النموذج ثلاثي الأبعاد، ثم يُولّد المخطّطات وملفات التبادل (DXF، IFC).",
    },
    features: {
      fr: ["Calcul de béton armé selon le BAEL et l’Eurocode", "Vue 3D du modèle dans l’application",
           "Génération des plans en PDF", "Export DXF", "Export IFC (BIM)"],
      en: ["Reinforced concrete design to BAEL and Eurocode", "3D view of the model in the app",
           "PDF drawing generation", "DXF export", "IFC export (BIM)"],
      ar: ["حساب الخرسانة المسلّحة وفق BAEL والأوروكود", "عرض ثلاثي الأبعاد للنموذج داخل البرنامج",
           "توليد المخطّطات بصيغة PDF", "تصدير DXF", "تصدير IFC (BIM)"],
    },
    tech: [
      { fr: "Poteau", en: "Column", ar: "عمود" },
      { fr: "Semelle", en: "Footing", ar: "قاعدة" },
      { fr: "Dalle", en: "Slab", ar: "بلاطة" },
    ],
    repo: "DIBA-Releases",
    icon: LOGOS.diba,
    accent: "#0e9aa7",
  },
  {
    name: "DICM",
    soon: true,                 // « Bientôt » tant qu'il n'y a pas de release sur GitHub
    category: "civil",
    license: "paid",
    description: {
      fr: "Calcul de charpente métallique, avec vue 3D, plans PDF, export DXF et export IFC.",
      en: "Steel structure design, with 3D view, PDF drawings, DXF and IFC export.",
      ar: "حساب الهياكل المعدنية مع عرض ثلاثي الأبعاد ومخطّطات PDF وتصدير DXF وIFC.",
    },
    long: {
      fr: "DICM est un programme de calcul de charpente métallique. Il affiche le modèle en vue 3D et génère les plans et les fichiers d’échange (DXF, IFC) à partir des résultats du calcul.",
      en: "DICM is a steel structure design program. It shows the model in 3D and generates the drawings and exchange files (DXF, IFC) from the design results.",
      ar: "DICM برنامج لحساب الهياكل المعدنية. يعرض النموذج ثلاثي الأبعاد ويُولّد المخطّطات وملفات التبادل (DXF، IFC) انطلاقًا من نتائج الحساب.",
    },
    features: {
      fr: ["Calcul de charpente métallique selon le NV65 et l’Eurocode", "Vue 3D du modèle dans l’application",
           "Génération des plans en PDF", "Export DXF", "Export IFC (BIM)"],
      en: ["Steel structure design to NV65 and Eurocode", "3D view of the model in the app",
           "PDF drawing generation", "DXF export", "IFC export (BIM)"],
      ar: ["حساب الهياكل المعدنية وفق NV65 والأوروكود", "عرض ثلاثي الأبعاد للنموذج داخل البرنامج",
           "توليد المخطّطات بصيغة PDF", "تصدير DXF", "تصدير IFC (BIM)"],
    },
    tech: [
      { fr: "Vent", en: "Wind", ar: "الرياح" },
      { fr: "Panne", en: "Purlin", ar: "مدادات" },
      { fr: "Ferme", en: "Truss", ar: "جملون" },
      { fr: "Assemblage", en: "Connection", ar: "وصلات" },
    ],
    repo: "DICM-Releases",
    tagPrefix: "dicm-",         // ne montre que les releases dont le tag commence par dicm-
    icon: LOGOS.dicm,
    accent: "#ec4899",
  },
  {
    name: "DIOA",
    soon: true,                 // « Bientôt » tant qu'il n'y a pas de release sur GitHub ; devient normale automatiquement après
    category: "civil",
    license: "paid",
    description: {
      fr: "Calcul et dimensionnement des ouvrages d’art, avec vue 3D, plans PDF et export DXF.",
      en: "Design of bridges and culverts, with 3D view, PDF drawings and DXF export.",
      ar: "حساب وتصميم المنشآت الفنية مع عرض ثلاثي الأبعاد ومخطّطات PDF وتصدير DXF.",
    },
    long: {
      fr: "DIOA est un programme de calcul et de dimensionnement des ouvrages d’art. Il permet de concevoir et d’analyser différents types d’ouvrages, avec une visualisation 3D du modèle et la génération des plans et des fichiers d’échange à partir des résultats du calcul.",
      en: "DIOA is a design program for bridges and other civil structures. It lets you design and analyse several types of structures, with a 3D view of the model and generation of the drawings and exchange files from the design results.",
      ar: "DIOA برنامج لحساب وتصميم المنشآت الفنية. يُمكّن من تصميم وتحليل أنواع مختلفة من المنشآت، مع عرض ثلاثي الأبعاد للنموذج وتوليد المخطّطات وملفات التبادل انطلاقًا من نتائج الحساب.",
    },
    features: {
      fr: ["Calcul et dimensionnement des ouvrages d’art", "Étude des dalots, buses et ponts",
           "Vue 3D du modèle dans l’application", "Génération des plans en PDF", "Export DXF", "Export IFC (BIM)"],
      en: ["Design of bridges and civil structures", "Box culverts, pipe culverts and bridges",
           "3D view of the model in the app", "PDF drawing generation", "DXF export", "IFC export (BIM)"],
      ar: ["حساب وتصميم المنشآت الفنية", "دراسة القنوات الصندوقية والأنابيب والجسور",
           "عرض ثلاثي الأبعاد للنموذج داخل البرنامج", "توليد المخطّطات بصيغة PDF", "تصدير DXF", "تصدير IFC (BIM)"],
    },
    tech: [
      { fr: "Dalots", en: "Box culverts", ar: "قنوات صندوقية" },
      { fr: "Buses", en: "Pipe culverts", ar: "أنابيب" },
      { fr: "Ponts", en: "Bridges", ar: "جسور" },
    ],
    repo: "DIOA-Releases",
    tagPrefix: "dioa-",
    icon: LOGOS.dioa,
    accent: "#ee6c2d",
  },
  {
    name: "ARX",
    description: {
      fr: "Outils pour ARCHE 2024 : raccourcis clavier, cahier de ferraillage et plans de coffrage automatiques.",
      en: "Tools for ARCHE 2024: keyboard shortcuts, automatic rebar book and formwork drawings.",
      ar: "أدوات لبرنامج ARCHE 2024: اختصارات لوحة المفاتيح، كرّاس التسليح ومخطّطات الكوفراج آليًا.",
    },
    long: {
      fr: "ARX automatise le travail répétitif dans GRAITEC ARCHE 2024 (Ossature et Poutre BAEL / EC2). Une seule touche ouvre le module ferraillage, saisit Fc28 / FeL / FeT, supprime les ailes d'une section, applique une section à toutes les travées ou passe les charges ponctuelles en barres bateaux. ARX produit aussi, en un clic, le cahier de ferraillage du projet (un seul PDF : page de garde, sommaire, plans des poutres, poteaux et semelles avec votre logo) et les plans de coffrage de tous les étages, lus directement dans le modèle ARCHE (poutres et raidisseurs avec leurs sections, poteaux, sens des nervures, cotes, cartouche rempli automatiquement), en PDF ou DXF pour AutoCAD, du A4 au A0.",
      en: "ARX automates repetitive work in GRAITEC ARCHE 2024 (Ossature and Poutre BAEL / EC2). A single key opens the reinforcement module, enters Fc28 / FeL / FeT, removes the flanges of a section, applies a section to every span or switches point loads to boat bars. In one click ARX also builds the project's rebar book (one PDF: cover, contents, beam, column and footing drawings with your logo) and the formwork drawings of every floor, read straight from the ARCHE model (beams and secondary beams with their sections, columns, rib direction, dimensions, title block filled automatically), as PDF or DXF for AutoCAD, from A4 to A0.",
      ar: "يُؤتمت ARX العمل المتكرّر في GRAITEC ARCHE 2024 (Ossature و Poutre BAEL / EC2). زرّ واحد يفتح وحدة التسليح، ويُدخل Fc28 / FeL / FeT، ويحذف أجنحة المقطع، ويطبّق مقطعًا على كل الفتحات، أو يحوّل الأحمال المركّزة إلى قضبان قارب. وبنقرة واحدة يُخرج ARX كرّاس التسليح للمشروع (ملف PDF واحد: صفحة غلاف، فهرس، مخطّطات الجوائز والأعمدة والقواعد بشعارك) ومخطّطات الكوفراج لكل الطوابق مقروءة مباشرة من نموذج ARCHE (الجوائز بمقاطعها، الأعمدة، اتجاه الأعصاب، الأبعاد، وخانة العنوان تُملأ آليًا)، بصيغة PDF أو DXF لـ AutoCAD، من A4 إلى A0.",
    },
    features: {
      fr: ["Ouverture du module ferraillage et saisie de Fc28 / FeL / FeT en une touche",
           "Suppression des ailes, section sur toutes les travées, barres bateaux",
           "Cahier de ferraillage en un seul PDF, avec votre logo (avec licence)",
           "Plans de coffrage de tous les étages en PDF ou DXF, du A4 au A0 (avec licence)",
           "Sens des nervures, sections des poutres et cotes dessinés automatiquement",
           "Configurations enregistrées et raccourcis personnalisables",
           "Interface en français, anglais et arabe, thème clair ou sombre"],
      en: ["Open the reinforcement module and enter Fc28 / FeL / FeT with one key",
           "Remove flanges, apply a section to every span, boat bars",
           "Rebar book in a single PDF, with your logo (licence required)",
           "Formwork drawings of every floor as PDF or DXF, A4 to A0 (licence required)",
           "Rib direction, beam sections and dimensions drawn automatically",
           "Saved configurations and customisable shortcuts",
           "French, English and Arabic interface, light or dark theme"],
      ar: ["فتح وحدة التسليح وإدخال Fc28 / FeL / FeT بزرّ واحد",
           "حذف الأجنحة، تطبيق المقطع على كل الفتحات، قضبان قارب",
           "كرّاس التسليح في ملف PDF واحد بشعارك (برخصة)",
           "مخطّطات الكوفراج لكل الطوابق PDF أو DXF، من A4 إلى A0 (برخصة)",
           "اتجاه الأعصاب ومقاطع الجوائز والأبعاد تُرسم آليًا",
           "إعدادات محفوظة واختصارات قابلة للتعديل",
           "واجهة بالفرنسية والإنجليزية والعربية، مظهر فاتح أو داكن"],
    },
    tech: ["Windows","ARCHE 2024","AutoCAD DXF"],
    license: "free",
    repo: "Raccourcis-ARCHE",
    icon: LOGOS.arx,
    accent: "#94a3b8",
    downloads: [],
  },
  {
    name: "Iconic Desktop",
    description: {
      fr: "Organise les icônes du bureau en groupes et accélère l'accès aux applications sous Windows.",
      en: "Groups your desktop icons and gets you to your apps faster on Windows.",
      ar: "ينظّم أيقونات سطح المكتب في مجموعات ويُسرّع الوصول إلى التطبيقات في Windows.",
    },
    long: {
      fr: "Iconic Desktop est un utilitaire Windows conçu pour mieux organiser le bureau grâce à la gestion des groupes d'applications, la personnalisation de l'affichage des icônes et une recherche rapide accessible via Ctrl+Alt+Space. Il permet de verrouiller la position des icônes, d'afficher des indicateurs sur les applications ouvertes et de gérer facilement chaque groupe.",
      en: "Iconic Desktop is a Windows utility that keeps your desktop tidy with application groups, customisable icon display and a quick search on Ctrl+Alt+Space. It can lock icon positions, show indicators on open apps and makes every group easy to manage.",
      ar: "Iconic Desktop أداة لنظام Windows لتنظيم سطح المكتب عبر مجموعات التطبيقات، وتخصيص عرض الأيقونات، وبحث سريع عبر Ctrl+Alt+Space. تُمكّن من تثبيت مواضع الأيقونات، وإظهار مؤشّر على التطبيقات المفتوحة، وإدارة كل مجموعة بسهولة.",
    },
    features: {
      fr: ["Recherche rapide via le raccourci Ctrl+Alt+Space",
           "Gestion des groupes d'applications (création, renommage, duplication, affichage en dossier et suppression)",
           "Personnalisation de la taille, de la disposition, des bordures et du verrouillage des icônes",
           "Indicateur sur les applications ouvertes et liste des applications dans l'info-bulle",
           "Démarrage automatique avec Windows et choix de la langue"],
      en: ["Quick search with the Ctrl+Alt+Space shortcut",
           "Application groups (create, rename, duplicate, folder view and delete)",
           "Customisable icon size, layout, borders and position lock",
           "Indicator on open apps and app list in the tooltip",
           "Starts with Windows, language of your choice"],
      ar: ["بحث سريع عبر الاختصار Ctrl+Alt+Space",
           "إدارة مجموعات التطبيقات (إنشاء، إعادة تسمية، نسخ، عرض كمجلد، حذف)",
           "تخصيص حجم الأيقونات وترتيبها وحدودها وتثبيتها",
           "مؤشّر على التطبيقات المفتوحة وقائمة التطبيقات في التلميح",
           "التشغيل التلقائي مع Windows واختيار اللغة"],
    },
    tech: ["Windows", "Desktop"],
    license: "free",
    repo: "Iconic-Desktop-Setup",
    icon: LOGOS.iconicDesktop,
    accent: "#a78bfa",
    downloads: [],
  },
  {
    name: "ChakChoka",
    description: {
      fr: "Corrige instantanément les textes tapés avec la mauvaise langue de clavier.",
      en: "Instantly fixes text typed with the wrong keyboard language.",
      ar: "يصحّح فورًا النصوص المكتوبة بلغة لوحة مفاتيح خاطئة.",
    },
    long: {
      fr: "ChakChoka est un utilitaire léger fonctionnant en arrière-plan sous Windows qui résout les erreurs de frappe liées au changement de langue ou de disposition du clavier (par exemple entre l'arabe et le français). Déclenchable instantanément via un raccourci clavier (Ctrl + Alt + D) ou un clic molette (Ctrl + clic molette), il offre également des outils pratiques de traduction, de modification de la casse et de basculement automatique de clavier, tout en restant hautement personnalisable.",
      en: "ChakChoka is a lightweight Windows background utility that fixes typing mistakes caused by the wrong keyboard language or layout (for example between Arabic and French). Triggered instantly with a shortcut (Ctrl + Alt + D) or a wheel click (Ctrl + wheel click), it also offers translation, case change and automatic keyboard switching, and is highly customisable.",
      ar: "ChakChoka أداة خفيفة تعمل في الخلفية على Windows وتصحّح أخطاء الكتابة الناتجة عن لغة أو تخطيط لوحة المفاتيح الخاطئ (مثلًا بين العربية والفرنسية). تُشغَّل فورًا عبر اختصار (Ctrl + Alt + D) أو نقرة العجلة (Ctrl + نقرة العجلة)، وتوفّر أيضًا الترجمة وتغيير حالة الأحرف والتبديل التلقائي للوحة المفاتيح، مع إمكانيات تخصيص واسعة.",
    },
    features: {
      fr: ["Correction instantanée des textes mal saisis (Arabe / Français)",
           "Déclenchement rapide via Ctrl + Alt + D ou Ctrl + clic molette",
           "Basculement automatique de la langue du clavier et choix des dispositions",
           "Outils intégrés de traduction et de changement de casse",
           "Personnalisation complète : raccourcis, animations, retour sonore et applications exclues",
           "Lancement automatique au démarrage de Windows"],
      en: ["Instant fix of mistyped text (Arabic / French)",
           "Quick trigger with Ctrl + Alt + D or Ctrl + wheel click",
           "Automatic keyboard language switching and layout choice",
           "Built-in translation and case tools",
           "Fully customisable: shortcuts, animations, sound feedback and excluded apps",
           "Starts automatically with Windows"],
      ar: ["تصحيح فوري للنصوص المكتوبة خطأً (عربية / فرنسية)",
           "تشغيل سريع عبر Ctrl + Alt + D أو Ctrl + نقرة العجلة",
           "تبديل تلقائي للغة لوحة المفاتيح واختيار التخطيطات",
           "أدوات مدمجة للترجمة وتغيير حالة الأحرف",
           "تخصيص كامل: الاختصارات، الحركات، الصوت والتطبيقات المستثناة",
           "تشغيل تلقائي عند بدء Windows"],
    },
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
  { id: "monthly", name: { fr: "Mensuel", en: "Monthly", ar: "شهري" }, price: 18,
    unit: { fr: "/ mois", en: "/ month", ar: "/ شهر" } },
  { id: "yearly",  name: { fr: "Annuel", en: "Yearly", ar: "سنوي" }, price: 200,
    unit: { fr: "/ an", en: "/ year", ar: "/ سنة" }, best: true },
  { id: "student", name: { fr: "Étudiant", en: "Student", ar: "طالب" }, price: 0,
    unit: { fr: "pendant 1 an", en: "for 1 year", ar: "لمدة سنة" },
    note: { fr: "Sur présentation de la carte étudiant.", en: "With a valid student card.", ar: "عند تقديم بطاقة الطالب." } },
];

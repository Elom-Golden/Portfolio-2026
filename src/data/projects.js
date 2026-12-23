// Pour ajouter un projet : copier un bloc, mettre les images dans public/projects,
// et remplir links.live dès que le site est en ligne (le bouton apparaît tout seul).
const projects = [
  {
    id: "enagnon-transport",
    title: "Enagnon Transport",
    year: "2026",
    summary: {
      fr: "L’outil de gestion d’une société d’import-export de Lomé : chaque colis est suivi du dépôt jusqu’à la livraison au Gabon.",
      en: "The management tool of an import-export company in Lomé: every parcel is tracked from drop-off to delivery in Gabon.",
    },
    description: {
      fr: "L’application suit l’ordre réel du métier. Un client dépose sa marchandise, la réception est enregistrée, les colis sont rattachés à un voyage, puis le bordereau est établi. Les captures montrent des données de démonstration.",
      en: "The app follows the order of the actual work. A client drops off goods, the reception is recorded, parcels are assigned to a voyage, then the deposit slip is issued. The screenshots show demo data.",
    },
    status: { fr: "Interface fonctionnelle, serveur Laravel à raccorder", en: "Working interface, Laravel backend to be connected" },
    role: { fr: "Conception et développement, pendant mon stage dans l’entreprise", en: "Design and development, during my internship at the company" },
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "React Query", "Zod"],
    points: {
      fr: ["Enregistrement d’un dépôt en cinq étapes", "Suivi de chaque colis, de la réception à la livraison", "Voyages entre le Togo et le Gabon, avec les colis chargés", "Bordereaux de dépôt prêts à imprimer", "Accès selon le rôle et journal des actions"],
      en: ["Five-step drop-off registration", "Tracking of each parcel, from reception to delivery", "Voyages between Togo and Gabon, with their loaded parcels", "Print-ready deposit slips", "Role-based access and an activity log"],
    },
    links: { live: "", github: "" },
    desk: "enagnon-login-desk",
    mob: "enagnon-parcel-mob",
    gallery: [
      { img: "enagnon-parcel-desk", kind: "desk", fr: "Le suivi d’un colis", en: "Tracking a parcel" },
      { img: "enagnon-receptions-mob", kind: "mob", fr: "Les réceptions", en: "Receptions" },
      { img: "enagnon-parcels-mob", kind: "mob", fr: "La liste des colis", en: "The parcel list" },
      { img: "enagnon-voyages-mob", kind: "mob", fr: "Les voyages", en: "Voyages" },
      { img: "enagnon-voyage-desk", kind: "desk", fr: "Le détail d’un voyage", en: "A voyage in detail" },
    ],
  },
  {
    id: "yiroplay-movie",
    title: "Yiroplay Movie",
    year: "2026",
    summary: {
      fr: "Une plateforme de films et de séries africains, à regarder avec abonnement, à la location ou gratuitement avec publicité.",
      en: "A platform for African films and series, watched by subscription, by rental, or free with ads.",
    },
    description: {
      fr: "Le prototype couvre tout le service, pour trois publics : le spectateur qui choisit et paie un film, le producteur qui soumet son œuvre, et l’administrateur qui la valide. Contenus, prix et paiements y sont fictifs.",
      en: "The prototype covers the whole service for three audiences: viewers who pick and pay for a film, producers who submit their work, and admins who approve it. Content, prices and payments are fictional.",
    },
    status: { fr: "Prototype navigable, développement à venir", en: "Clickable prototype, development to come" },
    role: { fr: "Cadrage, direction artistique et validation des écrans", en: "Scoping, art direction and screen approval" },
    stack: ["HTML", "CSS", "JavaScript", "Python"],
    points: {
      fr: ["57 écrans pour ordinateur, tablette et smartphone", "Parcours de paiement Mobile Money simulé", "Recherche par pays et par langue, de l’éwé au wolof", "Espace producteur avec statistiques et revenus", "Validation ou refus motivé des œuvres"],
      en: ["57 screens for desktop, tablet and phone", "Simulated Mobile Money payment flow", "Browsing by country and language, from Ewe to Wolof", "Producer area with statistics and revenue", "Approval or explained refusal of submissions"],
    },
    links: { live: "", github: "https://github.com/Elom-Golden/yiroplay-movie" },
    desk: "movie-home-desk",
    mob: "movie-home-mob",
    gallery: [
      { img: "movie-detail-desk", kind: "desk", fr: "La fiche d’un film", en: "A film page" },
      { img: "movie-explore-mob", kind: "mob", fr: "Explorer par pays", en: "Browse by country" },
      { img: "movie-detail-mob", kind: "mob", fr: "La fiche sur téléphone", en: "The film page on a phone" },
      { img: "movie-momo2-mob", kind: "mob", fr: "Le paiement Mobile Money", en: "Mobile Money payment" },
      { img: "movie-pro-stats-desk", kind: "desk", fr: "Les statistiques du producteur", en: "Producer statistics" },
    ],
  },
  {
    id: "yiroplay",
    title: "Yiroplay",
    year: "2026",
    summary: {
      fr: "Du streaming musical dédié aux artistes d’Afrique de l’Ouest et centrale : une application mobile et son site.",
      en: "Music streaming for artists from West and Central Africa: a mobile app and its website.",
    },
    description: {
      fr: "L’application mobile réunit le lecteur, la recherche et la bibliothèque. Le site présente le service, les artistes et les offres, en français et en anglais.",
      en: "The mobile app brings together the player, search and library. The website presents the service, the artists and the plans, in French and English.",
    },
    status: { fr: "En développement", en: "In development" },
    role: { fr: "Conception des interfaces et développement", en: "Interface design and development" },
    stack: ["Flutter", "Dart", "Next.js", "React", "TypeScript", "Tailwind CSS"],
    points: {
      fr: ["Lecteur plein écran et mini-lecteur toujours visible", "Recherche, playlists et bibliothèque", "Site bilingue français et anglais", "Pages artistes et offres d’abonnement"],
      en: ["Full-screen player and an always-visible mini player", "Search, playlists and library", "Bilingual site in French and English", "Artist pages and subscription plans"],
    },
    links: { live: "", github: "https://github.com/Elom-Golden/yiroplay" },
    desk: "yiroplay-home-desk",
    mob: "yiroplay-home-mob",
    gallery: [],
  },
  {
    id: "golden-event",
    title: "Golden Event",
    summary: {
      fr: "Une plateforme web pour organiser des événements et faire voter le public en ligne.",
      en: "A web platform to run events and let the audience vote online.",
    },
    description: {
      fr: "L’organisateur crée son événement, ses catégories et ses participants depuis un tableau de bord. Le public vote ensuite en ligne.",
      en: "Organisers set up their event, categories and contestants from a dashboard. The audience then votes online.",
    },
    status: { fr: "Projet personnel, en développement", en: "Personal project, in development" },
    role: { fr: "Conception et développement", en: "Design and development" },
    stack: ["React", "JavaScript", "CSS", "Laravel", "MySQL"],
    points: {
      fr: ["Gestion des événements, des catégories et des participants", "Vote en ligne", "Tableau de bord administrateur"],
      en: ["Event, category and contestant management", "Online voting", "Admin dashboard"],
    },
    links: { live: "", github: "" },
    gallery: [],
  },
];

export default projects;

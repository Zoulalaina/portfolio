export const profil = {
  nom: "ANDRIANARISOA Zo Lalaina",
  prenom: "Zo Lalaina",
  poste: "Data Engineer",
  accroche:
    "Je conçois et j'automatise des pipelines de données pour un environnement bancaire : des fichiers sources jusqu'aux rapports livrés, ordonnancés, surveillés et fiables.",
  email: "andrianarisoalalaina046@gmail.com",
  telephone: "+261 34 39 699 87",
  adresse: "Lot III C 80 Ter Ifarihy, Antananarivo",
  linkedin: "https://www.linkedin.com/in/lalaina-andrianarisoa-b9485a2b4",
  github: "https://github.com/Zoulalaina",
};

export const chiffres = [
  { valeur: "Python", libelle: "pour l'ingestion et la transformation" },
  { valeur: "Databricks", libelle: "pour les pipelines sur Azure" },
  { valeur: "Dollar Universe", libelle: "pour l'ordonnancement batch" },
];

export const experiences = [
  {
    poste: "Data Engineer / Consultant IT",
    entreprise: "MCB – Mauritius Commercial Bank",
    periode: "03/2026 – aujourd'hui",
    actuel: true,
    taches: [
      "Développer et maintenir des pipelines de données sur Azure Databricks.",
      "Migrer des rapports manuels VBA vers des flux automatisés en Python, ordonnancés sous Dollar Universe.",
      "Préparer, exécuter et ordonnancer les traitements batch ; contrôler les jobs et la conformité des fichiers de sortie.",
      "Adapter les scripts d'ingestion et de transformation aux évolutions des formats de fichiers sources.",
      "Superviser les flux, analyser les logs et spools en cas d'échec, corriger les anomalies.",
      "Escalader les incidents non résolus au Tech Lead et suivre les actions correctives.",
    ],
  },
  {
    poste: "Stage – Développeur FullStack",
    entreprise: "MESUPRES Tsimbazaza",
    periode: "02/2024 – 07/2024",
    taches: [
      "Conception et création d'une application Web.",
      "Analyse et visualisation de données.",
    ],
  },
];

export const competences = [
  {
    etape: "Ingestion",
    description: "Récupérer et lire les données sources",
    outils: ["Python", "pandas", "numpy", "SFTP", "Fichiers plats", "Temenos T24", "TAFJ / TAFC"],
  },
  {
    etape: "Transformation",
    description: "Nettoyer, contrôler, enrichir",
    outils: ["Azure Databricks", "SQL", "Python", "Azure Data Factory", "scikit-learn"],
  },
  {
    etape: "Orchestration",
    description: "Ordonnancer et surveiller les traitements",
    outils: ["Dollar Universe", "Jobs batch", "Analyse de logs / spools", "Linux", "Camunda"],
  },
  {
    etape: "Stockage & restitution",
    description: "Stocker, exposer, visualiser",
    outils: ["PostgreSQL", "MySQL", "jBase", "Azure Blob Storage", "matplotlib", "API REST"],
  },
];

export const autresOutils = ["Java", "Spring Boot", "Django REST Framework", "Git", "Docker", "Maven", "Postman", "TensorFlow"];

export const formations = [
  { titre: "Formation Java", lieu: "Mauritius Commercial Bank", annee: "2026" },
  { titre: "Formation Temenos T24", lieu: "Mauritius Commercial Bank", annee: "2026" },
  { titre: "Attestation en Data Science", lieu: "Orange Digital Center", annee: "2025" },
  { titre: "Licence en Informatique, Risques et Décisions", lieu: "ESMIA Mahamasina", annee: "2021 – 2024" },
  { titre: "Baccalauréat Scientifique", lieu: "Lycée Privé Rojom-pahasoavana Ankadinandriana", annee: "2021" },
];

export const projets = [
  {
    titre: "LemurFit",
    description:
      "SaaS multi-salles de gestion de salles de sport à Madagascar : adhérents, abonnements, paiements en Ariary (espèces, Mobile Money), séances, réservations et entrées. Essai gratuit de 30 jours.",
    techno: ["React.js", "Vite", "Java Spring Boot", "PostgreSQL", "Docker"],
    image: "lemurfit",
    lien: "https://lemurfit.com",
  },
  {
    titre: "SOS Fiara",
    description:
      "Application web de pièces détachées auto et de dépannage à Madagascar : l'automobiliste décrit son besoin une fois, les vendeurs et garages du quartier répondent avec prix et délai.",
    techno: ["React.js", "TypeScript", "Vite", "PWA"],
    image: "sosfiara",
    lien: "https://sosfiara.com",
  },
  {
    titre: "Portail des universités publiques malgaches",
    description:
      "Portail qui regroupe les informations utiles sur les universités publiques de Madagascar.",
    techno: ["React.js", "Java Spring Boot"],
    image: "accueil",
  },
  {
    titre: "Portfolio personnel",
    description: "Ce site : une vitrine de mon parcours et de mes compétences en data engineering.",
    techno: ["React.js"],
    image: "projet1",
  },
];

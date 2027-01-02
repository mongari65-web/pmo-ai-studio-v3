export interface Article {
  slug: string
  title: string
  excerpt: string
  category: string
  tags: string[]
  readTime: number
  date: string
  /** Date de dernière mise à jour (AAAA-MM-JJ), si l’article a été modifié après sa publication */
  updated?: string
  author: string
  youtubeId?: string
  featured?: boolean
  color: string
  emoji: string
}

export const CATEGORIES = [
  { id:"all",          label:"Tous",           emoji:"📚", color:"#7B5EFF" },
  { id:"fondamentaux", label:"Fondamentaux",   emoji:"📘", color:"#3b82f6" },
  { id:"cadrage",      label:"Cadrage et planification", emoji:"🗺️", color:"#22c55e" },
  { id:"pmo",          label:"PMO & PMBOK",    emoji:"📊", color:"#7B5EFF" },
  { id:"programmes",   label:"Programmes et portefeuille", emoji:"🗂️", color:"#8b5cf6" },
  { id:"agile",        label:"Agile",          emoji:"🔄", color:"#22c55e" },
  { id:"devops",       label:"DevOps",         emoji:"⚙️", color:"#3b82f6" },
  { id:"toc",          label:"TOC et chaîne critique", emoji:"⛓️", color:"#14b8a6" },
  { id:"ia",           label:"IA & Outils",    emoji:"🤖", color:"#f97316" },
  { id:"leadership",   label:"Leadership",     emoji:"🎯", color:"#ef4444" },
  { id:"certification",label:"Certification",  emoji:"🎓", color:"#f59e0b" },
]

export const ARTICLES: Article[] = [
  {
    slug: "cadrer-projet-en-une-page",
    title: "Cadrer un projet en une page : les 8 questions à poser avant de planifier",
    excerpt: "Objectifs, périmètre, risques, critères de succès : la fiche de cadrage d’une page qui évite la moitié des conflits de projet, avec un exemple complet et un prompt prêt à l’emploi.",
    category: "cadrage", tags: ["Cadrage","Fiche de cadrage","Périmètre","Objectifs"],
    readTime: 9, date: "2027-01-02", author: "Abdelhafid TOUIL, PMP",
    youtubeId: "QU0MKvTV70A", color: "#22c55e", emoji: "🗺️"
  },
  {
    slug: "multitache-tue-vos-projets",
    title: "Le multitâche tue vos projets : la loi de Little expliquée avec des chiffres",
    excerpt: "À 20 % sur cinq projets, vous livrez cinq retards. Voici pourquoi travailler sur moins de sujets à la fois fait sortir les projets plus vite, et comment le mettre en place lundi.",
    category: "toc", tags: ["Multitâche","Loi de Little","WIP","Kanban","Délais"],
    readTime: 8, date: "2027-01-02", author: "Abdelhafid TOUIL, PMP",
    youtubeId: "PkAHfHvRrHc", color: "#14b8a6", emoji: "⛓️"
  },
  {
    slug: "prioriser-portefeuille-projets",
    title: "Prioriser son portefeuille de projets : une méthode simple en 5 critères",
    excerpt: "Valeur, alignement, urgence, risque, capacité : comment classer vos projets sans querelle, avec un exemple chiffré, une matrice valeur/effort et la règle d’or pour arrêter un projet.",
    category: "programmes", tags: ["Portefeuille","Priorisation","Arbitrage","PMO"],
    readTime: 9, date: "2027-01-02", author: "Abdelhafid TOUIL, PMP",
    youtubeId: "p8tmdeCtrcE", color: "#8b5cf6", emoji: "🗂️"
  },
  {
    slug: "scrum-kanban-safe-choisir",
    title: "Scrum, Kanban ou SAFe : comment choisir selon votre contexte",
    excerpt: "Trois cadres, trois situations. Un arbre de décision en deux questions pour orienter votre choix, les limites de chacun et comment les mélanger sans vous perdre.",
    category: "agile", tags: ["Scrum","Kanban","SAFe","Agile","Choix"],
    readTime: 8, date: "2027-01-02", author: "Abdelhafid TOUIL, PMP",
    youtubeId: "TB5MDSPufq8", color: "#22c55e", emoji: "🔄"
  },
  {
    slug: "projet-programme-portefeuille-pmo",
    title: "Projet, programme, portefeuille, PMO : la différence, enfin expliquée simplement",
    excerpt: "Quatre mots que tout le monde mélange en réunion. Voici ce que chacun signifie, à quelle question il répond, et comment s’y retrouver sans jargon.",
    category: "fondamentaux", tags: ["Projet","Programme","Portefeuille","PMO","Fondamentaux"],
    readTime: 9, date: "2027-01-02", author: "Abdelhafid TOUIL, PMP",
    youtubeId: "PWzmIa74KMI", featured: true, color: "#3b82f6", emoji: "📘"
  },
  {
    slug: "ia-chef-de-projet-5-usages",
    title: "L’IA pour le chef de projet : 5 usages concrets avec les prompts à copier",
    excerpt: "Compte rendu, risques, découpage en tâches, message délicat, point d’avancement : cinq usages rentables dès demain, avec les prompts prêts à l’emploi et les garde-fous.",
    category: "ia", tags: ["IA","Prompts","Chef de projet","Productivité","Claude"],
    readTime: 10, date: "2027-01-02", author: "Abdelhafid TOUIL, PMP",
    youtubeId: "8VotwLAvlR8", featured: true, color: "#f97316", emoji: "🤖"
  },
  {
    slug: "chaine-critique-ccpm",
    title: "Chaîne critique : comment tenir une date quand tous les chantiers se partagent la même équipe",
    excerpt: "Trois histoires d’IT que vous connaissez, quatre pièges qui font glisser les dates et cinq outils de la chaîne critique (Goldratt) pour y répondre, sans logiciel dédié.",
    category: "toc", tags: ["Chaîne critique","CCPM","Goldratt","TOC","Planning","Cloud"],
    readTime: 13, date: "2027-01-01", author: "Abdelhafid TOUIL, PMP",
    youtubeId: "zUfjVganOCE", featured: true, color: "#14b8a6", emoji: "⛓️"
  },
  {
    slug: "cpi-inferieur-1-sauver-projet",
    title: "CPI < 1 : Comment sauver votre projet avant qu'il soit trop tard",
    excerpt: "Votre CPI est à 0.83. Le client s'impatiente. Le budget s'envole. Voici le guide complet pour analyser, communiquer et reprendre le contrôle de votre projet en dépassement.",
    category: "pmo", tags: ["EVM","CPI","Budget","PMBOK","Chef de Projet"],
    readTime: 8, date: "2026-05-20", author: "Abdelhafid TOUIL, PMP",
    featured: true, color: "#ef4444", emoji: "💸"
  },
  {
    slug: "evm-5-minutes-cpi-spi-eac-tcpi",
    title: "L’EVM expliqué simplement : de la peinture d’une pièce à un projet à 100 000 €",
    excerpt: "PV, EV, AC, CPI, SPI, EAC, TCPI : la méthode de la valeur acquise construite pas à pas, d’une pièce à peindre jusqu’à un projet suivi semaine par semaine, avec les courbes et les prévisions.",
    category: "pmo", tags: ["EVM","CPI","SPI","EAC","TCPI","Budget"],
    readTime: 11, date: "2026-05-18", updated: "2027-01-02", author: "Abdelhafid TOUIL, PMP", youtubeId: "mEbzZ6OmGOA",
    featured: true, color: "#7B5EFF", emoji: "📈"
  },
  {
    slug: "evm-cas-reel-hotel-atlantis-marrakech",
    title: "EVM en 5 minutes : CPI, SPI, EAC, TCPI expliqués avec un exemple réel à 2.5M€",
    excerpt: "L'Earned Value Management démystifié. Toutes les formules avec l'exemple concret de la Rénovation Hôtel Atlantis Marrakech. Courbes S, indicateurs, prévisions.",
    category: "pmo", tags: ["EVM","CPI","SPI","EAC","TCPI","Cas réel"],
    readTime: 12, date: "2027-01-02", author: "Abdelhafid TOUIL, PMP", youtubeId: "2sGwsQmusL8",
    color: "#7B5EFF", emoji: "🏨"
  },
  {
    slug: "raid-register-guide-complet",
    title: "RAID Register : Le guide complet pour gérer risques, actions, issues et décisions",
    excerpt: "8 risques identifiés, 3 critiques ouverts, 0 résolus. Comment transformer votre RAID en outil de pilotage proactif ? Guide avec template et exemples réels.",
    category: "pmo", tags: ["RAID","Risques","Gestion Projet","PMBOK"],
    readTime: 7, date: "2026-05-16", author: "Abdelhafid TOUIL, PMP",
    featured: true, color: "#f59e0b", emoji: "⚠️"
  },
  {
    slug: "sprint-planning-guide-8-etapes",
    title: "Sprint Planning en 8 étapes — Guide complet Scrum 2026",
    excerpt: "Le Sprint Planning est la cérémonie la plus critique de Scrum. Découvrez les 8 étapes pour planifier efficacement, calculer la vélocité et définir un Sprint Goal percutant.",
    category: "agile", tags: ["Scrum","Sprint","Agile","SAFe","Vélocité"],
    readTime: 10, date: "2026-05-14", author: "Abdelhafid TOUIL, PMP SAFe",
    color: "#22c55e", emoji: "📅"
  },
  {
    slug: "devops-pmo-reconcilier",
    title: "DevOps + PMO : Comment réconcilier deux mondes apparemment opposés",
    excerpt: "Les équipes DevOps rejettent souvent le PMO. Pourtant les deux approches sont complémentaires. Découvrez le framework Hybrid DevOps-PMO avec CI/CD et PMBOK.",
    category: "devops", tags: ["DevOps","PMO","CI/CD","Agile","Hybride"],
    readTime: 9, date: "2026-05-12", author: "Abdelhafid TOUIL, PMP DevOps Leader",
    color: "#3b82f6", emoji: "⚙️"
  },
  {
    slug: "pmp-2026-guide-preparation",
    title: "PMP 2026 : Tout ce qui a changé — Guide de préparation complet",
    excerpt: "180 questions, 50% Agile, formats multiples. L'examen PMP a profondément évolué. Voici le guide complet pour réussir du premier coup avec notre simulateur 225 questions.",
    category: "certification", tags: ["PMP","PMI","PMBOK7","Certification","Examen"],
    readTime: 15, date: "2026-05-10", author: "Abdelhafid TOUIL, PMP",
    featured: true, color: "#f59e0b", emoji: "🎓"
  },
  {
    slug: "thomas-kilmann-conflits-projet",
    title: "Thomas-Kilmann : 5 styles pour gérer les conflits en équipe projet",
    excerpt: "Compétition, Collaboration, Compromis, Évitement, Accommodation. Quel style adopter selon le contexte ? Guide pratique avec matrice et cas d'usage en gestion de projet.",
    category: "leadership", tags: ["Leadership","Conflits","Thomas-Kilmann","Équipe"],
    readTime: 8, date: "2026-05-08", author: "Abdelhafid TOUIL, PMP",
    color: "#ef4444", emoji: "🤝"
  },
  {
    slug: "claude-ai-gantt-30-secondes",
    title: "Claude AI + PMO AI Studio : Générer un Gantt complet en 30 secondes",
    excerpt: "Tutoriel pas-à-pas pour utiliser l'IA générative en gestion de projet. De la description textuelle au Gantt avec 20 tâches, dépendances et chemin critique automatique.",
    category: "ia", tags: ["Claude AI","IA","Gantt","PMO AI Studio","Automatisation"],
    readTime: 6, date: "2026-05-06", author: "Abdelhafid TOUIL, PMP",
    color: "#f97316", emoji: "🤖"
  },
  {
    slug: "safe-6-guide-illustre",
    title: "Framework Agile Scalable pour les nuls — Guide illustré avec schémas et exemples",
    excerpt: "Scaled Agile Framework version 6. Teams, ART, Solution Train, Portfolio. Tout le framework expliqué avec des schémas clairs, PI Planning et métriques.",
    category: "agile", tags: ["SAFe","SAFe6","Agile","PI Planning","ART"],
    readTime: 14, date: "2026-05-04", author: "Abdelhafid TOUIL, PMP Framework Agile Scalable",
    color: "#22c55e", emoji: "🔄"
  },
  {
    slug: "okr-vs-kpi-quelle-difference",
    title: "OKR vs KPI : Quelle différence et comment les utiliser ensemble ?",
    excerpt: "Les OKR (Objectives & Key Results) et les KPI (Key Performance Indicators) sont complémentaires. Découvrez comment combiner les deux pour piloter votre projet avec précision.",
    category: "pmo", tags: ["OKR","KPI","Performance","Pilotage","PMBOK7"],
    readTime: 7, date: "2026-05-02", author: "Abdelhafid TOUIL, PMP",
    color: "#7B5EFF", emoji: "🎯"
  },
]

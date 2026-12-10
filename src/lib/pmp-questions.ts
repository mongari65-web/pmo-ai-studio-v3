// Banque de questions d'entraînement (45 questions, 3 lots par domaine).
// Alignée sur la structure 2026 : Personnes / Processus / Environnement métier.
// Questions originales rédigées pour PMO AI Studio : elles ne reprennent aucune question officielle du PMI.
export interface PMPSeedQuestion { id:number; lot:number; level:string; domain:string; pmbok:string; question:string; options:string[]; correct:number; explanation:string }

export const PMP_QUESTIONS: PMPSeedQuestion[] = [
 {
  "id": 1,
  "lot": 1,
  "level": "facile",
  "domain": "Personnes",
  "pmbok": "Conflits",
  "question": "Deux membres de l'équipe s'opposent sur l'approche technique et le désaccord ralentit le sprint. Quelle est la première action la plus appropriée ?",
  "options": [
   "Réunir les deux personnes pour comprendre chaque point de vue et chercher une solution commune",
   "Escalader immédiatement au sponsor",
   "Trancher seul en faveur du plus expérimenté",
   "Attendre que le conflit pèse sur le budget"
  ],
  "correct": 0,
  "explanation": "On privilégie la résolution collaborative du problème avant toute escalade."
 },
 {
  "id": 2,
  "lot": 1,
  "level": "facile",
  "domain": "Personnes",
  "pmbok": "Leadership",
  "question": "Dans une équipe agile auto-organisée, quel comportement illustre le leadership serviteur ?",
  "options": [
   "Affecter les tâches à chaque membre",
   "Valider chaque décision technique",
   "Contrôler le temps passé par tâche",
   "Lever les obstacles et faciliter les décisions de l'équipe"
  ],
  "correct": 3,
  "explanation": "Le leader serviteur met son énergie au service de l'équipe : il facilite, protège et débloque."
 },
 {
  "id": 3,
  "lot": 1,
  "level": "facile",
  "domain": "Personnes",
  "pmbok": "Équipes distantes",
  "question": "Une équipe répartie sur plusieurs fuseaux horaires peine à collaborer. Que mettre en place en priorité ?",
  "options": [
   "Les mêmes horaires imposés à tous",
   "Uniquement des e-mails",
   "Des règles de collaboration définies avec l'équipe (créneaux communs, canaux, documentation)",
   "La suppression des réunions"
  ],
  "correct": 2,
  "explanation": "Un accord d'équipe construit ensemble crée de la cohésion malgré la distance."
 },
 {
  "id": 4,
  "lot": 1,
  "level": "facile",
  "domain": "Personnes",
  "pmbok": "Développement d'équipe",
  "question": "Selon le modèle de Tuckman, à quel stade les désaccords sur les rôles et les méthodes apparaissent-ils le plus souvent ?",
  "options": [
   "Formation (forming)",
   "Turbulence (storming)",
   "Normalisation (norming)",
   "Performance (performing)"
  ],
  "correct": 1,
  "explanation": "Le stade de turbulence révèle les tensions sur les rôles et les façons de travailler."
 },
 {
  "id": 5,
  "lot": 1,
  "level": "difficile",
  "domain": "Personnes",
  "pmbok": "Sponsor",
  "question": "Le sponsor est très peu disponible et les décisions s'accumulent. Que faire ?",
  "options": [
   "Clarifier l'engagement attendu, convenir d'un rythme de décision et d'un suppléant",
   "Poursuivre sans aucune validation",
   "Remplacer le sponsor de sa propre initiative",
   "Suspendre le projet sans en parler"
  ],
  "correct": 0,
  "explanation": "Le rôle du sponsor se négocie : fréquence, délégation et circuit de décision doivent être explicites."
 },
 {
  "id": 6,
  "lot": 1,
  "level": "facile",
  "domain": "Personnes",
  "pmbok": "Parties prenantes",
  "question": "Une partie prenante a un fort pouvoir mais un faible intérêt pour le projet. Quelle stratégie adopter ?",
  "options": [
   "La gérer de très près au quotidien",
   "L'informer seulement en fin de projet",
   "La surveiller sans jamais la contacter",
   "La tenir satisfaite sans la surcharger d'informations"
  ],
  "correct": 3,
  "explanation": "Dans la grille pouvoir/intérêt, fort pouvoir et faible intérêt correspond à « tenir satisfait »."
 },
 {
  "id": 7,
  "lot": 1,
  "level": "difficile",
  "domain": "Personnes",
  "pmbok": "IA et équipe",
  "question": "Des membres utilisent un outil d'IA générative pour rédiger des comptes rendus, et l'un d'eux s'inquiète de la confidentialité. Quelle réponse est la plus adaptée ?",
  "options": [
   "Interdire toute utilisation de l'IA",
   "Laisser chacun décider seul",
   "Définir avec l'équipe des règles d'usage : outils validés, données autorisées, relecture humaine",
   "Autoriser l'usage de tout outil gratuit"
  ],
  "correct": 2,
  "explanation": "L'IA se cadre par des règles claires et partagées : données, outils, responsabilité de la relecture."
 },
 {
  "id": 8,
  "lot": 1,
  "level": "difficile",
  "domain": "Personnes",
  "pmbok": "Motivation",
  "question": "Un membre très compétent refuse de partager ses connaissances. Quelle démarche est la plus efficace ?",
  "options": [
   "Le sanctionner devant l'équipe",
   "Comprendre ses motivations et valoriser le partage (reconnaissance, temps dédié)",
   "Lui retirer ses responsabilités",
   "L'isoler du reste de l'équipe"
  ],
  "correct": 1,
  "explanation": "Le blocage a souvent une cause (peur de perdre son rôle, surcharge) : on la traite avant d'agir."
 },
 {
  "id": 9,
  "lot": 1,
  "level": "difficile",
  "domain": "Personnes",
  "pmbok": "Décision d'équipe",
  "question": "Les opinions divergent fortement sur le choix d'une solution. Quelle technique implique le mieux toute l'équipe ?",
  "options": [
   "Définir ensemble les critères, puis voter de manière pondérée après échange",
   "Laisser décider le plus senior",
   "Tirer au sort",
   "Voter immédiatement à main levée sans discussion"
  ],
  "correct": 0,
  "explanation": "Des critères partagés rendent la décision plus objective et mieux acceptée."
 },
 {
  "id": 10,
  "lot": 1,
  "level": "facile",
  "domain": "Personnes",
  "pmbok": "Intelligence émotionnelle",
  "question": "Un membre est démotivé après un changement de périmètre. Quel est le meilleur premier réflexe ?",
  "options": [
   "Lui rappeler ce que dit le contrat",
   "Lui demander de s'adapter sans discussion",
   "Prévenir immédiatement les RH",
   "L'écouter, reconnaître l'impact et clarifier ensemble la suite"
  ],
  "correct": 3,
  "explanation": "L'écoute active rétablit la confiance avant de rechercher des solutions."
 },
 {
  "id": 11,
  "lot": 1,
  "level": "facile",
  "domain": "Personnes",
  "pmbok": "Compétences",
  "question": "Un écart de compétences est identifié sur une technologie clé du projet. Que faire ?",
  "options": [
   "Ignorer l'écart",
   "Remplacer toute l'équipe",
   "Prévoir un plan de montée en compétences : formation, binômage ou renfort ciblé",
   "Sous-traiter sans analyse préalable"
  ],
  "correct": 2,
  "explanation": "On comble l'écart de manière ciblée, en tenant compte du planning et du budget."
 },
 {
  "id": 12,
  "lot": 1,
  "level": "difficile",
  "domain": "Personnes",
  "pmbok": "Agile",
  "question": "Le Product Owner modifie les priorités en cours de sprint, à répétition. Quelle réponse est la plus conforme à l'agilité ?",
  "options": [
   "Accepter tous les changements au fil de l'eau",
   "Protéger l'objectif du sprint et traiter les changements dans le backlog pour le sprint suivant",
   "Allonger le sprint à chaque fois",
   "Ajouter des membres en cours de sprint"
  ],
  "correct": 1,
  "explanation": "L'objectif du sprint est protégé ; l'adaptation se fait au prochain planning."
 },
 {
  "id": 13,
  "lot": 1,
  "level": "facile",
  "domain": "Personnes",
  "pmbok": "Rituels",
  "question": "La mêlée quotidienne dure 40 minutes et part dans le détail technique. Que faire ?",
  "options": [
   "Recentrer sur l'objectif, la limiter à 15 minutes et traiter le détail hors réunion",
   "La supprimer",
   "L'allonger pour tout traiter",
   "La rendre facultative"
  ],
  "correct": 0,
  "explanation": "La mêlée est un point de synchronisation court ; le détail se traite à part."
 },
 {
  "id": 14,
  "lot": 1,
  "level": "difficile",
  "domain": "Personnes",
  "pmbok": "Diversité",
  "question": "Une équipe multiculturelle connaît des malentendus de communication. Quelle action est la plus pertinente ?",
  "options": [
   "Imposer la culture du chef de projet",
   "Séparer les sous-groupes",
   "Limiter les échanges au strict nécessaire",
   "Établir un accord d'équipe sur les normes de communication et sensibiliser aux différences"
  ],
  "correct": 3,
  "explanation": "Rendre les attentes explicites réduit les malentendus et renforce l'inclusion."
 },
 {
  "id": 15,
  "lot": 1,
  "level": "tres-difficile",
  "domain": "Personnes",
  "pmbok": "Charge et bien-être",
  "question": "L'équipe est en surcharge durable et les signes d'épuisement apparaissent. Que doit faire le chef de projet ?",
  "options": [
   "Demander des heures supplémentaires",
   "Garder le problème au sein de l'équipe",
   "Revoir la charge et le périmètre avec le sponsor pour protéger la capacité de l'équipe",
   "Remplacer les personnes les plus fatiguées"
  ],
  "correct": 2,
  "explanation": "Un rythme durable est une responsabilité de pilotage : on agit sur la charge et le périmètre."
 },
 {
  "id": 16,
  "lot": 2,
  "level": "facile",
  "domain": "Processus",
  "pmbok": "EVM",
  "question": "PV = 100 000 €, EV = 80 000 €, AC = 90 000 €. Quel est l'indice de performance des délais (SPI) ?",
  "options": [
   "1,25",
   "0,89",
   "0,80",
   "1,13"
  ],
  "correct": 2,
  "explanation": "SPI = EV / PV = 80 000 / 100 000 = 0,80 : le projet est en retard."
 },
 {
  "id": 17,
  "lot": 2,
  "level": "facile",
  "domain": "Processus",
  "pmbok": "EVM",
  "question": "Avec PV = 100 000 €, EV = 80 000 € et AC = 90 000 €, quel est l'indice de performance des coûts (CPI) ?",
  "options": [
   "1,13",
   "0,89",
   "0,80",
   "1,25"
  ],
  "correct": 1,
  "explanation": "CPI = EV / AC = 80 000 / 90 000 ≈ 0,89 : le projet dépense plus que prévu."
 },
 {
  "id": 18,
  "lot": 2,
  "level": "difficile",
  "domain": "Processus",
  "pmbok": "EVM",
  "question": "BAC = 500 000 € et CPI = 0,8. Si l'écart de coût actuel est supposé durer, quelle est l'estimation à terminaison (EAC) ?",
  "options": [
   "625 000 €",
   "500 000 €",
   "562 500 €",
   "400 000 €"
  ],
  "correct": 0,
  "explanation": "EAC = BAC / CPI = 500 000 / 0,8 = 625 000 €."
 },
 {
  "id": 19,
  "lot": 2,
  "level": "facile",
  "domain": "Processus",
  "pmbok": "Planification",
  "question": "Que représente le chemin critique d'un projet ?",
  "options": [
   "Le chemin qui mobilise le plus de ressources",
   "Le chemin le plus coûteux",
   "Le chemin comportant le plus de risques",
   "La séquence d'activités la plus longue, qui détermine la durée minimale du projet"
  ],
  "correct": 3,
  "explanation": "Tout retard sur une activité du chemin critique retarde la fin du projet."
 },
 {
  "id": 20,
  "lot": 2,
  "level": "facile",
  "domain": "Processus",
  "pmbok": "Risques",
  "question": "Souscrire une assurance pour couvrir un risque correspond à quelle stratégie de réponse à une menace ?",
  "options": [
   "Éviter",
   "Atténuer",
   "Transférer",
   "Accepter"
  ],
  "correct": 2,
  "explanation": "Le transfert déplace l'impact vers un tiers (assurance, contrat à prix fixe), sans supprimer le risque."
 },
 {
  "id": 21,
  "lot": 2,
  "level": "difficile",
  "domain": "Processus",
  "pmbok": "Changements",
  "question": "Un client demande une modification importante du périmètre. Quelle est la première étape dans un cadre prédictif ?",
  "options": [
   "L'intégrer immédiatement au planning",
   "L'évaluer (périmètre, délai, coût, risques) via le processus de maîtrise des changements",
   "La refuser systématiquement",
   "L'ajouter au backlog sans analyse"
  ],
  "correct": 1,
  "explanation": "Toute demande est analysée puis approuvée ou rejetée par l'instance de décision."
 },
 {
  "id": 22,
  "lot": 2,
  "level": "difficile",
  "domain": "Processus",
  "pmbok": "Hybride",
  "question": "Dans quel cas une approche hybride est-elle la plus pertinente ?",
  "options": [
   "Quand le projet mêle des éléments stables (cadre réglementaire, infrastructure) et des éléments très incertains (fonctionnalités)",
   "Quand l'équipe refuse de planifier",
   "Seulement pour les très petits projets",
   "Jamais, il faut choisir une seule approche"
  ],
  "correct": 0,
  "explanation": "L'hybride combine planification prédictive et adaptation itérative selon la nature des livrables."
 },
 {
  "id": 23,
  "lot": 2,
  "level": "facile",
  "domain": "Processus",
  "pmbok": "Agile",
  "question": "Qui est responsable de l'ordre de priorité du Product Backlog dans Scrum ?",
  "options": [
   "Le Scrum Master",
   "L'équipe de développement seule",
   "Le chef de projet",
   "Le Product Owner"
  ],
  "correct": 3,
  "explanation": "Le Product Owner maximise la valeur du produit et ordonne le backlog."
 },
 {
  "id": 24,
  "lot": 2,
  "level": "difficile",
  "domain": "Processus",
  "pmbok": "Agile",
  "question": "À quoi sert principalement la vélocité d'une équipe ?",
  "options": [
   "À mesurer la performance individuelle",
   "À comparer les équipes entre elles",
   "À prévoir la capacité de l'équipe sur les prochaines itérations",
   "À calculer le budget du projet"
  ],
  "correct": 2,
  "explanation": "La vélocité est un outil de prévision propre à l'équipe, pas un indicateur de performance individuelle."
 },
 {
  "id": 25,
  "lot": 2,
  "level": "difficile",
  "domain": "Processus",
  "pmbok": "Qualité",
  "question": "Lequel de ces éléments fait partie des coûts de non-conformité ?",
  "options": [
   "La formation de l'équipe",
   "Le retravail (rework) des livrables défectueux",
   "La prévention des défauts",
   "Les inspections planifiées"
  ],
  "correct": 1,
  "explanation": "Prévention et évaluation sont des coûts de conformité ; le retravail est un coût de non-conformité."
 },
 {
  "id": 26,
  "lot": 2,
  "level": "tres-difficile",
  "domain": "Processus",
  "pmbok": "IA et planification",
  "question": "Un outil d'IA propose une estimation de durée pour votre projet. Quelle utilisation est la plus responsable ?",
  "options": [
   "L'utiliser comme avis complémentaire, la valider avec l'équipe et les données historiques, et documenter les hypothèses",
   "L'appliquer telle quelle dans le planning",
   "L'ignorer systématiquement",
   "La communiquer au client avant toute validation"
  ],
  "correct": 0,
  "explanation": "L'IA aide à estimer, mais la responsabilité de l'estimation reste humaine et argumentée."
 },
 {
  "id": 27,
  "lot": 2,
  "level": "difficile",
  "domain": "Processus",
  "pmbok": "Planification",
  "question": "Quelle technique ajoute des ressources aux activités du chemin critique pour raccourcir la durée sans modifier le périmètre ?",
  "options": [
   "Le fast tracking",
   "Le lissage des ressources",
   "La simulation de Monte-Carlo",
   "La compression (crashing)"
  ],
  "correct": 3,
  "explanation": "Le crashing augmente les coûts pour gagner du temps ; le fast tracking, lui, chevauche des activités."
 },
 {
  "id": 28,
  "lot": 2,
  "level": "difficile",
  "domain": "Processus",
  "pmbok": "Communication",
  "question": "Une équipe compte 6 personnes. Combien de canaux de communication existe-t-il entre elles ?",
  "options": [
   "12",
   "30",
   "15",
   "6"
  ],
  "correct": 2,
  "explanation": "n(n-1)/2 = 6×5/2 = 15 canaux."
 },
 {
  "id": 29,
  "lot": 2,
  "level": "difficile",
  "domain": "Processus",
  "pmbok": "Achats",
  "question": "Dans un contrat à prix fixe, qui porte principalement le risque de dépassement de coût ?",
  "options": [
   "L'acheteur",
   "Le fournisseur",
   "Les deux à parts égales",
   "Le sponsor du projet"
  ],
  "correct": 1,
  "explanation": "Le prix est figé : tout dépassement est supporté par le vendeur."
 },
 {
  "id": 30,
  "lot": 2,
  "level": "facile",
  "domain": "Processus",
  "pmbok": "Rétrospective",
  "question": "Quel est l'objectif principal d'une rétrospective ?",
  "options": [
   "Identifier des améliorations concrètes du fonctionnement de l'équipe",
   "Évaluer la performance de chaque individu",
   "Présenter l'incrément au client",
   "Planifier le sprint suivant"
  ],
  "correct": 0,
  "explanation": "La rétrospective alimente l'amélioration continue du processus de travail."
 },
 {
  "id": 31,
  "lot": 3,
  "level": "facile",
  "domain": "Environnement",
  "pmbok": "Valeur",
  "question": "Dans une approche centrée sur la valeur, qu'est-ce qui mesure d'abord le succès d'un projet ?",
  "options": [
   "Les bénéfices obtenus pour l'organisation, au-delà de la livraison",
   "Le respect du planning uniquement",
   "Le nombre de réunions tenues",
   "La consommation totale du budget"
  ],
  "correct": 0,
  "explanation": "Livrer dans les temps ne suffit pas : ce qui compte, ce sont les résultats et la valeur réalisés."
 },
 {
  "id": 32,
  "lot": 3,
  "level": "difficile",
  "domain": "Environnement",
  "pmbok": "Bénéfices",
  "question": "Après la livraison du projet, qui est responsable de la réalisation des bénéfices ?",
  "options": [
   "Le chef de projet seul",
   "L'équipe de test",
   "Le fournisseur externe",
   "Le responsable des bénéfices côté organisation (sponsor ou métier)"
  ],
  "correct": 3,
  "explanation": "Les bénéfices se matérialisent dans l'exploitation, sous la responsabilité de l'organisation."
 },
 {
  "id": 33,
  "lot": 3,
  "level": "difficile",
  "domain": "Environnement",
  "pmbok": "Conformité",
  "question": "Une nouvelle réglementation (protection des données) impacte un projet en cours. Que faire ?",
  "options": [
   "L'ignorer jusqu'à la fin",
   "Arrêter immédiatement le projet",
   "Évaluer l'impact, mettre à jour périmètre et risques, puis faire approuver via la maîtrise des changements",
   "Demander à l'équipe de la contourner"
  ],
  "correct": 2,
  "explanation": "La conformité est une exigence : on l'intègre au projet de façon traçable et validée."
 },
 {
  "id": 34,
  "lot": 3,
  "level": "facile",
  "domain": "Environnement",
  "pmbok": "Durabilité",
  "question": "Que signifie intégrer la durabilité dans un projet ?",
  "options": [
   "Réduire le budget au minimum",
   "Prendre en compte les impacts environnementaux, sociaux et économiques dans les décisions",
   "Éviter tout risque",
   "Se limiter au recyclage des déchets de bureau"
  ],
  "correct": 1,
  "explanation": "La durabilité s'intègre aux critères de décision, aux risques et aux livrables du projet."
 },
 {
  "id": 35,
  "lot": 3,
  "level": "tres-difficile",
  "domain": "Environnement",
  "pmbok": "Gouvernance IA",
  "question": "Avant de déployer une solution d'IA dans un projet, quel élément relève de la gouvernance ?",
  "options": [
   "Définir responsabilités, qualité des données, transparence et revue humaine des décisions sensibles",
   "Choisir l'interface graphique",
   "Désactiver la journalisation pour gagner du temps",
   "Supprimer la documentation technique"
  ],
  "correct": 0,
  "explanation": "La gouvernance de l'IA clarifie qui est responsable, comment on contrôle et comment on explique les résultats."
 },
 {
  "id": 36,
  "lot": 3,
  "level": "difficile",
  "domain": "Environnement",
  "pmbok": "Projets IA",
  "question": "Dans un projet d'IA, quelle mesure est la plus adaptée pour limiter le risque de biais ?",
  "options": [
   "Accélérer le déploiement",
   "Réduire les phases de test",
   "Utiliser uniquement les données les plus récentes",
   "Évaluer et surveiller la qualité et la représentativité des données, et tester les résultats"
  ],
  "correct": 3,
  "explanation": "Les biais viennent souvent des données : on les contrôle avant et après la mise en production."
 },
 {
  "id": 37,
  "lot": 3,
  "level": "facile",
  "domain": "Environnement",
  "pmbok": "Changement",
  "question": "Des utilisateurs résistent à un changement organisationnel lié au projet. Quelle approche est la plus efficace ?",
  "options": [
   "Imposer le changement sans explication",
   "Ignorer la résistance",
   "Les impliquer tôt, expliquer les raisons du changement, former et recueillir leurs retours",
   "Remplacer les utilisateurs concernés"
  ],
  "correct": 2,
  "explanation": "L'adhésion se construit par la communication, la participation et l'accompagnement."
 },
 {
  "id": 38,
  "lot": 3,
  "level": "difficile",
  "domain": "Environnement",
  "pmbok": "PMO",
  "question": "Qu'est-ce qui caractérise un PMO de type directif ?",
  "options": [
   "Il fournit seulement des modèles et des bonnes pratiques",
   "Il prend directement en charge la gestion des projets",
   "Il se limite à auditer la conformité",
   "Il archive les documents de projet"
  ],
  "correct": 1,
  "explanation": "Le PMO directif assure lui-même la gestion des projets, contrairement au PMO de soutien ou de contrôle."
 },
 {
  "id": 39,
  "lot": 3,
  "level": "difficile",
  "domain": "Environnement",
  "pmbok": "Environnement",
  "question": "Lequel de ces éléments est un facteur environnemental de l'entreprise ?",
  "options": [
   "La culture organisationnelle et les conditions du marché",
   "Les modèles de documents de projets passés",
   "La base de leçons apprises",
   "Les procédures standard de l'organisation"
  ],
  "correct": 0,
  "explanation": "Les facteurs environnementaux sont externes ou propres à l'organisation ; modèles, leçons et procédures sont des actifs organisationnels."
 },
 {
  "id": 40,
  "lot": 3,
  "level": "difficile",
  "domain": "Environnement",
  "pmbok": "Alignement",
  "question": "Un projet n'est plus aligné avec la nouvelle stratégie de l'organisation. Que faire ?",
  "options": [
   "Continuer comme prévu",
   "Masquer l'écart à la direction",
   "Doubler le budget pour accélérer",
   "Réévaluer avec le sponsor et l'instance de gouvernance : poursuivre, ajuster ou arrêter"
  ],
  "correct": 3,
  "explanation": "La décision de continuer se base sur la valeur attendue et l'alignement stratégique."
 },
 {
  "id": 41,
  "lot": 3,
  "level": "difficile",
  "domain": "Environnement",
  "pmbok": "Décision",
  "question": "Pour décider de poursuivre ou d'arrêter un projet, que doit-on principalement considérer ?",
  "options": [
   "Les dépenses déjà engagées",
   "La durée déjà écoulée",
   "Les coûts et bénéfices restant à venir",
   "L'effort déjà fourni par l'équipe"
  ],
  "correct": 2,
  "explanation": "Les coûts irrécupérables ne doivent pas peser sur la décision : on regarde l'avenir."
 },
 {
  "id": 42,
  "lot": 3,
  "level": "facile",
  "domain": "Environnement",
  "pmbok": "Éthique",
  "question": "Pendant un appel d'offres, un fournisseur candidat vous offre un cadeau de valeur. Que faire ?",
  "options": [
   "L'accepter discrètement",
   "Le refuser et le signaler conformément au code de conduite",
   "Le partager avec l'équipe",
   "Le garder en attendant la fin de l'appel d'offres"
  ],
  "correct": 1,
  "explanation": "Un cadeau d'un candidat crée un conflit d'intérêts : on refuse et on déclare."
 },
 {
  "id": 43,
  "lot": 3,
  "level": "difficile",
  "domain": "Environnement",
  "pmbok": "Rentabilité",
  "question": "Un projet coûte 200 000 € et doit générer 260 000 € de bénéfices. Quel est le ROI ?",
  "options": [
   "30 %",
   "130 %",
   "23 %",
   "60 %"
  ],
  "correct": 0,
  "explanation": "ROI = (bénéfices − coût) / coût = 60 000 / 200 000 = 30 %."
 },
 {
  "id": 44,
  "lot": 3,
  "level": "difficile",
  "domain": "Environnement",
  "pmbok": "Rentabilité",
  "question": "Un investissement de 120 000 € génère 40 000 € de bénéfices par an. Quel est le délai de récupération ?",
  "options": [
   "4 ans",
   "2 ans",
   "1,5 an",
   "3 ans"
  ],
  "correct": 3,
  "explanation": "Délai de récupération = investissement / bénéfice annuel = 120 000 / 40 000 = 3 ans."
 },
 {
  "id": 45,
  "lot": 3,
  "level": "difficile",
  "domain": "Environnement",
  "pmbok": "Choix d'approche",
  "question": "Sur quelle base choisit-on l'approche de pilotage (prédictive, agile, hybride) ?",
  "options": [
   "La seule préférence du chef de projet",
   "L'approche utilisée sur le projet précédent",
   "Le contexte : incertitude, contraintes, culture de l'organisation et parties prenantes",
   "Un tirage au sort pour rester neutre"
  ],
  "correct": 2,
  "explanation": "L'approche est adaptée (tailoring) au contexte du projet, pas imposée par habitude."
 }
]

// Banque avancée : 45 questions situationnelles plus difficiles (lots 4 à 6), alignées sur la structure 2026.
// Questions originales rédigées pour PMO AI Studio : elles ne reprennent aucune question officielle du PMI.
import type { PMPSeedQuestion } from "./pmp-questions"

export const PMP_QUESTIONS_AVANCEES: PMPSeedQuestion[] = [
 {
  "id": 46,
  "lot": 4,
  "level": "tres-difficile",
  "domain": "Personnes",
  "pmbok": "Conflits",
  "question": "Deux responsables, développement et qualité, s'opposent depuis une semaine sur le niveau de test requis avant la mise en production prévue dans cinq jours. Une première médiation collaborative n'a rien réglé. Que faites-vous ?",
  "options": [
   "Escalader immédiatement au sponsor pour qu'il tranche",
   "Animer une session pour définir ensemble des critères d'acceptation mesurables fondés sur le risque produit, puis documenter la décision",
   "Imposer un compromis à mi-chemin sans analyser les risques",
   "Repousser la mise en production sans en discuter avec eux"
  ],
  "correct": 1,
  "explanation": "Quand la médiation simple échoue, on recentre sur l'objectif commun et sur des critères objectifs. L'escalade ne vient qu'après, si ces critères ne débloquent pas la situation."
 },
 {
  "id": 47,
  "lot": 4,
  "level": "difficile",
  "domain": "Personnes",
  "pmbok": "Leadership",
  "question": "Vous reprenez une équipe performante qui décidait seule. Vous avez envie de valider chaque décision pour prendre vos marques. Quelle est la meilleure démarche ?",
  "options": [
   "Valider toutes les décisions pendant trois mois, puis relâcher",
   "Laisser l'équipe sans cadre pour ne pas la brusquer",
   "Clarifier avec l'équipe qui décide de quoi (droits de décision) et l'inscrire dans un accord de fonctionnement",
   "Demander à la direction de redéfinir votre rôle"
  ],
  "correct": 2,
  "explanation": "Un leader adapte son style au contexte. Expliciter les niveaux de décision conserve l'autonomie tout en donnant au chef de projet la visibilité dont il a besoin."
 },
 {
  "id": 48,
  "lot": 4,
  "level": "difficile",
  "domain": "Personnes",
  "pmbok": "Motivation",
  "question": "Un expert technique refuse de partager ses connaissances, par peur de devenir remplaçable. La dépendance à cette personne est un risque pour le projet. Quelle est la meilleure action ?",
  "options": [
   "Comprendre ses craintes et valoriser son expertise, par exemple par un rôle de mentor reconnu",
   "Lui imposer un transfert de connaissances sous peine de sanction",
   "Documenter son travail à son insu à partir du code",
   "Embaucher un second expert sans rien lui dire"
  ],
  "correct": 0,
  "explanation": "La réticence a une cause : la peur. En la traitant et en reconnaissant sa valeur, on obtient un partage durable de la connaissance plutôt qu'une contrainte subie."
 },
 {
  "id": 49,
  "lot": 4,
  "level": "difficile",
  "domain": "Personnes",
  "pmbok": "Équipe virtuelle",
  "question": "Votre équipe est répartie sur quatre fuseaux horaires et les réunions pénalisent toujours la même région. La participation de cette région baisse. Que faites-vous ?",
  "options": [
   "Garder l'horaire actuel, qui convient à la majorité",
   "Supprimer toutes les réunions",
   "Réserver les réunions aux seuls responsables d'équipe",
   "Alterner les horaires pour partager l'effort et renforcer la communication asynchrone documentée"
  ],
  "correct": 3,
  "explanation": "L'équité et la confiance dans une équipe distribuée passent par une charge partagée et par des échanges écrits qui ne dépendent pas de l'heure."
 },
 {
  "id": 50,
  "lot": 4,
  "level": "tres-difficile",
  "domain": "Personnes",
  "pmbok": "IA",
  "question": "L'équipe craint qu'un assistant IA ne remplace une partie de ses tâches, et l'adoption stagne malgré l'enthousiasme de la direction. Quelle est la meilleure approche ?",
  "options": [
   "Rendre l'outil obligatoire et suivre son usage",
   "Impliquer l'équipe dans la définition des usages, former, expérimenter sur un périmètre limité et préciser que la décision reste humaine",
   "Réduire l'équipe pour montrer la valeur de l'outil",
   "Attendre que les réticences disparaissent d'elles-mêmes"
  ],
  "correct": 1,
  "explanation": "L'adoption d'un changement repose sur l'implication, la formation et la clarté du rôle de chacun. Contraindre ou attendre aggrave la résistance."
 },
 {
  "id": 51,
  "lot": 4,
  "level": "difficile",
  "domain": "Personnes",
  "pmbok": "Bien-être de l'équipe",
  "question": "Un membre clé travaille tous les soirs depuis un mois et la qualité de ses livrables baisse, alors que le sprint est engagé. Quelle est la meilleure action ?",
  "options": [
   "Le féliciter pour son engagement",
   "Réaffecter ses tâches à un collègue sans lui en parler",
   "L'écouter en privé, revoir la charge et ajuster les priorités avec le responsable produit",
   "Attendre la fin du sprint pour aborder le sujet"
  ],
  "correct": 2,
  "explanation": "La surcharge est un risque pour la qualité et pour la personne. On agit tôt, en dialogue, en agissant sur la charge et le périmètre plutôt que sur la personne."
 },
 {
  "id": 52,
  "lot": 4,
  "level": "difficile",
  "domain": "Personnes",
  "pmbok": "Négociation",
  "question": "Un manager fonctionnel retire sans prévenir 50 % d'une ressource clé de votre projet. Quelle est la première démarche ?",
  "options": [
   "Négocier avec lui en chiffrant l'impact sur les objectifs du projet et en cherchant une solution gagnant-gagnant",
   "Écrire au directeur général pour dénoncer la situation",
   "Accepter la décision et réduire le périmètre en silence",
   "Refuser toute discussion tant que la ressource n'est pas rendue"
  ],
  "correct": 0,
  "explanation": "La négociation directe fondée sur des faits et sur les intérêts de chacun passe avant l'escalade. Elle préserve la relation avec le manager fonctionnel."
 },
 {
  "id": 53,
  "lot": 4,
  "level": "tres-difficile",
  "domain": "Personnes",
  "pmbok": "Sécurité psychologique",
  "question": "Dans votre équipe, un membre issu d'une culture où l'on ne contredit pas en public ne signale jamais un problème en réunion. Que faites-vous ?",
  "options": [
   "Le désigner nommément pour l'obliger à s'exprimer",
   "Considérer qu'il n'a pas de problème à signaler",
   "Le laisser de côté pour ne pas le mettre mal à l'aise",
   "Offrir des canaux complémentaires : échanges individuels, écrits, rétrospectives anonymes"
  ],
  "correct": 3,
  "explanation": "On adapte les modes de communication aux différences culturelles pour instaurer la sécurité psychologique, au lieu de forcer un seul mode d'expression."
 },
 {
  "id": 54,
  "lot": 4,
  "level": "difficile",
  "domain": "Personnes",
  "pmbok": "Résistance au changement",
  "question": "Des utilisateurs clés résistent au nouveau processus. Le sponsor propose de le rendre obligatoire dès le mois prochain. Quelle est votre recommandation ?",
  "options": [
   "Suivre le sponsor : l'obligation règle la résistance",
   "Comprendre les causes de la résistance, impliquer ces utilisateurs, expliquer les bénéfices et accompagner la transition",
   "Retirer le processus du projet",
   "Ne communiquer qu'après la mise en service"
  ],
  "correct": 1,
  "explanation": "La résistance a des causes qu'il faut traiter. L'accompagnement, la participation et la communication réussissent mieux que l'obligation seule."
 },
 {
  "id": 55,
  "lot": 4,
  "level": "tres-difficile",
  "domain": "Personnes",
  "pmbok": "Délégation",
  "question": "Le responsable produit n'est disponible que 10 % de son temps et l'équipe est bloquée sur les décisions fonctionnelles. Quelle est la meilleure action ?",
  "options": [
   "Laisser l'équipe décider seule sans le dire",
   "Attendre son retour de disponibilité",
   "Demander au sponsor de revoir la disponibilité du rôle et faire désigner un suppléant avec un pouvoir de décision défini",
   "Changer de méthode pour ne plus avoir besoin du rôle"
  ],
  "correct": 2,
  "explanation": "Le rôle de responsable produit est critique. On le sécurise avec le sponsor, et on délègue formellement pour que les décisions ne bloquent pas l'équipe."
 },
 {
  "id": 56,
  "lot": 4,
  "level": "tres-difficile",
  "domain": "Personnes",
  "pmbok": "Éthique",
  "question": "Vous découvrez qu'un membre a intégré dans un livrable du code dont la licence est incompatible avec l'usage prévu. Que faites-vous ?",
  "options": [
   "Évaluer l'impact, corriger et informer les personnes concernées selon la politique de l'organisation",
   "Ne rien dire tant que le client ne le détecte pas",
   "Retirer discrètement le code sans informer personne",
   "Reprocher publiquement la faute à la personne"
  ],
  "correct": 0,
  "explanation": "Le code de conduite professionnelle impose transparence et conformité. On traite le problème et on informe, sans dissimuler ni sanctionner publiquement."
 },
 {
  "id": 57,
  "lot": 4,
  "level": "difficile",
  "domain": "Personnes",
  "pmbok": "Arrivée de nouveaux membres",
  "question": "Trois personnes rejoignent le projet en cours de route et la vélocité baisse. Quelle est la meilleure réponse ?",
  "options": [
   "Compter immédiatement sur leur pleine capacité",
   "Planifier un accueil avec un parrain, une montée en charge progressive et ajuster les attentes de capacité",
   "Les isoler sur des tâches secondaires",
   "Les faire démarrer sur les sujets les plus critiques"
  ],
  "correct": 1,
  "explanation": "Un renfort a un coût d'intégration à court terme. On l'anticipe dans la capacité de l'équipe au lieu de supposer un gain immédiat."
 },
 {
  "id": 58,
  "lot": 4,
  "level": "difficile",
  "domain": "Personnes",
  "pmbok": "Intelligence émotionnelle",
  "question": "Lors d'une rétrospective, un membre accuse violemment un collègue. Que faites-vous ?",
  "options": [
   "Poursuivre l'ordre du jour comme prévu",
   "Exclure la personne de la réunion",
   "Proposer une pause, rappeler les règles de respect, recentrer sur les faits et le processus, puis revoir la situation en individuel",
   "Demander à l'accusé de répondre immédiatement"
  ],
  "correct": 2,
  "explanation": "Un facilitateur protège l'espace de parole : il désamorce, recentre sur les faits et traite le fond hors du groupe si nécessaire."
 },
 {
  "id": 59,
  "lot": 4,
  "level": "difficile",
  "domain": "Personnes",
  "pmbok": "Confiance",
  "question": "Votre sponsor réclame des comptes rendus quotidiens détaillés, ce qui ralentit l'équipe. Quelle est la meilleure option ?",
  "options": [
   "Comprendre son besoin d'assurance et proposer une transparence en continu, comme un tableau de bord partagé, à la place du reporting manuel",
   "Fournir les rapports et ignorer la charge",
   "Refuser en expliquant que l'équipe est autonome",
   "Rapporter un jour sur deux sans le dire"
  ],
  "correct": 0,
  "explanation": "Le besoin sous-jacent est la visibilité. Un outil de transparence le satisfait sans surcharger l'équipe et renforce la confiance."
 },
 {
  "id": 60,
  "lot": 4,
  "level": "tres-difficile",
  "domain": "Personnes",
  "pmbok": "Prise de décision",
  "question": "Votre équipe agile doit choisir entre deux architectures. Les avis divergent et personne n'a de preuve décisive. Quelle démarche privilégiez-vous ?",
  "options": [
   "Suivre l'avis du plus ancien",
   "Réaliser un court essai technique limité dans le temps pour obtenir des données, puis décider avec l'équipe",
   "Voter à la majorité sans échange",
   "Remonter la décision au comité de direction"
  ],
  "correct": 1,
  "explanation": "Quand l'incertitude est forte et que l'essai est peu coûteux, on apprend par l'expérience plutôt que par l'opinion, avec une décision collective ensuite."
 },
 {
  "id": 61,
  "lot": 5,
  "level": "tres-difficile",
  "domain": "Processus",
  "pmbok": "Valeur acquise",
  "question": "BAC = 200 000 €. À la date de situation : valeur acquise 40 000 €, coût réel 45 000 €. L'écart de coût est jugé représentatif de la suite du projet. Quelle est l'estimation à terminer (EAC) ?",
  "options": [
   "225 000 €",
   "205 000 €",
   "250 000 €",
   "160 000 €"
  ],
  "correct": 0,
  "explanation": "CPI = 40 000 / 45 000 = 0,889. Si l'écart reste représentatif, EAC = BAC / CPI = 200 000 / 0,889 = 225 000 €."
 },
 {
  "id": 62,
  "lot": 5,
  "level": "difficile",
  "domain": "Processus",
  "pmbok": "Changements",
  "question": "En phase d'exécution, le client demande une évolution urgente qui décalerait la livraison de trois semaines. Quelle est la meilleure réponse ?",
  "options": [
   "L'accepter pour préserver la relation",
   "L'évaluer (périmètre, délai, coût, risques) puis la soumettre au processus de maîtrise des modifications",
   "La refuser car elle est hors périmètre",
   "La faire réaliser par l'équipe sans en parler"
  ],
  "correct": 1,
  "explanation": "Toute demande passe par une analyse d'impact et par l'instance de décision prévue. On ne l'accepte ni ne la refuse avant d'en connaître les effets."
 },
 {
  "id": 63,
  "lot": 5,
  "level": "difficile",
  "domain": "Processus",
  "pmbok": "Risques",
  "question": "Un risque non identifié se réalise et menace une échéance. Quelle est la meilleure action immédiate ?",
  "options": [
   "Attendre de voir si l'impact se confirme",
   "Appliquer la réserve de gestion sans autorisation",
   "Mettre en œuvre une solution de contournement, puis mettre à jour le registre des risques et analyser la cause",
   "Cacher l'incident au sponsor"
  ],
  "correct": 2,
  "explanation": "Un risque non prévu se traite par une solution de contournement. Ensuite on met à jour le registre et on tire les enseignements pour améliorer l'identification."
 },
 {
  "id": 64,
  "lot": 5,
  "level": "tres-difficile",
  "domain": "Processus",
  "pmbok": "Approche hybride",
  "question": "Un produit combine un équipement physique soumis à des jalons réglementaires fixes et un logiciel dont les besoins évoluent. Quelle approche est la plus adaptée ?",
  "options": [
   "Entièrement agile, sans jalons",
   "Entièrement prédictive, sans itérations",
   "Le choix du client, sans analyse",
   "Une approche hybride : plan prédictif pour le matériel et la réglementation, itérations pour le logiciel"
  ],
  "correct": 3,
  "explanation": "Le cycle de vie se choisit selon la nature du travail. Les éléments stables et contraints se planifient, ceux qui évoluent se livrent par itérations."
 },
 {
  "id": 65,
  "lot": 5,
  "level": "difficile",
  "domain": "Processus",
  "pmbok": "Chemin critique",
  "question": "Activités : A (3 j) précède B (5 j) et C (7 j) ; B et C précèdent D (4 j) ; D précède E (2 j). Quelle est la marge totale de l'activité B ?",
  "options": [
   "0 jour",
   "2 jours",
   "5 jours",
   "7 jours"
  ],
  "correct": 1,
  "explanation": "Chemin A-C-D-E = 16 jours (critique). Chemin A-B-D-E = 14 jours. B peut glisser de 16 - 14 = 2 jours sans retarder la fin."
 },
 {
  "id": 66,
  "lot": 5,
  "level": "difficile",
  "domain": "Processus",
  "pmbok": "Qualité",
  "question": "Le taux de défauts augmente. Un membre propose d'ajouter une longue phase de tests juste avant la livraison. Quelle est la meilleure approche ?",
  "options": [
   "Analyser les causes racines (Pareto, Ishikawa) et renforcer la qualité à la source, dès les premières étapes",
   "Ajouter la phase de test sans autre analyse",
   "Accepter un taux de défauts plus élevé pour tenir le délai",
   "Changer d'équipe de test"
  ],
  "correct": 0,
  "explanation": "La qualité se construit, elle ne s'inspecte pas à la fin. On traite les causes racines et on intègre les contrôles tôt."
 },
 {
  "id": 67,
  "lot": 5,
  "level": "tres-difficile",
  "domain": "Processus",
  "pmbok": "Valeur",
  "question": "Le projet livre le périmètre dans les délais et le budget, mais l'usage du produit reste très faible. Que faites-vous ?",
  "options": [
   "Conclure que le projet est réussi",
   "Reprocher aux utilisateurs leur manque d'adoption",
   "Revoir le business case avec le sponsor, mesurer les bénéfices réellement obtenus et ajuster les prochains incréments",
   "Fermer le projet sans analyse"
  ],
  "correct": 2,
  "explanation": "Le succès se mesure à la valeur délivrée, pas seulement aux livrables. On compare les bénéfices attendus et réels, et on adapte la suite."
 },
 {
  "id": 68,
  "lot": 5,
  "level": "tres-difficile",
  "domain": "Processus",
  "pmbok": "Développement durable",
  "question": "Deux options d'hébergement : l'une est moins chère mais a une forte empreinte carbone, alors que l'organisation s'est engagée sur des objectifs de durabilité. Que faites-vous ?",
  "options": [
   "Choisir la moins chère sans autre analyse",
   "Intégrer des critères de durabilité à l'analyse de décision, chiffrer chaque option et soumettre le choix aux parties prenantes",
   "Choisir la moins polluante quel que soit son coût",
   "Ignorer le sujet, qui ne relève pas du projet"
  ],
  "correct": 1,
  "explanation": "La durabilité fait partie des critères de décision du projet. On l'analyse avec le coût, le délai et le risque, et on décide avec les parties prenantes."
 },
 {
  "id": 69,
  "lot": 5,
  "level": "tres-difficile",
  "domain": "Processus",
  "pmbok": "IA et estimation",
  "question": "Un assistant IA propose des estimations de charge et l'équipe les reprend sans les vérifier. Quelle est la bonne pratique ?",
  "options": [
   "Se fier à l'outil, plus objectif qu'un humain",
   "Interdire tout usage de l'IA",
   "Utiliser l'IA uniquement en fin de projet",
   "Considérer ces estimations comme une aide à valider par l'avis d'experts et les données historiques, en gardant la responsabilité humaine"
  ],
  "correct": 3,
  "explanation": "Une sortie d'IA est une entrée à vérifier. On gère le risque d'erreur ou de biais et la responsabilité reste celle de l'équipe."
 },
 {
  "id": 70,
  "lot": 5,
  "level": "difficile",
  "domain": "Processus",
  "pmbok": "Contrats",
  "question": "Le périmètre d'un achat est encore mal défini et risque d'évoluer. Quel type de contrat répartit le mieux le risque ?",
  "options": [
   "Un contrat en régie ou à coûts remboursables, avec plafond ou incitations",
   "Un contrat à prix forfaitaire ferme",
   "Un contrat sans clause de modification",
   "Un contrat sans durée précisée"
  ],
  "correct": 0,
  "explanation": "Un prix forfaitaire sur un périmètre flou fait peser tout le risque sur le fournisseur et conduit à des litiges. Un contrat à coûts remboursables plafonnés répartit le risque."
 },
 {
  "id": 71,
  "lot": 5,
  "level": "difficile",
  "domain": "Processus",
  "pmbok": "Parties prenantes",
  "question": "Le directeur financier a un fort pouvoir mais peu d'intérêt pour le projet. Quelle stratégie d'engagement est la plus adaptée ?",
  "options": [
   "Le surcharger d'informations détaillées",
   "Ne pas communiquer avec lui",
   "Le tenir satisfait avec des informations ciblées, sans le surcharger",
   "Le faire participer à toutes les réunions"
  ],
  "correct": 2,
  "explanation": "Pouvoir élevé et intérêt faible : on le tient satisfait avec l'essentiel, au bon moment, et on surveille son niveau d'intérêt."
 },
 {
  "id": 72,
  "lot": 5,
  "level": "tres-difficile",
  "domain": "Processus",
  "pmbok": "Chaîne critique",
  "question": "Chaque tâche contient une marge de sécurité cachée et pourtant le projet prend du retard : le travail s'étale pour occuper le temps disponible. Quelle technique traite ce problème ?",
  "options": [
   "Ajouter de nouvelles marges sur chaque tâche",
   "La chaîne critique : estimations réalistes et tampons regroupés en fin de chaîne",
   "Raccourcir uniformément toutes les tâches de 10 %",
   "Supprimer le suivi du planning"
  ],
  "correct": 1,
  "explanation": "La chaîne critique retire les marges individuelles et les mutualise dans des tampons de projet, ce qui limite l'étalement du travail."
 },
 {
  "id": 73,
  "lot": 5,
  "level": "difficile",
  "domain": "Processus",
  "pmbok": "Revue de phase",
  "question": "À la revue de fin de phase, un critère de passage défini d'avance n'est pas satisfait, mais le sponsor souhaite continuer. Que recommandez-vous ?",
  "options": [
   "Passer outre pour tenir le calendrier",
   "Supprimer le critère de la liste",
   "Ignorer la revue de phase",
   "S'appuyer sur les critères documentés : décider des actions correctives ou de l'arrêt avec les décideurs, sans contourner la règle"
  ],
  "correct": 3,
  "explanation": "Les critères de passage existent pour décider sur des faits. Les écarter fragilise la gouvernance ; on traite l'écart et on décide ensemble."
 },
 {
  "id": 74,
  "lot": 5,
  "level": "difficile",
  "domain": "Processus",
  "pmbok": "Agilité",
  "question": "En cours d'itération, le responsable produit ajoute trente nouvelles histoires au périmètre du sprint. Quelle est la bonne réaction ?",
  "options": [
   "Protéger le sprint : consigner les histoires au backlog et les prioriser lors de la prochaine planification, sauf urgence négociée avec l'équipe",
   "Les ajouter toutes au sprint",
   "Arrêter le sprint et recommencer",
   "Ignorer ces demandes pour toujours"
  ],
  "correct": 0,
  "explanation": "L'engagement du sprint est protégé. Les nouveautés alimentent le backlog et sont arbitrées à la prochaine planification, ou négociées par échange de périmètre."
 },
 {
  "id": 75,
  "lot": 5,
  "level": "difficile",
  "domain": "Processus",
  "pmbok": "Clôture",
  "question": "Le sponsor arrête le projet en cours de route à cause d'un changement de stratégie. Que faites-vous ?",
  "options": [
   "Cesser toute activité immédiatement sans trace",
   "Poursuivre le travail en secret",
   "Réaliser les activités de clôture : transfert des acquis, leçons apprises, libération des ressources, archivage et documentation des raisons",
   "Attendre un nouvel ordre sans rien faire"
  ],
  "correct": 2,
  "explanation": "Une clôture anticipée reste une clôture : on formalise l'arrêt, on capitalise les acquis et on libère les ressources."
 },
 {
  "id": 76,
  "lot": 6,
  "level": "difficile",
  "domain": "Environnement métier",
  "pmbok": "Conformité",
  "question": "Une nouvelle réglementation publiée en cours de projet touche un livrable. Quelle est la meilleure réponse ?",
  "options": [
   "Attendre la fin du projet pour traiter le sujet",
   "Évaluer l'impact, mettre à jour les exigences et le backlog, informer le sponsor et passer par le contrôle des changements",
   "Ignorer la réglementation car elle est postérieure au lancement",
   "Arrêter le projet immédiatement"
  ],
  "correct": 1,
  "explanation": "La conformité est une exigence du projet. On mesure l'impact et on l'intègre par le processus de changement, avec les décideurs informés."
 },
 {
  "id": 77,
  "lot": 6,
  "level": "tres-difficile",
  "domain": "Environnement métier",
  "pmbok": "Alignement stratégique",
  "question": "Après une fusion, la stratégie de l'organisation évolue et votre projet ne la soutient plus clairement. Que faites-vous ?",
  "options": [
   "Continuer comme prévu, car le plan est validé",
   "Arrêter le projet de votre propre initiative",
   "Alerter le sponsor et la gouvernance, réévaluer le business case et recommander de continuer, réorienter ou arrêter",
   "Attendre que quelqu'un le remarque"
  ],
  "correct": 2,
  "explanation": "Le chef de projet signale tôt les écarts d'alignement ; la décision de poursuivre ou d'arrêter appartient aux instances de gouvernance, sur une analyse actualisée."
 },
 {
  "id": 78,
  "lot": 6,
  "level": "difficile",
  "domain": "Environnement métier",
  "pmbok": "Bénéfices",
  "question": "Les bénéfices attendus n'apparaîtront que six mois après la livraison, alors que le sponsor veut clôturer le projet. Que faites-vous ?",
  "options": [
   "Clôturer en transférant le plan de réalisation des bénéfices à un responsable métier qui assurera leur suivi",
   "Garder le projet ouvert six mois de plus",
   "Clôturer sans transfert, les bénéfices n'étant plus du ressort du projet",
   "Supprimer les indicateurs de bénéfices"
  ],
  "correct": 0,
  "explanation": "Le projet se clôture, mais la réalisation des bénéfices doit avoir un propriétaire identifié, qui poursuit le suivi après la livraison."
 },
 {
  "id": 79,
  "lot": 6,
  "level": "difficile",
  "domain": "Environnement métier",
  "pmbok": "Organisation",
  "question": "Dans une organisation matricielle faible, vous avez peu d'autorité sur les ressources. Quelle est la meilleure approche ?",
  "options": [
   "Exiger les ressources par des mails fermes",
   "Attendre que les managers fonctionnels les proposent",
   "Renoncer au planning",
   "Formaliser les engagements (charte, rôles et responsabilités) et négocier avec les managers fonctionnels avec le soutien du sponsor"
  ],
  "correct": 3,
  "explanation": "Sans autorité hiérarchique, l'influence passe par des accords explicites et un sponsor engagé."
 },
 {
  "id": 80,
  "lot": 6,
  "level": "tres-difficile",
  "domain": "Environnement métier",
  "pmbok": "Gouvernance de l'IA",
  "question": "Des membres de l'équipe saisissent des données clients dans un outil d'IA générative public, ce que la politique de l'organisation interdit. Quelle est la bonne réaction ?",
  "options": [
   "Tolérer l'usage tant qu'il fait gagner du temps",
   "Faire cesser l'usage non conforme, informer les personnes concernées, évaluer le risque et proposer un outil approuvé",
   "Punir publiquement toute l'équipe",
   "Interdire définitivement toute IA dans le projet"
  ],
  "correct": 1,
  "explanation": "On respecte la politique de l'organisation : on arrête la pratique, on évalue l'exposition des données et on propose une alternative conforme."
 },
 {
  "id": 81,
  "lot": 6,
  "level": "tres-difficile",
  "domain": "Environnement métier",
  "pmbok": "Réserves",
  "question": "Un fournisseur annonce une hausse de 18 % de ses tarifs, imprévisible lors du budget. Dans le cadre de la gouvernance du projet, quelle réserve peut financer l'écart ?",
  "options": [
   "La réserve pour aléas, utilisable par le chef de projet pour des risques identifiés, sans aucune validation",
   "Le budget d'un autre projet, sans accord",
   "La réserve de gestion, qui exige l'accord du sponsor car elle n'est pas dans la ligne de base de coûts",
   "Aucune, le projet doit absorber l'écart seul"
  ],
  "correct": 2,
  "explanation": "Un aléa non identifié relève de la réserve de gestion, hors ligne de base, qui est libérée avec l'approbation du sponsor selon la gouvernance."
 },
 {
  "id": 82,
  "lot": 6,
  "level": "difficile",
  "domain": "Environnement métier",
  "pmbok": "Culture organisationnelle",
  "question": "Une organisation très hiérarchique adopte l'agilité mais exige plusieurs approbations par itération. Que faites-vous ?",
  "options": [
   "Travailler avec les dirigeants pour alléger la gouvernance, coacher et démontrer la valeur par des résultats concrets",
   "Contourner les approbations en secret",
   "Abandonner l'agilité",
   "Ajouter encore des approbations pour rassurer"
  ],
  "correct": 0,
  "explanation": "La culture se fait évoluer avec les dirigeants, de manière progressive et avec des preuves, pas par contournement."
 },
 {
  "id": 83,
  "lot": 6,
  "level": "tres-difficile",
  "domain": "Environnement métier",
  "pmbok": "Business case",
  "question": "Le coût du projet augmente de 30 % et le rendement attendu passe sous le seuil d'acceptation de l'organisation. Que faites-vous ?",
  "options": [
   "Poursuivre : les sommes déjà dépensées sont perdues autrement",
   "Cacher l'écart pour préserver la confiance",
   "Réduire discrètement la qualité",
   "Actualiser le business case et soumettre la décision de continuer ou d'arrêter à la gouvernance, sans se laisser influencer par les coûts déjà engagés"
  ],
  "correct": 3,
  "explanation": "Les coûts engloutis ne doivent pas peser sur la décision. On compare la valeur future attendue aux coûts restants."
 },
 {
  "id": 84,
  "lot": 6,
  "level": "difficile",
  "domain": "Environnement métier",
  "pmbok": "Développement durable",
  "question": "Un client exige un reporting de l'empreinte carbone du livrable. Quelle est la meilleure démarche ?",
  "options": [
   "Promettre le rapport sans définir de méthode",
   "Définir des indicateurs et une méthode de mesure, les inscrire aux critères d'acceptation et planifier la collecte",
   "Refuser car ce n'est pas prévu au contrat",
   "Fournir des chiffres estimés à la fin sans traçabilité"
  ],
  "correct": 1,
  "explanation": "Une nouvelle exigence se transforme en critères mesurables, ajoutés au périmètre par le processus de changement et planifiés."
 },
 {
  "id": 85,
  "lot": 6,
  "level": "difficile",
  "domain": "Environnement métier",
  "pmbok": "Adoption",
  "question": "Le produit est livré conformément au besoin, mais les utilisateurs ne l'adoptent pas. Quelle est la meilleure approche ?",
  "options": [
   "Conclure que le projet est terminé",
   "Contraindre les utilisateurs par une décision de la direction",
   "Mettre en place un accompagnement du changement : identifier les freins, former, mesurer l'adoption et ajuster",
   "Remplacer le produit sans analyse"
  ],
  "correct": 2,
  "explanation": "La valeur n'existe que si le produit est utilisé. On traite les freins, on forme et on suit des indicateurs d'adoption."
 },
 {
  "id": 86,
  "lot": 6,
  "level": "tres-difficile",
  "domain": "Environnement métier",
  "pmbok": "Éthique",
  "question": "Un client vous demande de modifier un rapport d'avancement pour masquer un retard à un régulateur. Que faites-vous ?",
  "options": [
   "Refuser, rappeler le code de conduite professionnelle et escalader selon la politique de l'organisation",
   "Modifier le rapport pour préserver la relation",
   "Modifier seulement les dates",
   "Prévenir le régulateur sans en parler à votre hiérarchie"
  ],
  "correct": 0,
  "explanation": "L'intégrité prime sur la relation commerciale. On ne falsifie pas d'information et on suit le processus d'escalade prévu."
 },
 {
  "id": 87,
  "lot": 6,
  "level": "difficile",
  "domain": "Environnement métier",
  "pmbok": "Veille concurrentielle",
  "question": "Un concurrent lance une fonctionnalité et le sponsor veut changer la feuille de route. Quelle est la bonne démarche ?",
  "options": [
   "Tout changer immédiatement",
   "Ne rien changer par principe",
   "Évaluer la valeur et le coût avec le responsable produit, puis arbitrer dans le backlog selon la stratégie",
   "Copier la fonctionnalité sans analyse"
  ],
  "correct": 2,
  "explanation": "Les évolutions du marché alimentent le backlog. L'arbitrage se fait sur la valeur attendue, le coût et l'alignement stratégique."
 },
 {
  "id": 88,
  "lot": 6,
  "level": "difficile",
  "domain": "Environnement métier",
  "pmbok": "Programme et portefeuille",
  "question": "Deux projets dépendent de la même équipe et se disputent ses capacités. Que faites-vous ?",
  "options": [
   "Imposer vos besoins à l'autre chef de projet",
   "Demander à l'équipe de choisir",
   "Doubler les horaires de l'équipe",
   "Remonter l'arbitrage au niveau programme ou portefeuille, selon les priorités stratégiques"
  ],
  "correct": 3,
  "explanation": "Un conflit de ressources entre projets relève de la gouvernance supérieure, qui arbitre à partir des priorités de l'organisation."
 },
 {
  "id": 89,
  "lot": 6,
  "level": "difficile",
  "domain": "Environnement métier",
  "pmbok": "Qualité des données",
  "question": "Les décisions du comité s'appuient sur un tableau de bord alimenté par des données incomplètes. Quelle est la meilleure action ?",
  "options": [
   "Continuer, car le tableau est joli",
   "Valider les sources et la qualité des données avant de s'appuyer sur le tableau de bord, et corriger les écarts",
   "Supprimer le tableau de bord",
   "Modifier les chiffres pour les rendre cohérents"
  ],
  "correct": 1,
  "explanation": "Une décision n'est fiable que si ses données le sont. On contrôle les sources et on rétablit la fiabilité avant de décider."
 },
 {
  "id": 90,
  "lot": 6,
  "level": "tres-difficile",
  "domain": "Environnement métier",
  "pmbok": "Risque fournisseur",
  "question": "Le fournisseur unique d'un composant critique rencontre de graves difficultés financières. Quelle est la meilleure réponse ?",
  "options": [
   "Évaluer l'exposition, activer ou préparer une solution de repli avec un second fournisseur et informer les parties prenantes",
   "Attendre un éventuel redressement",
   "Payer d'avance pour l'aider sans analyse",
   "Ne rien dire pour éviter l'inquiétude"
  ],
  "correct": 0,
  "explanation": "Un risque fournisseur à fort impact exige une réponse proactive : évaluation, plan de repli et communication."
 }
]

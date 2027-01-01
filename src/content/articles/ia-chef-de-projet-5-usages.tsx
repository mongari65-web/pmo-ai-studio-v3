import { H2, P, UL, Callout, Figure, KeyPoints, Prompt } from "@/components/blog/ArticleKit"

export const toc = [
  "Ce que l’IA change (et ne change pas)",
  "La règle d’or : un bon prompt",
  "Usage 1 : le compte rendu de réunion",
  "Usage 2 : les risques (pré-mortem)",
  "Usage 3 : découper en tâches",
  "Usage 4 : le message délicat",
  "Usage 5 : le point d’avancement",
  "Les garde-fous",
]

const T = { fill: "var(--text-1)" } as const
const T3 = { fill: "var(--text-3)" } as const
const F = "system-ui, sans-serif"

function FigBoucle() {
  const box = (x: number, y: number, w: number, t: string, c: string, fg = "#fff") => (
    <g key={t}>
      <rect x={x} y={y} width={w} height="56" rx="12" fill={c} />
      <text x={x + w / 2} y={y + 34} fontSize="15" fontWeight="800" fill={fg} textAnchor="middle">{t}</text>
    </g>
  )
  return (
    <svg viewBox="0 0 600 190" style={{ width: "100%", height: "auto", fontFamily: F }}>
      {box(16, 30, 120, "Vous", "#0e265c")}
      {box(170, 30, 120, "Contexte", "#2c7aeb")}
      {box(324, 30, 120, "IA : brouillon", "#7b5eff")}
      {box(478, 30, 106, "Vous relisez", "#24a476")}
      {[136, 290, 444].map(x => <path key={x} d={`M${x} 58 L${x + 32} 58`} stroke="#8892a6" strokeWidth="3" markerEnd="url(#a)" />)}
      <defs><marker id="a" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#8892a6" /></marker></defs>
      <path d="M531 86 C531 150 76 150 76 90" fill="none" stroke="#f4bc34" strokeWidth="3" strokeDasharray="6 5" markerEnd="url(#a)" />
      <text x="300" y="138" fontSize="13.5" fontWeight="700" textAnchor="middle" style={T}>On corrige, on précise, on redemande</text>
      <text x="300" y="176" fontSize="13" textAnchor="middle" style={T3}>L’IA rédige vite. Vous décidez et vous signez.</text>
    </svg>
  )
}

export function Content() {
  return (
    <>
      <KeyPoints items={[
        "L’IA est un excellent assistant de rédaction et de structuration, pas un chef de projet.",
        "Un bon prompt donne un rôle, un contexte, une tâche précise et un format de réponse.",
        "Cinq usages rentables dès demain : comptes rendus, risques, découpage en tâches, messages délicats, points d’avancement.",
        "Jamais de données confidentielles ou nominatives : anonymisez, et relisez toujours.",
      ]} />

      <H2 id="change">Ce que l’IA change (et ne change pas)</H2>
      <P>Un chef de projet passe une part énorme de sa semaine à écrire : comptes rendus, mails, plannings, registres, points pour la direction. C’est exactement le terrain où l’IA est la plus utile : elle produit un premier jet en quelques secondes, à partir de vos notes en vrac.</P>
      <P>Ce qu’elle ne change pas : la responsabilité. Choisir une priorité, annoncer une mauvaise nouvelle, arbitrer entre deux équipes, sentir qu’un collègue est à bout : cela reste votre métier. La bonne posture est celle d’un <strong>relecteur</strong> : l’IA propose, vous tranchez.</P>
      <Figure alt="Boucle de travail : vous donnez le contexte, l’IA propose un brouillon, vous relisez, puis vous corrigez et redemandez" caption="Le bon réflexe : une boucle courte, avec vous aux commandes.">
        <FigBoucle />
      </Figure>

      <H2 id="prompt">La règle d’or : un bon prompt</H2>
      <P>Un prompt vague donne une réponse vague. Un bon prompt tient en quatre éléments :</P>
      <UL ordered>
        <li><strong>Un rôle</strong> : « Tu es un chef de projet expérimenté… »</li>
        <li><strong>Un contexte</strong> : le projet, l’audience, les contraintes (anonymisés).</li>
        <li><strong>Une tâche précise</strong> : ce que vous attendez, pas « aide-moi ».</li>
        <li><strong>Un format</strong> : tableau, liste, 10 lignes maximum, ton professionnel.</li>
      </UL>
      <P>Les exemples ci-dessous respectent tous cette structure. Remplacez les crochets par vos propres informations, en restant vague sur les noms (« le client », « l’équipe réseau »).</P>

      <H2 id="cr">Usage 1 : le compte rendu de réunion</H2>
      <P>Vos notes sont en vrac, il est 18 h, et le compte rendu doit partir ce soir. L’IA transforme un brouillon en compte rendu structuré : décisions, actions, points ouverts.</P>
      <Prompt title="Prompt : compte rendu">{`Tu es un chef de projet expérimenté. Voici mes notes brutes d'une réunion de projet (noms anonymisés) :

[colle ici tes notes]

Rédige un compte rendu professionnel avec :
1. Les décisions prises (une ligne chacune)
2. Les actions : quoi, qui, pour quand (tableau)
3. Les points ouverts à trancher
Ton neutre, 20 lignes maximum. Si une date ou un responsable manque, écris "à préciser" sans l'inventer.`}</Prompt>
      <Callout tone="tip" title="La phrase qui évite les erreurs">
        « Sans l’inventer » : sans cette consigne, une IA a tendance à combler les trous avec des dates plausibles. Mieux vaut un « à préciser » honnête.
      </Callout>

      <H2 id="risques">Usage 2 : les risques (pré-mortem)</H2>
      <P>Le pré-mortem consiste à imaginer que le projet a échoué et à chercher pourquoi. L’IA est redoutable pour élargir votre liste de risques, parce qu’elle pense à ce que vous avez cessé de voir.</P>
      <Prompt title="Prompt : pré-mortem">{`Tu es un chef de projet qui anime un pré-mortem. Contexte : [description en 3 lignes : objectif, durée, équipe, principales contraintes].

Imagine que ce projet a échoué dans 6 mois. Donne-moi 10 raisons plausibles, classées par probabilité.
Pour chacune : la cause, l'événement redouté, l'impact, et une première action préventive.
Présente le résultat en tableau.`}</Prompt>
      <P>Triez ensuite avec votre équipe : l’IA propose, ce sont vos collègues qui savent quels risques sont réels chez vous.</P>

      <H2 id="taches">Usage 3 : découper en tâches</H2>
      <P>Face à un objectif flou (« refondre l’outil de suivi »), l’IA propose une première arborescence de lots et de tâches. Ce n’est jamais le plan final, mais cela évite la page blanche.</P>
      <Prompt title="Prompt : découpage">{`Tu es un planificateur de projet. Objectif : [objectif en une phrase]. Contraintes : [date cible, équipe, budget approximatif].

Propose un découpage en 4 à 6 lots, puis 3 à 6 tâches par lot.
Pour chaque tâche : un livrable vérifiable et un ordre de grandeur de durée (en jours).
Indique à la fin les 3 hypothèses que tu as dû faire, pour que je les valide.`}</Prompt>
      <Callout tone="warn" title="À vérifier">
        Les durées proposées sont des ordres de grandeur, jamais des engagements. Confrontez-les à votre historique et à l’avis de ceux qui feront le travail.
      </Callout>

      <H2 id="message">Usage 4 : le message délicat</H2>
      <P>Annoncer un retard, refuser une demande de changement, relancer un sponsor silencieux : l’IA aide à trouver le bon ton et à partir d’une version propre. C’est particulièrement utile quand l’émotion brouille votre premier jet.</P>
      <Prompt title="Prompt : message difficile">{`Tu es un chef de projet diplomate. Je dois annoncer à mon sponsor que [situation : par exemple, la livraison glisse de 3 semaines à cause d'une dépendance externe].

Rédige un mail court (10 lignes maximum) qui : 1) annonce le fait sans détour, 2) explique la cause en une phrase, 3) propose deux options avec leurs conséquences, 4) demande une décision pour [date].
Ton factuel, ni alarmiste ni minimisant. Propose-moi aussi un objet de mail.`}</Prompt>
      <P>Relisez toujours à voix haute : le message doit sonner comme vous. Et n’envoyez jamais un texte que vous ne signeriez pas de vive voix.</P>

      <H2 id="avancement">Usage 5 : le point d’avancement</H2>
      <P>Chaque semaine, la direction veut une synthèse lisible. Donnez à l’IA vos éléments bruts, elle les met en forme : fait, en cours, à venir, écarts, besoins.</P>
      <Prompt title="Prompt : point d'avancement">{`Tu es un PMO qui prépare un point d'avancement hebdomadaire pour la direction.
Voici mes éléments bruts : [fait cette semaine, en cours, blocages, prochaines étapes].

Rédige une synthèse d'une page avec : Fait / En cours / À venir / Écarts (avec chiffres s'il y en a) / Décisions demandées.
Propose aussi un statut global (vert, jaune, rouge) et justifie-le en une phrase.`}</Prompt>
      <P>Le statut proposé est un avis, pas une vérité. C’est à vous de décider si le projet est vraiment « jaune » ou « rouge ».</P>

      <H2 id="garde-fous">Les garde-fous</H2>
      <UL>
        <li><strong>Confidentialité</strong> : ne collez ni noms de clients, ni données personnelles, ni informations contractuelles. Anonymisez (« le client », « l’équipe A »). Suivez aussi la politique IA de votre organisation.</li>
        <li><strong>Vérification</strong> : une IA peut se tromper avec aplomb. Recoupez les chiffres, les dates et les références.</li>
        <li><strong>Responsabilité</strong> : ce qui part sous votre nom est de votre responsabilité, même rédigé par une IA.</li>
        <li><strong>Compétence</strong> : l’IA ne remplace pas la compréhension du métier. Elle accélère ceux qui savent déjà ce qu’ils attendent.</li>
      </UL>
      <Callout tone="info" title="Commencez petit">
        Choisissez un seul usage cette semaine, le compte rendu par exemple, et mesurez le temps gagné. Quand il est installé, passez au suivant.
      </Callout>
      <P>Vous pouvez aussi découvrir les outils de PMO AI Studio dans la démo de l’application. Quel usage de l’IA vous fait gagner le plus de temps ? Dites-le en commentaire sur la chaîne.</P>
    </>
  )
}

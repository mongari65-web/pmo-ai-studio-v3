import { H2, H3, P, UL, Callout, Figure, KeyPoints } from "@/components/blog/ArticleKit"

export const toc = [
  "Pourquoi tout le monde mélange tout",
  "Le projet : un résultat unique, une fin",
  "Le programme : des projets qui se parlent",
  "Le portefeuille : choisir ce qu’on fait",
  "Le PMO : qui aide les autres à réussir",
  "Comment s’y retrouver en pratique",
]

const T = { fill: "var(--text-1)" } as const
const T3 = { fill: "var(--text-3)" } as const
const F = "system-ui, sans-serif"

function FigNiveaux() {
  return (
    <svg viewBox="0 0 600 330" style={{ width: "100%", height: "auto", fontFamily: F }}>
      <rect x="20" y="16" width="560" height="298" rx="16" fill="#7b5eff" opacity="0.12" stroke="#7b5eff" strokeWidth="2" />
      <text x="40" y="44" fontSize="16" fontWeight="800" fill="#7b5eff">PORTEFEUILLE : ce que l’organisation choisit de faire</text>
      <rect x="44" y="64" width="330" height="236" rx="14" fill="#2c7aeb" opacity="0.14" stroke="#2c7aeb" strokeWidth="2" />
      <text x="60" y="90" fontSize="15" fontWeight="800" fill="#2c7aeb">PROGRAMME : un but commun</text>
      {[0, 1, 2].map(i => (
        <g key={i}>
          <rect x={62 + i * 104} y="112" width="94" height="56" rx="10" fill="#24a476" />
          <text x={109 + i * 104} y="146" fontSize="14" fontWeight="700" fill="#fff" textAnchor="middle">Projet {i + 1}</text>
        </g>
      ))}
      <text x="60" y="200" fontSize="13" style={T3}>Les projets se coordonnent pour</text>
      <text x="60" y="220" fontSize="13" style={T3}>produire un bénéfice commun.</text>
      <rect x="400" y="100" width="156" height="56" rx="10" fill="#24a476" />
      <text x="478" y="134" fontSize="14" fontWeight="700" fill="#fff" textAnchor="middle">Projet isolé</text>
      <rect x="400" y="176" width="156" height="56" rx="10" fill="#24a476" />
      <text x="478" y="210" fontSize="14" fontWeight="700" fill="#fff" textAnchor="middle">Projet isolé</text>
      <text x="478" y="262" fontSize="13" style={T3} textAnchor="middle">Un portefeuille contient</text>
      <text x="478" y="282" fontSize="13" style={T3} textAnchor="middle">aussi des projets seuls.</text>
    </svg>
  )
}

function FigPMO() {
  const rows = [
    ["Soutien", "Conseille, fournit modèles et bonnes pratiques", "#24a476", 1],
    ["Contrôle", "Vérifie la conformité, audite, demande des comptes", "#f4bc34", 2],
    ["Directif", "Prend la main et pilote directement les projets", "#de3a42", 3],
  ] as const
  return (
    <svg viewBox="0 0 600 220" style={{ width: "100%", height: "auto", fontFamily: F }}>
      <text x="20" y="26" fontSize="14" fontWeight="700" style={T}>Trois façons d’être un PMO : du plus léger au plus fort</text>
      {rows.map(([nom, desc, c, n], i) => (
        <g key={nom}>
          <rect x="20" y={46 + i * 56} width={120 + n * 60} height="40" rx="10" fill={c} />
          <text x="36" y={71 + i * 56} fontSize="15" fontWeight="800" fill={n === 2 ? "#0e265c" : "#fff"}>{nom}</text>
          <text x={150 + n * 60} y={71 + i * 56} fontSize="13" style={T}>{desc}</text>
        </g>
      ))}
      <text x="20" y="212" fontSize="12.5" style={T3}>Le bon niveau dépend de la maturité de l’organisation, pas d’une règle universelle.</text>
    </svg>
  )
}

export function Content() {
  return (
    <>
      <KeyPoints items={[
        "Un projet produit un résultat unique et s’arrête. Un programme coordonne plusieurs projets pour un bénéfice commun.",
        "Un portefeuille regroupe ce que l’organisation a choisi de faire, avec une question centrale : quoi en premier, quoi abandonner.",
        "Le PMO n’est pas la police des plannings : il aide les projets à réussir, plus ou moins fort selon l’organisation.",
        "Savoir à quel étage on se situe évite des réunions entières passées à parler de choses différentes.",
      ]} />

      <H2 id="melange">Pourquoi tout le monde mélange tout</H2>
      <P>« On lance un projet de refonte. » « Non, c’est plutôt un programme. » « Le PMO va prendre ça en charge. » « Il faut le mettre dans le portefeuille. » Dans beaucoup d’organisations, ces quatre mots sont utilisés comme des synonymes. Et pourtant, ils décrivent des métiers, des décisions et des questions très différents.</P>
      <P>Ce n’est pas du vocabulaire pour spécialistes. Quand on ne sait pas à quel étage on se situe, on mène de mauvais débats : on demande à un chef de projet d’arbitrer entre deux projets concurrents, ou on demande à un comité stratégique de valider un planning de tests. Clarifier ces termes, c’est gagner du temps dès la prochaine réunion.</P>
      <Figure alt="Schéma : un portefeuille contient un programme composé de trois projets, et des projets isolés" caption="Les trois niveaux, de l’extérieur vers l’intérieur : portefeuille, programme, projet.">
        <FigNiveaux />
      </Figure>

      <H2 id="projet">Le projet : un résultat unique, une fin</H2>
      <P>Un projet est un effort temporaire destiné à produire un résultat unique : un produit, un service, un changement. Deux mots comptent : <strong>temporaire</strong> (il a un début et une fin) et <strong>unique</strong> (on ne l’a jamais fait exactement comme ça).</P>
      <P>Exemple : migrer une application vers le cloud. Il y a une date cible, une équipe, un budget, et quand la bascule est faite, le projet est terminé. Ce qui continue ensuite, c’est l’exploitation, et ça, ce n’est plus un projet.</P>
      <Callout tone="tip" title="Le test rapide">
        Si l’activité n’a pas de fin prévue et se répète à l’identique chaque mois, ce n’est pas un projet : c’est de l’exploitation ou un processus courant.
      </Callout>
      <P>La question du chef de projet : <strong>« Est-ce que je livre le bon résultat, dans les délais, avec le budget prévu ? »</strong></P>

      <H2 id="programme">Le programme : des projets qui se parlent</H2>
      <P>Un programme regroupe plusieurs projets liés, gérés ensemble parce qu’ils apportent, ensemble, un bénéfice qu’ils n’apporteraient pas séparément. On ne pilote plus seulement des livrables : on pilote des <strong>bénéfices</strong>.</P>
      <P>Exemple : une direction veut « réduire de 30 % le coût de l’informatique ». Cela demande un projet de migration vers le cloud, un projet de rationalisation des applications, un projet de formation des équipes d’exploitation. Aucun des trois ne suffit seul, et ils dépendent les uns des autres : le programme les coordonne.</P>
      <P>La question du responsable de programme : <strong>« Est-ce que l’ensemble apporte le bénéfice promis, et les projets avancent-ils de façon cohérente ? »</strong></P>
      <Callout tone="info" title="Ce que change un programme">
        Les dépendances entre projets deviennent le sujet principal : les équipes partagées, les dates qui s’enchaînent, les risques communs. C’est exactement là que les retards naissent, et c’est aussi là que la chaîne critique (voir notre article dédié) devient utile.
      </Callout>

      <H2 id="portefeuille">Le portefeuille : choisir ce qu’on fait</H2>
      <P>Le portefeuille est l’ensemble des projets et programmes d’une organisation (ou d’une direction), regroupés pour être pilotés selon la stratégie. Ici, la bonne question n’est plus « comment faire ? » mais <strong>« que faire, et dans quel ordre ? »</strong></P>
      <P>Une organisation a toujours plus d’idées que de capacité. Le portefeuille sert à arbitrer : quels projets lancer, lesquels reporter, lesquels arrêter. Les critères usuels sont la valeur attendue, l’alignement avec la stratégie, le risque, et la capacité réelle des équipes à porter le tout.</P>
      <P>Sans portefeuille, chaque projet démarre parce qu’il a un sponsor motivé, et non parce qu’il est le plus utile. Résultat : trop de projets en parallèle, des équipes saturées, et des délais qui explosent pour tout le monde.</P>
      <P>La question du responsable de portefeuille : <strong>« Est-ce qu’on investit au bon endroit avec les moyens qu’on a ? »</strong></P>

      <H2 id="pmo">Le PMO : qui aide les autres à réussir</H2>
      <P>PMO signifie <em>Project Management Office</em>. C’est une équipe (parfois une seule personne) qui aide l’organisation à mieux gérer ses projets : méthodes, modèles, tableaux de bord, consolidation des risques, suivi de la charge. On le caricature parfois en « service qui réclame des rapports ». Un bon PMO fait l’inverse : il <strong>enlève de la friction</strong>.</P>
      <Figure alt="Trois niveaux de PMO : soutien, contrôle, directif, du plus léger au plus fort" caption="Le PMO peut conseiller, contrôler ou piloter. Le bon niveau dépend de l’organisation.">
        <FigPMO />
      </Figure>
      <H3>Ce qu’un PMO fait concrètement</H3>
      <UL>
        <li>Propose des modèles simples (fiche de cadrage, plan, compte rendu) pour ne pas réinventer à chaque projet.</li>
        <li>Consolide l’état de tous les projets dans un seul tableau de bord lisible par la direction.</li>
        <li>Surveille les dépendances et les surcharges entre projets.</li>
        <li>Prépare les arbitrages du portefeuille et le suivi des décisions.</li>
        <li>Forme et accompagne les chefs de projet.</li>
      </UL>

      <H2 id="pratique">Comment s’y retrouver en pratique</H2>
      <P>Voici un réflexe simple : avant une réunion, demandez-vous <strong>à quelle question on répond</strong>.</P>
      <UL>
        <li>« Comment livrer ce résultat à temps ? » : on est au niveau <strong>projet</strong>.</li>
        <li>« Comment faire avancer ces projets ensemble pour obtenir le bénéfice visé ? » : on est au niveau <strong>programme</strong>.</li>
        <li>« Que lance-t-on, que reporte-t-on, que stoppe-t-on ? » : on est au niveau <strong>portefeuille</strong>.</li>
        <li>« Comment aider tout le monde à mieux faire, avec les mêmes règles ? » : on est du côté du <strong>PMO</strong>.</li>
      </UL>
      <Callout tone="warn" title="Piège fréquent">
        Appeler « programme » un gros projet, pour faire plus sérieux. Un projet de 3 ans n’est pas un programme s’il produit un seul résultat. Et appeler « portefeuille » une simple liste de projets, sans aucun arbitrage : ce n’est qu’une liste.
      </Callout>
      <P>Vous menez des projets dans une petite structure ? Vous n’avez pas besoin de trois niveaux officiels. Mais avoir en tête cette grille aide à repérer ce qui manque : souvent, un vrai moment d’arbitrage du portefeuille, avant que les équipes ne soient saturées.</P>
      <P>Et vous, à quel étage passez-vous le plus clair de votre temps ? Dites-le en commentaire de la prochaine vidéo de la chaîne PMO AI Studio.</P>
    </>
  )
}

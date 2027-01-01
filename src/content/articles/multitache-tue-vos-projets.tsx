import { H2, P, UL, Callout, Figure, KeyPoints } from "@/components/blog/ArticleKit"

export const toc = [
  "L’illusion d’être très occupé",
  "Ce que dit la loi de Little",
  "Le coût caché du changement de tâche",
  "Limiter le travail en cours",
  "Trois gestes pour commencer lundi",
  "Et si la direction refuse ?",
]

const T = { fill: "var(--text-1)" } as const
const T3 = { fill: "var(--text-3)" } as const
const F = "system-ui, sans-serif"

function FigCourbe() {
  const pts: [number, number][] = [[1, 1], [2, 2], [3, 3], [4, 4], [5, 5], [6, 6]]
  const X = (n: number) => 70 + (n - 1) * 90
  const Y = (d: number) => 210 - d * 30
  return (
    <svg viewBox="0 0 600 260" style={{ width: "100%", height: "auto", fontFamily: F }}>
      <line x1="60" y1="210" x2="560" y2="210" stroke="#8892a6" strokeWidth="2" />
      <line x1="60" y1="20" x2="60" y2="210" stroke="#8892a6" strokeWidth="2" />
      <polyline points={pts.map(([n, d]) => `${X(n)},${Y(d)}`).join(" ")} fill="none" stroke="#de3a42" strokeWidth="3.5" />
      {pts.map(([n, d]) => <circle key={n} cx={X(n)} cy={Y(d)} r="6" fill="#de3a42" />)}
      {pts.map(([n]) => <text key={n} x={X(n)} y="230" fontSize="13" textAnchor="middle" style={T3}>{n}</text>)}
      <text x="310" y="252" fontSize="13" textAnchor="middle" style={T}>Nombre de projets menés en même temps</text>
      <text x="20" y="115" fontSize="13" style={T} transform="rotate(-90 20 115)" textAnchor="middle">Délai pour sortir un projet</text>
      <text x="200" y="60" fontSize="14" fontWeight="700" fill="#de3a42">Doubler les projets, c’est doubler chaque délai</text>
      <text x="200" y="80" fontSize="13" style={T3}>(à débit constant, valeurs d’exemple)</text>
    </svg>
  )
}

function FigKanban() {
  const col = (x: number, t: string, n: string, c: string, cards: number) => (
    <g key={t}>
      <rect x={x} y="30" width="170" height="190" rx="12" fill={c} opacity="0.14" stroke={c} strokeWidth="2" />
      <text x={x + 85} y="56" fontSize="15" fontWeight="800" textAnchor="middle" fill={c}>{t}</text>
      <text x={x + 85} y="76" fontSize="12.5" textAnchor="middle" style={T3}>{n}</text>
      {Array.from({ length: cards }).map((_, i) => <rect key={i} x={x + 20} y={92 + i * 40} width="130" height="30" rx="7" fill={c} />)}
    </g>
  )
  return (
    <svg viewBox="0 0 600 240" style={{ width: "100%", height: "auto", fontFamily: F }}>
      {col(20, "À faire", "illimité", "#8892a6", 3)}
      {col(215, "En cours", "limite : 2", "#2c7aeb", 2)}
      {col(410, "Terminé", "on fête ça", "#24a476", 3)}
      <text x="300" y="236" fontSize="12.5" textAnchor="middle" style={T3}>On ne tire une nouvelle carte que lorsqu’une autre sort de « En cours ».</text>
    </svg>
  )
}

export function Content() {
  return (
    <>
      <KeyPoints items={[
        "Travailler sur tout en même temps donne une impression d’activité, mais retarde chaque projet.",
        "La loi de Little : le délai est proportionnel au nombre de choses en cours. Moins de projets en parallèle, c’est plus de livraisons plus tôt.",
        "Le changement de tâche a un coût, et on le sous-estime presque toujours.",
        "Un plafond simple de travail en cours, visible de tous, change plus de choses qu’un nouvel outil.",
      ]} />

      <H2 id="illusion">L’illusion d’être très occupé</H2>
      <P>« Je suis à 20 % sur cinq projets. » Cette phrase est familière dans beaucoup d’équipes informatiques. Elle donne une impression de rigueur : le temps est réparti, tout le monde est utilisé, personne n’est oublié. Et pourtant, à l’arrivée, les cinq projets sont en retard.</P>
      <P>Ce n’est pas une question de motivation. C’est une question de mathématique : quand on étale le même effort sur plus de sujets, chacun avance plus lentement, et <strong>rien n’est livré avant la fin de tout</strong>.</P>

      <H2 id="little">Ce que dit la loi de Little</H2>
      <P>La loi de Little est une relation simple, issue de la théorie des files d’attente : le délai moyen de traversée est égal au nombre d’éléments en cours, divisé par le débit (le nombre d’éléments terminés par période).</P>
      <Callout tone="info" title="Un exemple avec des chiffres (valeurs d’exemple)">
        Une équipe termine en moyenne <strong>0,5 projet par mois</strong>. Avec 6 projets ouverts en même temps : 6 ÷ 0,5 = <strong>12 mois</strong> par projet. Avec 2 projets ouverts : 2 ÷ 0,5 = <strong>4 mois</strong>. Même équipe, même rythme : le délai est divisé par trois.
      </Callout>
      <Figure alt="Courbe : plus le nombre de projets menés en parallèle augmente, plus le délai pour en sortir un augmente" caption="À débit constant, chaque projet ajouté rallonge le délai de tous les autres.">
        <FigCourbe />
      </Figure>
      <P>Le levier n’est donc pas de travailler plus vite, ce qui est rarement possible, mais de <strong>commencer moins de choses à la fois</strong>.</P>

      <H2 id="changement">Le coût caché du changement de tâche</H2>
      <P>À la loi de Little s’ajoute un second effet : passer d’un sujet à l’autre n’est jamais gratuit. Il faut se souvenir de l’état du travail, retrouver le contexte, relire ses notes. Les études sur la concentration montrent que ce coût est réel et qu’on le sous-estime systématiquement.</P>
      <UL>
        <li>Chaque interruption rallonge la tâche en cours.</li>
        <li>Les erreurs augmentent quand le contexte est incomplet.</li>
        <li>La fatigue s’installe : on finit la journée épuisé sans rien avoir terminé.</li>
      </UL>
      <P>Le multitâche, c’est mettre trois plats au micro-ondes en même temps : aucun n’est chaud, et vous avez passé la soirée à ouvrir et fermer la porte.</P>

      <H2 id="wip">Limiter le travail en cours</H2>
      <P>La méthode la plus simple, issue du Kanban, s’appelle la limite de travail en cours (WIP, pour <em>work in progress</em>) : on fixe un nombre maximal d’éléments simultanés, et on n’en commence pas un nouveau tant qu’un autre n’est pas terminé.</P>
      <Figure alt="Tableau à trois colonnes : à faire sans limite, en cours limité à deux, terminé" caption="Une limite visible sur la colonne « En cours » suffit à changer les comportements.">
        <FigKanban />
      </Figure>
      <Callout tone="tip" title="La règle qui change tout">
        « Arrêter de commencer, commencer à terminer. » Avant d’ouvrir un nouveau sujet, demandez-vous ce que vous pouvez finir d’abord.
      </Callout>

      <H2 id="lundi">Trois gestes pour commencer lundi</H2>
      <UL ordered>
        <li><strong>Comptez.</strong> Listez tout ce qui est en cours dans votre équipe : projets, demandes, incidents récurrents. Le chiffre surprend presque toujours.</li>
        <li><strong>Choisissez un plafond.</strong> Par exemple, deux projets actifs par personne. Le bon nombre se trouve en testant, à valider avec l’équipe.</li>
        <li><strong>Rendez-le visible.</strong> Un tableau, même simple, où la limite est écrite en haut de la colonne « En cours ». Ce qui est visible devient discutable.</li>
      </UL>
      <P>Vous verrez vite deux effets : les premières livraisons arrivent plus tôt, et les conversations changent. On ne demande plus « peux-tu ajouter ça ? », mais « qu’est-ce qu’on met en attente pour faire de la place ? ».</P>

      <H2 id="direction">Et si la direction refuse ?</H2>
      <P>La crainte habituelle : « Si on met des projets en attente, les clients internes vont râler. » Présentez plutôt les choses ainsi : aujourd’hui, tout le monde attend, mais personne ne sait combien de temps. Avec une limite, certains sujets sont explicitement en file, avec une date d’entrée, et d’autres sortent vraiment.</P>
      <P>Commencez par une expérience de six semaines, sur une équipe, avec un indicateur simple : le nombre de livraisons par mois. Les chiffres feront le travail de persuasion que les arguments ne font pas.</P>
      <P>Pour voir comment ces idées s’articulent avec la chaîne critique et les réserves de sécurité, lisez notre article sur la chaîne critique, et regardez la vidéo de la chaîne PMO AI Studio.</P>
    </>
  )
}

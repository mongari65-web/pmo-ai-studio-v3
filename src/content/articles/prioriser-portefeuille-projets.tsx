import { H2, P, UL, Callout, Figure, KeyPoints } from "@/components/blog/ArticleKit"

export const toc = [
  "Trop d’idées, pas assez de capacité",
  "Les cinq critères",
  "Un exemple chiffré",
  "La matrice valeur / facilité",
  "Décider, y compris d’arrêter",
  "Garder la méthode vivante",
]

const T = { fill: "var(--text-1)" } as const
const F = "system-ui, sans-serif"

function FigMatrice() {
  const dots: [number, number, string, string][] = [
    [450, 70, "A", "#24a476"], [400, 120, "B", "#24a476"], [170, 80, "C", "#f4bc34"],
    [460, 190, "D", "#f4bc34"], [140, 190, "E", "#de3a42"], [330, 170, "F", "#2c7aeb"],
  ]
  return (
    <svg viewBox="0 0 600 290" style={{ width: "100%", height: "auto", fontFamily: F }}>
      <rect x="70" y="20" width="240" height="120" fill="#fbecb8" opacity="0.6" />
      <rect x="310" y="20" width="240" height="120" fill="#c5eedd" opacity="0.8" />
      <rect x="70" y="140" width="240" height="120" fill="#f7cfd1" opacity="0.6" />
      <rect x="310" y="140" width="240" height="120" fill="#fbecb8" opacity="0.6" />
      <rect x="70" y="20" width="480" height="240" fill="none" stroke="#8892a6" strokeWidth="2" />
      <text x="190" y="44" fontSize="13" fontWeight="700" textAnchor="middle" fill="#a87b00">À planifier avec soin</text>
      <text x="430" y="44" fontSize="13" fontWeight="700" textAnchor="middle" fill="#1b7f5c">À faire en premier</text>
      <text x="190" y="252" fontSize="13" fontWeight="700" textAnchor="middle" fill="#b52b32">À écarter</text>
      <text x="430" y="252" fontSize="13" fontWeight="700" textAnchor="middle" fill="#a87b00">Petits gains, à caser</text>
      {dots.map(([x, y, l, c]) => (
        <g key={l}><circle cx={x + 40} cy={y} r="17" fill={c} stroke="#0e265c" strokeWidth="1.5" /><text x={x + 40} y={y + 5} fontSize="14" fontWeight="800" textAnchor="middle" fill="#0e265c">{l}</text></g>
      ))}
      <text x="310" y="280" fontSize="13" textAnchor="middle" style={T}>Facilité de mise en œuvre (plus à droite, plus le projet est facile et peu coûteux)</text>
      <text x="20" y="140" fontSize="13" style={T} transform="rotate(-90 20 140)" textAnchor="middle">Valeur attendue</text>
    </svg>
  )
}

export function Content() {
  return (
    <>
      <KeyPoints items={[
        "Une organisation a toujours plus d’idées que de capacité : prioriser, c’est choisir ce qu’on ne fait pas.",
        "Cinq critères suffisent : valeur, alignement stratégique, urgence, risque, capacité disponible.",
        "Une note pondérée rend la discussion factuelle, mais elle n’est qu’une aide à la décision.",
        "Un bon portefeuille sait arrêter un projet aussi bien qu’en lancer un.",
      ]} />

      <H2 id="capacite">Trop d’idées, pas assez de capacité</H2>
      <P>Chaque direction a sa liste : une refonte, une migration, un nouvel outil, une conformité à mettre en place, trois demandes de dernière minute. Tout est « prioritaire ». Quand tout est prioritaire, rien ne l’est, et les équipes se dispersent sur tous les fronts en même temps.</P>
      <P>Prioriser un portefeuille de projets, c’est organiser un choix honnête : avec les moyens réels que nous avons, <strong>que lance-t-on d’abord, que reporte-t-on, que refuse-t-on ?</strong> Sans cet exercice, la décision se fait par défaut, au profit du sponsor le plus insistant.</P>

      <H2 id="criteres">Les cinq critères</H2>
      <UL>
        <li><strong>Valeur attendue</strong> : gain financier, qualité de service, réduction d’un risque majeur. Chiffrez au moins un ordre de grandeur.</li>
        <li><strong>Alignement stratégique</strong> : le projet sert-il l’un des trois ou quatre objectifs de l’année ? Sinon, pourquoi le faire ?</li>
        <li><strong>Urgence</strong> : que se passe-t-il si on attend six mois ? Échéance réglementaire, fin de support d’un logiciel : le coût du retard est parfois énorme, parfois nul.</li>
        <li><strong>Risque</strong> : complexité, dépendances, incertitudes techniques. Un projet à haute valeur mais très risqué peut demander un démarrage progressif.</li>
        <li><strong>Capacité</strong> : avons-nous les personnes, au bon moment ? C’est le critère le plus souvent oublié, et le plus décisif.</li>
      </UL>
      <Callout tone="warn" title="Le critère oublié">
        Un portefeuille peut être parfaitement noté sur la valeur et impossible à réaliser faute de capacité. Comptez la charge réelle des équipes avant de valider la liste.
      </Callout>

      <H2 id="exemple">Un exemple chiffré</H2>
      <P>Six projets candidats (cas illustratif). On note chaque critère de 1 à 5 et on applique des poids : valeur 30 %, alignement 25 %, urgence 20 %, risque 10 % (5 = peu risqué), capacité 15 % (5 = équipes disponibles).</P>
      <UL>
        <li><strong>A, conformité réglementaire</strong> : valeur 4, alignement 5, urgence 5, risque 4, capacité 3. Note : 4,3.</li>
        <li><strong>B, automatisation du reporting</strong> : valeur 4, alignement 4, urgence 3, risque 4, capacité 4. Note : 3,8.</li>
        <li><strong>C, refonte du site interne</strong> : valeur 3, alignement 3, urgence 2, risque 3, capacité 2. Note : 2,65.</li>
        <li><strong>D, migration d’une application</strong> : valeur 3, alignement 4, urgence 3, risque 2, capacité 3. Note : 3,15.</li>
        <li><strong>E, nouveau tableau de bord</strong> : valeur 2, alignement 2, urgence 1, risque 3, capacité 3. Note : 2,05.</li>
        <li><strong>F, formation des équipes</strong> : valeur 3, alignement 4, urgence 2, risque 5, capacité 4. Note : 3,4.</li>
      </UL>
      <P>Classement : A, B, F, D, C, E. Mais la note ne remplace pas la discussion : elle la <strong>structure</strong>. Si un comité conteste le rang de D, on regarde les notes critère par critère au lieu d’échanger des opinions.</P>

      <H2 id="matrice">La matrice valeur / facilité</H2>
      <P>Pour une lecture visuelle rapide, placez chaque projet sur une matrice à deux axes : la valeur attendue (en hauteur) et la facilité de mise en œuvre (de gauche à droite, plus c’est à droite, moins l’effort est important). Les projets à forte valeur et faciles à réaliser passent en premier, ceux à faible valeur et difficiles sont écartés.</P>
      <Figure alt="Matrice à quatre cadrans valeur et facilité de mise en œuvre avec six projets positionnés de A à F" caption="Les projets A et B se placent dans la zone « à faire en premier », E dans la zone « à écarter ».">
        <FigMatrice />
      </Figure>

      <H2 id="decider">Décider, y compris d’arrêter</H2>
      <P>Le plus difficile n’est pas de lancer un projet, c’est d’en arrêter un. Un projet en cours a un coût irrécupérable (l’argent déjà dépensé) qui pèse psychologiquement : « on a déjà tant investi ». Mais ce coût est perdu dans tous les cas. La seule question utile est : <strong>« à partir d’aujourd’hui, vaut-il encore la peine de continuer ? »</strong></P>
      <UL>
        <li>Revoyez le portefeuille à intervalles réguliers, par exemple chaque trimestre.</li>
        <li>Fixez à l’avance les critères d’arrêt : dépassement de budget au-delà d’un seuil, bénéfice qui s’effondre, changement de stratégie.</li>
        <li>Valorisez les arrêts : un projet stoppé tôt libère des équipes pour un projet meilleur.</li>
      </UL>

      <H2 id="vivante">Garder la méthode vivante</H2>
      <P>Évitez l’usine à gaz : trois ou quatre critères, une échelle de 1 à 5, une réunion d’arbitrage mensuelle ou trimestrielle. Publiez le classement et ses raisons, même si tout le monde n’est pas content : une décision transparente est acceptée plus facilement qu’un choix opaque.</P>
      <P>Enfin, rappelez-vous que les notes sont des estimations. Comparez régulièrement la valeur annoncée et la valeur réelle des projets terminés : c’est ainsi que les futures évaluations deviennent de plus en plus justes.</P>
    </>
  )
}

import { H2, H3, P, UL, Callout, Figure, KeyPoints, Quote } from "@/components/blog/ArticleKit"

export const toc = [
  "Trois histoires que vous connaissez",
  "Pourquoi on est toujours en retard",
  "Outil 1 : la loi de Little",
  "Outil 2 : la chaîne critique",
  "Outil 3 : la réserve de chaîne",
  "Outil 4 : la réserve d’alimentation",
  "Outil 5 : le thermomètre",
  "Par où commencer lundi",
]

const T = { fill: "var(--text-1)" } as const
const T3 = { fill: "var(--text-3)" } as const
const F = "system-ui, sans-serif"

function FigMarges() {
  return (
    <svg viewBox="0 0 600 150" style={{ width: "100%", height: "auto", fontFamily: F }}>
      <text x="20" y="28" fontSize="15" fontWeight="700" style={T}>Migrer une base de données : 10 jours de travail réel</text>
      <rect x="20" y="48" width="200" height="34" rx="4" fill="#2c7aeb" />
      <text x="120" y="70" fontSize="14" fontWeight="700" fill="#fff" textAnchor="middle">10 j</text>
      <rect x="220" y="48" width="100" height="34" fill="#a9c8f7" />
      <text x="270" y="70" fontSize="13" textAnchor="middle" fill="#0e265c">+5 expert</text>
      <rect x="320" y="48" width="60" height="34" fill="#fbe29a" />
      <text x="350" y="70" fontSize="13" textAnchor="middle" fill="#0e265c">+3 CP</text>
      <rect x="380" y="48" width="40" height="34" rx="4" fill="#f5b3b6" />
      <text x="400" y="70" fontSize="13" textAnchor="middle" fill="#0e265c">+2</text>
      <text x="20" y="116" fontSize="15" fontWeight="700" fill="#de3a42">20 jours annoncés pour 10 jours de travail</text>
      <text x="20" y="138" fontSize="13" style={T3}>Chacun protège sa date, et la marge se cache dans chaque tâche.</text>
    </svg>
  )
}

function FigEtudiant() {
  return (
    <svg viewBox="0 0 600 240" style={{ width: "100%", height: "auto", fontFamily: F }}>
      <rect x="60" y="150" width="370" height="50" fill="#fbe29a" opacity="0.7" />
      <text x="245" y="180" fontSize="14" textAnchor="middle" fill="#0e265c">marge gaspillée</text>
      <line x1="60" y1="200" x2="560" y2="200" stroke="#8892a6" strokeWidth="2" />
      <line x1="60" y1="20" x2="60" y2="200" stroke="#8892a6" strokeWidth="2" />
      <path d="M60 198 L430 198 C470 198 490 150 510 40 L520 30" fill="none" stroke="#2c7aeb" strokeWidth="3.5" />
      <line x1="520" y1="20" x2="520" y2="200" stroke="#de3a42" strokeWidth="2.5" />
      <text x="520" y="16" fontSize="13" fontWeight="700" textAnchor="middle" fill="#de3a42">date limite</text>
      <text x="310" y="100" fontSize="14" textAnchor="middle" style={T}>On démarre au dernier moment…</text>
      <text x="310" y="224" fontSize="13" textAnchor="middle" style={T3}>Temps →</text>
      <text x="20" y="110" fontSize="13" style={T3} transform="rotate(-90 20 110)" textAnchor="middle">Effort →</text>
    </svg>
  )
}

function FigMultitache() {
  const row = (y: number, label: string, x0: number, w: number, c: string, t: string) => (
    <g key={label + x0}>
      <text x="20" y={y + 20} fontSize="14" fontWeight="700" style={T}>{label}</text>
      <rect x={80 + x0 * 40} y={y} width={w * 40} height="28" rx="4" fill={c} />
      <text x={80 + x0 * 40 + (w * 40) / 2} y={y + 19} fontSize="13" fontWeight="700" fill="#fff" textAnchor="middle">{t}</text>
    </g>
  )
  return (
    <svg viewBox="0 0 600 290" style={{ width: "100%", height: "auto", fontFamily: F }}>
      <text x="20" y="22" fontSize="15" fontWeight="700" style={T}>En parallèle : tout arrive au jour 9</text>
      {row(34, "A", 0, 9, "#8a9bb8", "livré jour 9")}
      {row(68, "B", 0, 9, "#8a9bb8", "livré jour 9")}
      {row(102, "C", 0, 9, "#8a9bb8", "livré jour 9")}
      <text x="20" y="176" fontSize="15" fontWeight="700" style={T}>À la suite : on livre dès le jour 3</text>
      {row(188, "A", 0, 3, "#24a476", "jour 3")}
      {row(222, "B", 3, 3, "#2c7aeb", "jour 6")}
      {row(256, "C", 6, 3, "#2c7aeb", "jour 9")}
    </svg>
  )
}

function FigReserve() {
  const tasks = [0, 1, 2, 3, 4]
  return (
    <svg viewBox="0 0 600 230" style={{ width: "100%", height: "auto", fontFamily: F }}>
      <text x="20" y="22" fontSize="14" fontWeight="700" style={T}>Avant : une marge cachée dans chaque tâche</text>
      {tasks.map(i => (
        <g key={"a" + i}>
          <rect x={20 + i * 112} y="34" width="70" height="34" fill="#2c7aeb" />
          <rect x={90 + i * 112} y="34" width="40" height="34" fill="#a9c8f7" />
          <text x={55 + i * 112} y="56" fontSize="13" fontWeight="700" fill="#fff" textAnchor="middle">T{i + 1}</text>
        </g>
      ))}
      <line x1="578" y1="28" x2="578" y2="74" stroke="#de3a42" strokeWidth="2.5" />
      <text x="20" y="108" fontSize="14" fontWeight="700" style={T}>Après : tâches au plus juste + une réserve commune à la fin</text>
      {tasks.map(i => (
        <g key={"b" + i}>
          <rect x={20 + i * 72} y="120" width="70" height="34" fill="#2c7aeb" />
          <text x={55 + i * 72} y="142" fontSize="13" fontWeight="700" fill="#fff" textAnchor="middle">T{i + 1}</text>
        </g>
      ))}
      <rect x="380" y="120" width="198" height="34" fill="#f4bc34" />
      <text x="479" y="142" fontSize="14" fontWeight="700" fill="#0e265c" textAnchor="middle">réserve de chaîne</text>
      <line x1="578" y1="114" x2="578" y2="160" stroke="#de3a42" strokeWidth="2.5" />
      <text x="578" y="180" fontSize="13" fontWeight="700" fill="#de3a42" textAnchor="end">même date de fin</text>
      <text x="20" y="214" fontSize="13" style={T3}>La précaution n’a pas disparu : elle est partagée par tout le monde.</text>
    </svg>
  )
}

function FigThermo() {
  return (
    <svg viewBox="0 0 600 260" style={{ width: "100%", height: "auto", fontFamily: F }}>
      <polygon points="70,220 420,220 420,130 70,205" fill="#c5eedd" />
      <polygon points="70,205 420,130 420,70 70,150" fill="#fbecb8" />
      <polygon points="70,150 420,70 420,20 70,20" fill="#f7cfd1" />
      <rect x="70" y="20" width="350" height="200" fill="none" stroke="#0e265c" strokeWidth="1.5" />
      <polyline points="90,215 150,205 220,170 290,110 350,62 400,40" fill="none" stroke="#0e265c" strokeWidth="2.5" />
      {[[90, 215, "#24a476"], [150, 205, "#24a476"], [220, 170, "#f4bc34"], [290, 110, "#f4bc34"], [350, 62, "#de3a42"], [400, 40, "#de3a42"]].map(([x, y, c], i) => (
        <circle key={i} cx={x as number} cy={y as number} r="6.5" fill={c as string} stroke="#0e265c" strokeWidth="1.5" />
      ))}
      <text x="245" y="246" fontSize="13" textAnchor="middle" style={T3}>Avancement de la chaîne →</text>
      <text x="28" y="120" fontSize="13" style={T3} transform="rotate(-90 28 120)" textAnchor="middle">Réserve consommée →</text>
      <text x="440" y="200" fontSize="14" fontWeight="700" fill="#24a476">Vert : on laisse travailler</text>
      <text x="440" y="120" fontSize="14" fontWeight="700" fill="#c79410">Jaune : on prépare le plan</text>
      <text x="440" y="44" fontSize="14" fontWeight="700" fill="#de3a42">Rouge : on déclenche</text>
    </svg>
  )
}

export function Content() {
  return (
    <>
      <KeyPoints items={[
        "Un projet n’est pas en retard parce que les équipes travaillent mal, mais parce qu’on lance trop de choses avec les mêmes personnes.",
        "Quatre mécanismes très humains font glisser les dates : marges cachées, syndrome de l’étudiant, loi de Parkinson, multitâche.",
        "Cinq outils de la chaîne critique (CCPM) y répondent : loi de Little, chaîne critique, réserve de chaîne, réserve d’alimentation, thermomètre.",
        "Les principes s’appliquent dès demain, sans logiciel dédié.",
      ]} />

      <H2 id="histoires">Trois histoires que vous connaissez</H2>
      <P>Commençons par trois scènes de la vie d’un projet informatique. Vous en reconnaîtrez au moins une. Je ne juge pas, je les ai toutes vécues.</P>
      <H3>Histoire n°1 : le week-end de migration</H3>
      <P>Un vendredi à 17 heures, la direction informatique annonce : « Ce week-end, on migre les dix applications vers le cloud ! » Lundi, 9 heures : dix applications migrées à moitié, zéro en production, et quatre experts endormis sous leur bureau. Chaque chantier a avancé. Aucun n’est terminé.</P>
      <H3>Histoire n°2 : le développeur à 20 %</H3>
      <P>« Où en es-tu ? — Je suis à 20 % sur chacun de mes cinq projets. » Traduction : un développeur occupé à 100 %, et cinq projets en retard à 100 %. Tout le monde est très occupé, et rien ne sort.</P>
      <H3>Histoire n°3 : le ticket de la cafetière</H3>
      <P>L’équipe d’exploitation a un projet planifié depuis trois mois. Mais ce matin : un incident. Puis un deuxième. Puis la cafetière de la direction tombe en panne, et c’est ce ticket-là qui passe en priorité. Le projet attendra. Comme hier. Comme demain.</P>
      <Callout tone="story" title="Un seul coupable">
        Dans les trois histoires, le problème est le même : <strong>trop de choses en même temps avec les mêmes personnes</strong>. Pour la suite de l’article, je garde la première, la migration vers le cloud, parce que c’est là que le phénomène se voit le mieux. Le cas est illustratif : les chiffres sont des valeurs d’exemple, et aucun client réel n’est décrit.
      </Callout>
      <P>Notre programme : dix applications à migrer, et quatre experts (architecte cloud, réseau et sécurité, bases de données, DevOps). Le plan dit : « on lance tout lundi ». Sur le planning, tout est vert. Un vert tellement vert qu’on se demande si quelqu’un n’a pas triché. Puis la vie arrive : l’expert réseau est demandé partout, la base de l’application C attend l’administrateur occupé sur l’application F. Trois mois plus tard, toutes les dates ont glissé. Pas une ou deux : toutes, et en très bon ordre.</P>
      <Quote who="La question de cet article">Comment tenir une date quand tous les chantiers se partagent la même équipe ?</Quote>
      <P>Petit spoiler : en faisant moins de choses en même temps. Mais pour comprendre pourquoi, regardons d’abord ce qui fait vraiment glisser les dates.</P>

      <H2 id="retard">Pourquoi on est toujours en retard</H2>
      <P>Eliyahu Goldratt, l’auteur du roman de gestion « Le But », a montré que les retards ne viennent pas de la paresse ou du manque de compétence. Ils viennent de quatre mécanismes tout à fait humains, que l’on retrouve dans presque tous les projets.</P>
      <H3>1. Les marges cachées</H3>
      <P>Migrer une base de données demande 10 jours de travail réel. L’expert, prudent, annonce 15 jours. Le chef de projet ajoute 3 jours « par sécurité ». La direction en ajoute encore 2, parce que la prudence, ça se partage. Résultat : 20 jours annoncés pour 10 jours de travail, une vraie poupée russe de précautions.</P>
      <Figure alt="Schéma : 10 jours de travail réel, plus 5 jours de marge de l’expert, 3 jours du chef de projet et 2 jours de la direction, soit 20 jours annoncés" caption="Chacun protège sa date : la marge s’empile dans chaque tâche.">
        <FigMarges />
      </Figure>
      <H3>2. Le syndrome de l’étudiant</H3>
      <P>Pourquoi commencer aujourd’hui ce qu’on peut faire demain ? Nous avons tous révisé un examen la veille au soir, et depuis, nous n’avons pas changé de méthode. On a le temps, on a le temps… et soudain, on n’a plus le temps. La marge est consommée avant même d’avoir commencé, et tout l’effort se concentre juste avant l’échéance.</P>
      <Figure alt="Courbe d’effort : presque nul pendant longtemps puis qui monte brutalement juste avant la date limite" caption="La marge gaspillée au début ne revient jamais.">
        <FigEtudiant />
      </Figure>
      <H3>3. La loi de Parkinson</H3>
      <P>Le travail s’étend pour remplir le temps disponible. Cinq jours de travail, dix jours alloués : le dixième jour, vous vérifiez votre messagerie pour la quarantième fois. Et surtout, quand on termine en avance, on ne le dit pas : personne ne veut voir sa prochaine estimation rabotée.</P>
      <H3>4. Le multitâche</H3>
      <P>Lancer A, B et C en parallèle, c’est mettre trois plats au micro-ondes en même temps : aucun n’est chaud. Chaque changement de tâche coûte du temps de remise en route. Et surtout, rien n’est livré avant la toute fin, alors qu’en enchaînant, A est livré dès le jour 3, B au jour 6 et C au jour 9.</P>
      <Figure alt="Deux lignes du temps : en parallèle, A, B et C sont livrés au jour 9 ; à la suite, A est livré au jour 3, B au jour 6, C au jour 9" caption="Même travail, même date pour le dernier, mais beaucoup de valeur livrée plus tôt.">
        <FigMultitache />
      </Figure>

      <H2 id="little">Outil 1 : la loi de Little</H2>
      <P>Premier outil, le plus simple et le plus puissant : le délai de traversée est égal au nombre de choses en cours, divisé par le débit. Plus vous ouvrez de chantiers, plus chacun met de temps à sortir.</P>
      <Callout tone="info" title="En chiffres (valeurs d’exemple)">
        Si votre équipe migre en moyenne <strong>0,6 application par mois</strong> : avec 5 migrations en cours, le délai est de 5 ÷ 0,6 ≈ <strong>8 mois</strong>. Avec 2 migrations en cours : 2 ÷ 0,6 ≈ <strong>3 mois</strong>. Même équipe, même débit : le délai est divisé par 2,5.
      </Callout>
      <P>Ce n’est pas de la magie, c’est de l’arithmétique. Et pour que ça tienne dans la durée, on utilise une « corde » : on ne lance une nouvelle migration que lorsqu’une autre sort. C’est le ticket de la boulangerie : un client sort, un client entre.</P>

      <H2 id="chaine">Outil 2 : la chaîne critique</H2>
      <P>Vous connaissez peut-être le chemin critique, l’enchaînement le plus long des tâches dépendantes. La chaîne critique va un cran plus loin : elle tient compte <strong>des ressources partagées</strong>. Si le même expert doit migrer l’application B puis la C, elles s’enchaînent, même si le planning les dessine côte à côte.</P>
      <P>Dans notre exemple, la chaîne est : landing zone (20 jours), migration des données (45 jours), recette (25 jours), bascule (15 jours). Un retard sur cette chaîne décale la date de fin de tout le programme. Les autres tâches ont de la marge.</P>
      <Callout tone="tip" title="Une seule question chaque matin">
        « Est-ce que ça fait avancer la chaîne ? » Si oui, on y met les meilleurs. Si non, ça attend.
      </Callout>

      <H2 id="reserve-chaine">Outil 3 : la réserve de chaîne</H2>
      <P>Aujourd’hui, chaque tâche porte sa propre marge. Dans notre exemple : cinq tâches de 44 jours, dont 11 jours de précaution cachée dans chacune. Total : 220 jours, dont 55 jours de marges éparpillées que personne ne voit ni ne gère.</P>
      <P>La méthode : on retire ces marges, chaque tâche est estimée au plus juste (33 jours), et on rassemble la précaution à la fin, en une <strong>réserve commune de 55 jours</strong>, soit 25 % de la chaîne. Même date de fin, mais la sécurité est partagée, comme une cagnotte au bureau : celui qui en a besoin puise dedans, et tout le monde voit ce qu’il reste.</P>
      <Figure alt="Avant : cinq tâches avec une marge cachée chacune. Après : cinq tâches au plus juste suivies d’une réserve commune, avec la même date de fin" caption="La précaution est rassemblée et devient visible.">
        <FigReserve />
      </Figure>

      <H2 id="reserve-alimentation">Outil 4 : la réserve d’alimentation</H2>
      <P>Reste un risque : une tâche hors chaîne qui arrive en retard à la jonction et décale la chaîne. Exemple : la formation des équipes d’exploitation doit être prête avant la bascule. Si elle prend 6 jours de retard, la bascule glisse de 6 jours.</P>
      <P>On place donc un petit coussin, ici 8 jours, juste avant la jonction : le retard est absorbé et la chaîne ne bouge pas. Deux réserves, deux rôles : <strong>55 jours protègent la date finale, 8 jours protègent la chaîne</strong>.</P>

      <H2 id="thermometre">Outil 5 : le thermomètre</H2>
      <P>Comment savoir quand agir ? En regardant une seule chose : consomme-t-on la réserve plus vite qu’on n’avance ? Le thermomètre compare la réserve consommée à l’avancement de la chaîne.</P>
      <UL>
        <li><strong>Vert</strong> : consommation normale, on laisse travailler.</li>
        <li><strong>Jaune</strong> : on prépare le plan d’action.</li>
        <li><strong>Rouge</strong> : on le déclenche et on prévient le responsable hiérarchique.</li>
      </UL>
      <Figure alt="Graphique en trois zones verte, jaune, rouge montrant la réserve consommée selon l’avancement de la chaîne, avec une courbe qui passe du vert au rouge" caption="Un signal clair, comme le tableau de bord d’une voiture.">
        <FigThermo />
      </Figure>
      <P>Tout cela découle de la théorie des contraintes de Goldratt, en cinq gestes : identifier le goulot, l’exploiter au mieux, subordonner le reste à ce rythme, l’élever si nécessaire, puis recommencer, car un nouveau goulot apparaît. Et attention à l’inertie : ne laissez pas les vieilles règles reprendre le dessus.</P>

      <H2 id="lundi">Par où commencer lundi</H2>
      <P>Inutile d’acheter un logiciel pour commencer. Voici un petit plan réaliste :</P>
      <UL ordered>
        <li><strong>Comptez</strong> ce qui est en cours dans votre équipe. Le nombre vous surprendra.</li>
        <li><strong>Mesurez votre débit</strong> : combien de livraisons par mois sur les trois derniers mois ?</li>
        <li><strong>Posez une limite</strong> au nombre de chantiers simultanés, à valider avec vos équipes (deux ou trois pour démarrer).</li>
        <li><strong>Repérez la chaîne</strong> : quelle suite de tâches et de personnes décide vraiment de la date ?</li>
        <li><strong>Regroupez les marges</strong> en une réserve visible, et suivez-la avec un thermomètre simple.</li>
      </UL>
      <Callout tone="warn" title="Soyons honnêtes">
        Ce cas est illustratif : les durées sont des valeurs d’exemple. Le plafond de deux migrations en parallèle est à valider avec vos équipes, et votre débit réel est à mesurer chez vous. Les principes, eux, s’appliquent sans logiciel dédié.
      </Callout>
      <P>Et vous, combien de chantiers menez-vous en parallèle ? Dites-le en commentaire de la vidéo, j’ai hâte de lire les records. Si cet article vous a aidé, partagez-le avec le collègue qui est « à 20 % sur cinq projets ».</P>
    </>
  )
}

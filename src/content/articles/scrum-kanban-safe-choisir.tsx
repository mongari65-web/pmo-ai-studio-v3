import { H2, P, UL, Callout, Figure, KeyPoints } from "@/components/blog/ArticleKit"

export const toc = [
  "La mauvaise question",
  "Scrum en bref",
  "Kanban en bref",
  "SAFe en bref",
  "Comment choisir",
  "Mélanger sans se perdre",
]

const T = { fill: "var(--text-1)" } as const
const T3 = { fill: "var(--text-3)" } as const
const F = "system-ui, sans-serif"

function FigChoix() {
  const q = (x: number, y: number, w: number, t: string[]) => (
    <g key={t[0]}>
      <rect x={x} y={y} width={w} height="56" rx="12" fill="#0e265c" />
      {t.map((l, i) => <text key={l} x={x + w / 2} y={y + 24 + i * 18} fontSize="13.5" fontWeight="700" fill="#fff" textAnchor="middle">{l}</text>)}
    </g>
  )
  const r = (x: number, y: number, t: string, c: string, fg = "#fff") => (
    <g key={t}>
      <rect x={x} y={y} width="130" height="44" rx="10" fill={c} />
      <text x={x + 65} y={y + 28} fontSize="15" fontWeight="800" fill={fg} textAnchor="middle">{t}</text>
    </g>
  )
  return (
    <svg viewBox="0 0 600 300" style={{ width: "100%", height: "auto", fontFamily: F }}>
      {q(190, 10, 220, ["Votre travail arrive-t-il", "en flux imprévisible ?"])}
      <path d="M260 66 L120 110" stroke="#8892a6" strokeWidth="2.5" />
      <path d="M340 66 L470 110" stroke="#8892a6" strokeWidth="2.5" />
      <text x="170" y="92" fontSize="13" fontWeight="700" style={T}>oui</text>
      <text x="420" y="92" fontSize="13" fontWeight="700" style={T}>non</text>
      {r(55, 114, "Kanban", "#24a476")}
      {q(385, 110, 170, ["Plusieurs équipes", "sur un même produit ?"])}
      <path d="M430 166 L350 214" stroke="#8892a6" strokeWidth="2.5" />
      <path d="M510 166 L520 214" stroke="#8892a6" strokeWidth="2.5" />
      <text x="370" y="196" fontSize="13" fontWeight="700" style={T}>non</text>
      <text x="522" y="196" fontSize="13" fontWeight="700" style={T}>oui</text>
      {r(285, 218, "Scrum", "#2c7aeb")}
      {r(455, 218, "SAFe", "#7b5eff")}
      <text x="300" y="290" fontSize="12.5" textAnchor="middle" style={T3}>Un guide de départ, pas une règle absolue : le contexte prime.</text>
    </svg>
  )
}

export function Content() {
  return (
    <>
      <KeyPoints items={[
        "Scrum, Kanban et SAFe ne s’opposent pas : ils répondent à des contextes différents.",
        "Scrum convient à une équipe qui construit un produit par itérations courtes.",
        "Kanban convient à un travail en flux continu, par exemple le support ou la maintenance.",
        "SAFe sert à coordonner de nombreuses équipes qui travaillent sur un même ensemble de produits.",
      ]} />

      <H2 id="question">La mauvaise question</H2>
      <P>« On veut passer en Agile : Scrum, Kanban ou SAFe ? » Posée comme ça, la question n’a pas de bonne réponse. Ce sont trois outils différents, créés pour des situations différentes. Mieux vaut commencer par décrire <strong>la nature de votre travail</strong> : construit-on un produit par petites livraisons, traite-t-on des demandes qui arrivent en continu, ou coordonne-t-on une dizaine d’équipes ?</P>
      <P>Et n’oubliez pas l’essentiel : l’agilité est avant tout un état d’esprit (livrer tôt, apprendre, s’adapter). Un cadre mal choisi n’empêche pas de progresser, mais un bon cadre plaqué sans comprendre ne sert à rien.</P>

      <H2 id="scrum">Scrum en bref</H2>
      <P>Scrum organise le travail en itérations courtes appelées sprints (une à quatre semaines). À chaque sprint, l’équipe s’engage sur un objectif et livre un incrément utilisable. Trois rôles : le Product Owner (ce qu’il faut construire et dans quel ordre), le Scrum Master (qui aide l’équipe à appliquer le cadre) et les développeurs.</P>
      <UL>
        <li><strong>Convient à</strong> : une équipe stable qui construit un produit ou une fonctionnalité évolutive.</li>
        <li><strong>Apporte</strong> : un rythme régulier, un retour fréquent des utilisateurs, une vision claire des priorités.</li>
        <li><strong>Limites</strong> : moins adapté quand le travail arrive de façon imprévisible et urgente (support, exploitation).</li>
      </UL>

      <H2 id="kanban">Kanban en bref</H2>
      <P>Kanban ne découpe pas le temps en sprints. Il rend le travail visible sur un tableau, limite le nombre d’éléments en cours, et mesure le flux : combien de temps une demande met-elle pour traverser le tableau ?</P>
      <UL>
        <li><strong>Convient à</strong> : le support, la maintenance, l’exploitation, tout travail au flux continu et imprévisible.</li>
        <li><strong>Apporte</strong> : une adoption progressive, sans bouleverser les rôles, et une vraie chasse aux goulots.</li>
        <li><strong>Limites</strong> : sans discipline, le tableau devient un simple mur de post-it sans limite de travail en cours.</li>
      </UL>

      <H2 id="safe">SAFe en bref</H2>
      <P>SAFe (Scaled Agile Framework) est un cadre destiné aux organisations où plusieurs équipes doivent livrer ensemble. Il s’appuie sur des « trains » d’équipes qui planifient ensemble sur des cycles de quelques mois, lors d’un événement appelé PI Planning.</P>
      <UL>
        <li><strong>Convient à</strong> : les grandes organisations avec de nombreuses équipes interdépendantes sur un même ensemble de produits.</li>
        <li><strong>Apporte</strong> : une planification commune, une vision partagée, des règles de coordination.</li>
        <li><strong>Limites</strong> : un cadre lourd, inutile pour une ou deux équipes, et qui peut devenir de la bureaucratie déguisée.</li>
      </UL>

      <H2 id="choisir">Comment choisir</H2>
      <Figure alt="Arbre de décision : si le travail arrive en flux imprévisible, Kanban ; sinon, une équipe sur un produit, Scrum ; plusieurs équipes sur un même produit, SAFe" caption="Un guide de départ : deux questions suffisent pour orienter le choix.">
        <FigChoix />
      </Figure>
      <P>Quelques situations types :</P>
      <UL>
        <li><strong>Équipe d’exploitation ou de support</strong> : Kanban, avec une limite de travail en cours.</li>
        <li><strong>Équipe produit de six à huit personnes</strong> : Scrum, avec un Product Owner identifié.</li>
        <li><strong>Un programme de huit équipes qui dépendent les unes des autres</strong> : un cadre de mise à l’échelle comme SAFe, à condition d’avoir le soutien de la direction.</li>
        <li><strong>Un projet avec une échéance réglementaire fixe</strong> : un mélange assumé, avec un plan de jalons et un pilotage agile en dessous.</li>
      </UL>
      <Callout tone="warn" title="Attention à la mode">
        Passer à SAFe « parce que tout le monde le fait » avec trois équipes est un excellent moyen de créer plus de réunions que de valeur. Commencez au plus simple.
      </Callout>

      <H2 id="melanger">Mélanger sans se perdre</H2>
      <P>Dans la vraie vie, on mélange presque toujours : une équipe Scrum qui utilise un tableau Kanban, un programme coordonné par un cadre d’échelle, un chef de projet qui garde un plan de jalons pour rassurer la direction. Ce n’est pas un défaut, à deux conditions :</P>
      <UL ordered>
        <li><strong>Savoir pourquoi</strong> : chaque pratique doit répondre à un problème précis (visibilité, rythme, coordination).</li>
        <li><strong>Mesurer</strong> : délai de livraison, satisfaction des utilisateurs, prévisibilité. Si rien ne s’améliore après quelques mois, on ajuste.</li>
      </UL>
      <P>Et si vous ne deviez retenir qu’un geste : limitez ce qui est en cours et livrez tôt. C’est la base commune à tous ces cadres.</P>
    </>
  )
}

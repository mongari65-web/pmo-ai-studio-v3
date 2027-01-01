import { H2, P, UL, Callout, Figure, KeyPoints, Prompt } from "@/components/blog/ArticleKit"

export const toc = [
  "Pourquoi cadrer avant de planifier",
  "Les 8 questions de la fiche de cadrage",
  "Un exemple complet",
  "Ce qui n’est pas encore décidé",
  "Les pièges classiques",
  "Se faire aider par l’IA",
]

const T = { fill: "var(--text-1)" } as const
const T3 = { fill: "var(--text-3)" } as const
const F = "system-ui, sans-serif"

function FigFiche() {
  const cases = [
    ["1 Contexte", "#2c7aeb"], ["2 Objectifs", "#24a476"], ["3 Périmètre", "#7b5eff"], ["4 Livrables", "#f4bc34"],
    ["5 Parties prenantes", "#de3a42"], ["6 Jalons et budget", "#2c7aeb"], ["7 Risques", "#24a476"], ["8 Succès", "#7b5eff"],
  ]
  return (
    <svg viewBox="0 0 600 250" style={{ width: "100%", height: "auto", fontFamily: F }}>
      <rect x="10" y="8" width="580" height="234" rx="14" fill="none" stroke="#8892a6" strokeWidth="2" strokeDasharray="6 5" />
      <text x="300" y="34" fontSize="15" fontWeight="800" textAnchor="middle" style={T}>Une page, huit cases</text>
      {cases.map(([t, c], i) => {
        const x = 28 + (i % 4) * 140, y = 52 + Math.floor(i / 4) * 92
        return (
          <g key={t}>
            <rect x={x} y={y} width="126" height="78" rx="10" fill={c} opacity="0.92" />
            <text x={x + 63} y={y + 45} fontSize="13.5" fontWeight="800" fill={c === "#f4bc34" ? "#0e265c" : "#fff"} textAnchor="middle">{t}</text>
          </g>
        )
      })}
      <text x="300" y="234" fontSize="12.5" textAnchor="middle" style={T3}>Si ça ne tient pas sur une page, c’est que ce n’est pas encore clair.</text>
    </svg>
  )
}

export function Content() {
  return (
    <>
      <KeyPoints items={[
        "Cadrer, c’est se mettre d’accord sur le quoi et le pourquoi avant de parler du comment.",
        "Une fiche de cadrage d’une page suffit : contexte, objectifs, périmètre, livrables, parties prenantes, jalons, risques, critères de succès.",
        "Le plus utile est souvent la liste de ce qui n’est pas encore décidé.",
        "Un mauvais cadrage coûte cher : il se paie en changements de périmètre pendant tout le projet.",
      ]} />

      <H2 id="pourquoi">Pourquoi cadrer avant de planifier</H2>
      <P>Le réflexe de beaucoup d’équipes : ouvrir un outil de planning le jour du lancement et commencer à aligner des tâches. Le problème, c’est qu’un planning ne corrige pas un projet mal compris. Il le détaille, très précisément, dans la mauvaise direction.</P>
      <P>Le cadrage sert à répondre à quelques questions simples, mais que personne ne pose : <strong>pourquoi ce projet, pour qui, jusqu’où, et à quoi verra-t-on qu’il a réussi ?</strong> Quand les réponses sont écrites, validées par le sponsor et partagées, la moitié des conflits futurs disparaît avant même d’exister.</P>
      <Figure alt="Une page découpée en huit cases numérotées : contexte, objectifs, périmètre, livrables, parties prenantes, jalons et budget, risques, critères de succès" caption="La fiche de cadrage tient sur une page : huit cases, pas plus.">
        <FigFiche />
      </Figure>

      <H2 id="questions">Les 8 questions de la fiche de cadrage</H2>
      <P><strong>1. Contexte.</strong> Quel problème ou quelle opportunité déclenche le projet ? Deux ou trois phrases, sans jargon. Si votre directeur général ne comprend pas, réécrivez.</P>
      <P><strong>2. Objectifs.</strong> Que voulons-nous obtenir, de façon mesurable ? Évitez « améliorer le suivi » et préférez « réduire de 5 jours à 1 jour le délai de production du reporting mensuel d’ici septembre ». Un objectif sans chiffre ni échéance n’est qu’une intention.</P>
      <P><strong>3. Périmètre.</strong> Ce qui est dedans, et surtout ce qui est dehors. Écrire noir sur blanc ce qui est exclu évite la moitié des demandes de dernière minute.</P>
      <P><strong>4. Livrables.</strong> Les résultats concrets que l’on pourra montrer : un outil, un document, une formation, une application migrée.</P>
      <P><strong>5. Parties prenantes.</strong> Qui décide, qui travaille, qui est impacté, qui doit simplement être informé. Un nom par rôle, pas un service.</P>
      <P><strong>6. Jalons et budget.</strong> Les grandes dates et une fourchette de coût (basse et haute), pas un chiffre unique prétendument exact.</P>
      <P><strong>7. Risques.</strong> Les trois à cinq principaux, avec une première parade. C’est le meilleur moment pour en parler : personne n’a encore de raison de les cacher.</P>
      <P><strong>8. Critères de succès.</strong> Comment saura-t-on, dans un an, que le projet a réussi ? C’est la case qui transforme le cadrage en contrat moral.</P>

      <H2 id="exemple">Un exemple complet</H2>
      <P>Imaginons un projet de refonte d’un portail interne (cas illustratif).</P>
      <UL>
        <li><strong>Contexte</strong> : le portail actuel est lent, peu utilisé, et les équipes recréent des tableaux dans des fichiers à côté.</li>
        <li><strong>Objectif</strong> : 70 % des demandes internes saisies via le portail d’ici 6 mois, contre 25 % aujourd’hui.</li>
        <li><strong>Périmètre</strong> : dedans, les demandes de matériel et d’accès ; dehors, l’intégration avec la paie et la refonte du site externe.</li>
        <li><strong>Livrables</strong> : nouvelle interface, guide utilisateur, formation de 30 référents.</li>
        <li><strong>Parties prenantes</strong> : un sponsor (directeur des opérations), un responsable métier, une équipe technique de 4 personnes.</li>
        <li><strong>Jalons et budget</strong> : maquettes validées en mars, version pilote en mai, déploiement en juillet ; entre 80 et 120 k€.</li>
        <li><strong>Risques</strong> : disponibilité des référents métier, dette technique de l’existant, résistance au changement.</li>
        <li><strong>Succès</strong> : taux d’usage à 70 %, satisfaction supérieure à 4/5, zéro fichier parallèle pour les demandes du périmètre.</li>
      </UL>

      <H2 id="non-decide">Ce qui n’est pas encore décidé</H2>
      <Callout tone="tip" title="La case que personne ne prévoit">
        Ajoutez en bas de page une rubrique « À trancher ». Par exemple : « Qui finance la formation ? » ou « Le périmètre inclut-il les filiales ? ». Mieux vaut une question écrite qu’une hypothèse silencieuse qui explose au milieu du projet.
      </Callout>
      <P>Cette liste a un autre avantage : elle donne au sponsor des décisions concrètes à prendre, avec une échéance. Le cadrage devient un outil d’action, et non un document qu’on range.</P>

      <H2 id="pieges">Les pièges classiques</H2>
      <UL>
        <li><strong>Le cadrage fleuve</strong> : 40 pages que personne ne lit. Une page, puis des annexes si besoin.</li>
        <li><strong>Les objectifs flous</strong> : « moderniser », « améliorer », « fluidifier ». Remplacez par un chiffre et une date.</li>
        <li><strong>Le périmètre implicite</strong> : ce qui va de soi pour vous ne va pas de soi pour les autres.</li>
        <li><strong>Le sponsor absent</strong> : une fiche non validée par celui qui décide ne vaut rien.</li>
        <li><strong>Le cadrage figé</strong> : il n’est pas gravé dans le marbre, mais toute modification passe par une décision explicite.</li>
      </UL>

      <H2 id="ia">Se faire aider par l’IA</H2>
      <P>Pour démarrer, vous pouvez demander à une IA de poser les questions à votre place. Anonymisez vos informations avant de les coller.</P>
      <Prompt title="Prompt : fiche de cadrage">{`Tu es un chef de projet expérimenté. Je vais te décrire un projet en vrac (informations anonymisées) :

[colle ici ta description]

Rédige une fiche de cadrage d'une page avec : contexte, objectifs mesurables, périmètre (dedans / dehors), livrables, parties prenantes (par rôle), jalons, fourchette de budget, 3 à 5 risques, critères de succès.
Termine par une rubrique "À trancher" listant ce qui manque. N'invente aucune information : écris "à préciser".`}</Prompt>
      <P>Relisez, corrigez, puis faites valider par votre sponsor. C’est cette validation, plus que le document lui-même, qui sécurise votre projet.</P>
    </>
  )
}

import { H2, P, UL, Callout, Figure, KeyPoints } from "@/components/blog/ArticleKit"

export const toc = [
  "Le piège des trois pourcentages",
  "Le budget : le BAC",
  "Trois valeurs : PV, EV, AC",
  "Écarts et indices : CV, SV, CPI, SPI",
  "Un vrai projet : ArtiZen",
  "Suivre semaine par semaine",
  "Lire la tendance",
  "Les prévisions : EAC, ETC, VAC, TCPI",
  "À retenir et à essayer",
]

const BLUE = "#2c7aeb"
const GREEN = "#24a476"
const RED = "#de3a42"
const VIO = "#7b5eff"
const F = "system-ui, sans-serif"
const T = { fill: "var(--text-1)" } as const
const T3 = { fill: "var(--text-3)" } as const

type Serie = { pts: [number, number][]; color: string; label: string; dash?: boolean }

function Chart({ series, xmax, ymax, xlabel, unit, vline, refline }: { series: Serie[]; xmax: number; ymax: number; xlabel: string; unit: string; vline?: number; refline?: { y: number; label: string } }) {
  const W = 600, H = 280, L = 48, R = 20, Tp = 22, B = 56
  const X = (x: number) => L + (x / xmax) * (W - L - R)
  const Y = (y: number) => H - B - (y / ymax) * (H - B - Tp)
  const yt = [0, 0.25, 0.5, 0.75, 1].map(k => Math.round(k * ymax * 10) / 10)
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", height: "auto", fontFamily: F }}>
      {yt.map(v => (
        <g key={v}>
          <line x1={L} x2={W - R} y1={Y(v)} y2={Y(v)} stroke="#8892a6" strokeOpacity="0.25" />
          <text x={L - 8} y={Y(v) + 4} fontSize="11" textAnchor="end" style={T3}>{v}</text>
        </g>
      ))}
      <text x={L} y={12} fontSize="11" fontWeight="700" style={T3}>{unit}</text>
      <line x1={L} x2={L} y1={Tp} y2={H - B} stroke="#8892a6" />
      <line x1={L} x2={W - R} y1={H - B} y2={H - B} stroke="#8892a6" />
      {Array.from({ length: xmax + 1 }, (_, i) => (
        <text key={i} x={X(i)} y={H - B + 16} fontSize="11" textAnchor="middle" style={T3}>{i}</text>
      ))}
      <text x={(L + W - R) / 2} y={H - B + 34} fontSize="12" textAnchor="middle" style={T3}>{xlabel}</text>
      {refline && (
        <g>
          <line x1={L} x2={W - R} y1={Y(refline.y)} y2={Y(refline.y)} stroke="#8892a6" strokeDasharray="5 4" />
          <text x={W - R - 4} y={Y(refline.y) - 5} fontSize="11" fontWeight="700" textAnchor="end" style={T3}>{refline.label}</text>
        </g>
      )}
      {vline !== undefined && <line x1={X(vline)} x2={X(vline)} y1={Tp} y2={H - B} stroke="#8892a6" strokeWidth="1.5" />}
      {series.map(s => (
        <g key={s.label}>
          <polyline fill="none" stroke={s.color} strokeWidth="3.5" strokeLinejoin="round" strokeDasharray={s.dash ? "7 5" : undefined} points={s.pts.map(([x, y]) => `${X(x)},${Y(y)}`).join(" ")} />
          <circle cx={X(s.pts[s.pts.length - 1][0])} cy={Y(s.pts[s.pts.length - 1][1])} r="5" fill={s.color} />
        </g>
      ))}
      {series.map((s, i) => (
        <g key={s.label + "l"}>
          <line x1={L + 20 + i * 150} x2={L + 46 + i * 150} y1={H - 8} y2={H - 8} stroke={s.color} strokeWidth="4" />
          <text x={L + 52 + i * 150} y={H - 4} fontSize="12" fontWeight="700" fill={s.color}>{s.label}</text>
        </g>
      ))}
    </svg>
  )
}

function FigPiece() {
  const items: [string, boolean][] = [["Plafond", true], ["Mur 1", true], ["Mur 2", false], ["Mur 3", false], ["Mur 4", false]]
  return (
    <svg viewBox="0 0 600 190" style={{ width: "100%", height: "auto", fontFamily: F }}>
      <text x="300" y="26" fontSize="15" fontWeight="800" textAnchor="middle" style={T}>Fin du jour 3 : 2 surfaces sur 5 terminées</text>
      {items.map(([n, done], i) => (
        <g key={n}>
          <rect x={20 + i * 113} y="50" width="100" height="70" rx="10" fill={done ? GREEN : "none"} stroke={done ? GREEN : "#8892a6"} strokeWidth="2.5" />
          <text x={70 + i * 113} y="90" fontSize="14" fontWeight="800" textAnchor="middle" fill={done ? "#fff" : "currentColor"} style={done ? undefined : T}>{n}</text>
          <text x={70 + i * 113} y="108" fontSize="11" textAnchor="middle" fill={done ? "#fff" : "currentColor"} style={done ? undefined : T3}>{done ? "terminé" : "à peindre"}</text>
        </g>
      ))}
      {[["50 %", "du budget dépensé", RED], ["60 %", "du délai écoulé", "#f4bc34"], ["40 %", "du travail terminé", GREEN]].map(([v, l, c], i) => (
        <g key={l}>
          <text x={105 + i * 195} y="152" fontSize="26" fontWeight="800" textAnchor="middle" fill={c}>{v}</text>
          <text x={105 + i * 195} y="174" fontSize="12" textAnchor="middle" style={T3}>{l}</text>
        </g>
      ))}
    </svg>
  )
}

const PV = [0, 5, 12, 20, 30, 42, 55, 68, 80, 92, 100]
const EV = [0, 5, 12, 17, 25, 35, 48]
const AC = [0, 5.5, 13, 22, 32, 46, 60]
const cpi = [0.91, 0.92, 0.77, 0.78, 0.76, 0.8]
const spi = [1, 1, 0.85, 0.83, 0.83, 0.87]
const toPts = (a: number[]): [number, number][] => a.map((v, i) => [i, v])
const LOTS: [string, number][] = [
  ["Cadrage et spécifications", 5], ["Maquettes UX/UI", 7], ["Architecture technique", 8], ["Développement front (lot 1)", 10],
  ["Développement back (lot 1)", 12], ["Développement front et back (lot 2)", 13], ["Intégration du paiement", 13],
  ["Tests fonctionnels", 12], ["Recette et corrections", 12], ["Mise en production", 8],
]

const TH = { padding: "8px 12px", textAlign: "left" as const, fontSize: 13, borderBottom: "2px solid var(--border)", color: "var(--text-3)" }
const TD = { padding: "8px 12px", fontSize: 14, borderBottom: "1px solid var(--border)", color: "var(--text-2)" }

export function Content() {
  return (
    <>
      <KeyPoints items={[
        "L’EVM réconcilie trois pourcentages qui racontent des histoires différentes : budget dépensé, délai écoulé, travail terminé.",
        "Trois valeurs suffisent : PV (prévu), EV (fait), AC (dépensé). Tout le reste en découle.",
        "CPI = EV / AC et SPI = EV / PV : sous 1, c’est un signal d’alerte.",
        "L’EVM n’est pas une photo, c’est un film : la tendance compte plus qu’un indice isolé.",
        "EAC = BAC / CPI donne le coût final probable, bien avant la fin du projet.",
      ]} />

      <H2 id="piege">Le piège des trois pourcentages</H2>
      <P>Une pièce en forme de cube : quatre murs et un plafond, soit cinq surfaces à peindre. Cinq jours, cinq mille euros. Le soir du troisième jour, deux surfaces sont terminées et vous avez dépensé 2 500 €. Un voisin passe la tête : « Alors, ça avance ? »</P>
      <Figure alt="Cinq surfaces dont deux terminées, et trois pourcentages : 50 % du budget dépensé, 60 % du délai écoulé, 40 % du travail terminé" caption="Trois pourcentages, trois histoires différentes. Lequel croire ?">
        <FigPiece />
      </Figure>
      <P>Vous hésitez, et c’est normal : la moitié du budget est partie, trois jours sur cinq sont écoulés, mais seulement deux surfaces sur cinq sont peintes. L’EVM (gestion de la valeur acquise) les réconcilie en un seul chiffre et répond aux deux questions d’un sponsor : <strong>combien cela va coûter au final, et quand cela va vraiment finir</strong>.</P>

      <H2 id="bac">Le budget : le BAC</H2>
      <P>Cinq surfaces à 1 000 € chacune : le budget total est de 5 000 €. On l’appelle le <strong>BAC</strong> (budget à l’achèvement), ce que vous avez le droit de dépenser pour livrer le projet.</P>
      <P>Dans un vrai projet, le BAC est la somme des lots de travail, plus une réserve pour aléas. La réserve de gestion reste hors BAC, entre les mains du sponsor. Le point clé : chaque euro du BAC est attaché à un travail précis, ce qui rend le suivi possible.</P>

      <H2 id="valeurs">Trois valeurs : PV, EV, AC</H2>
      <UL>
        <li><strong>PV</strong>, la valeur planifiée : ce qui devait être fait à cette date, en euros.</li>
        <li><strong>EV</strong>, la valeur acquise : ce qui a réellement été fait, valorisé au prix prévu.</li>
        <li><strong>AC</strong>, le coût réel : ce que vous avez réellement dépensé.</li>
      </UL>
      <P>Fin du jour 3 : le plan prévoyait trois surfaces (<strong>PV = 3 000 €</strong>), deux sont terminées (<strong>EV = 2 000 €</strong>) et vous avez dépensé <strong>AC = 2 500 €</strong>.</P>
      <Figure alt="Trois courbes cumulées sur cinq jours : PV en bleu, EV en vert, AC en rouge, relevées au jour 3" caption="La pièce à peindre : PV 3, EV 2, AC 2,5 (en milliers d’euros, cumul jour par jour).">
        <Chart xmax={5} ymax={5} xlabel="Jours" unit="k€" vline={3}
          series={[
            { pts: [[0, 0], [5, 5]], color: BLUE, label: "PV plan" },
            { pts: [[0, 0], [1, 1], [2, 1], [3, 2]], color: GREEN, label: "EV fait" },
            { pts: [[0, 0], [1, 0.9], [2, 1.5], [3, 2.5]], color: RED, label: "AC dépensé" },
          ]} />
      </Figure>
      <Callout tone="warn" title="Le piège classique">
        Comparer l’AC au PV (dépensé contre prévu) ne dit rien. Comparez l’EV au PV pour savoir si vous êtes en avance ou en retard, et l’EV à l’AC pour savoir si vous dépensez trop.
      </Callout>

      <H2 id="indices">Écarts et indices : CV, SV, CPI, SPI</H2>
      <div style={{ overflowX: "auto", margin: "16px 0 24px", border: "1px solid var(--border)", borderRadius: 10 }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead><tr><th style={TH}>Mesure</th><th style={TH}>Formule</th><th style={TH}>Pièce (jour 3)</th><th style={TH}>Lecture</th></tr></thead>
          <tbody>
            {[
              ["CV, écart de coût", "EV − AC", "−500 €", "On dépense plus que la valeur produite"],
              ["SV, écart de délai", "EV − PV", "−1 000 €", "On est en retard"],
              ["CPI, indice de coût", "EV / AC", "0,80", "1 € dépensé produit 0,80 € de travail"],
              ["SPI, indice de délai", "EV / PV", "0,67", "On avance aux deux tiers du rythme prévu"],
            ].map(r => (
              <tr key={r[0]}>{r.map((c, i) => <td key={i} style={{ ...TD, fontWeight: i === 0 ? 700 : 400 }}>{c}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
      <Callout tone="tip" title="Règle d’or">Sous 1, un indice est un signal d’alerte. À 1, vous êtes pile dans le plan. Au-dessus de 1, vous faites mieux que prévu.</Callout>

      <H2 id="artizen">Un vrai projet : ArtiZen</H2>
      <P>Passons à un cas plus réaliste : la refonte d’un site e-commerce, ArtiZen. <strong>100 000 €, 10 semaines, 10 lots de travail.</strong> Exemple illustratif, à adapter à votre contexte.</P>
      <div style={{ overflowX: "auto", margin: "16px 0 24px", border: "1px solid var(--border)", borderRadius: 10 }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead><tr><th style={TH}>Lot</th><th style={{ ...TH, textAlign: "right" }}>Budget</th><th style={{ ...TH, textAlign: "right" }}>% du BAC</th></tr></thead>
          <tbody>
            {LOTS.map(([n, k], i) => (
              <tr key={n}><td style={TD}>{i + 1}. {n}</td><td style={{ ...TD, textAlign: "right" }}>{k} 000 €</td><td style={{ ...TD, textAlign: "right" }}>{k} %</td></tr>
            ))}
            <tr><td style={{ ...TD, fontWeight: 800 }}>BAC</td><td style={{ ...TD, textAlign: "right", fontWeight: 800 }}>100 000 €</td><td style={{ ...TD, textAlign: "right", fontWeight: 800 }}>100 %</td></tr>
          </tbody>
        </table>
      </div>
      <Callout tone="warn" title="Le PV ne vient jamais d’une impression">
        « On devrait être à peu près à la moitié » n’est pas un PV. Le PV vient toujours du découpage : le cadrage, 5 000 €, terminé fin de semaine 1. Un lot trop gros, impossible à mesurer, et toute la courbe devient fausse.
      </Callout>

      <H2 id="semaine">Suivre semaine par semaine</H2>
      <P>Le suivi repose sur trois tableaux cumulés (en milliers d’euros). Le PV est rempli une fois avec le plan. Chaque vendredi, vous valorisez l’EV (ce qui est réellement terminé, lot par lot, règle du « terminé ou pas terminé ») et l’AC (factures et temps passé, sans rien oublier).</P>
      <div style={{ overflowX: "auto", margin: "16px 0 24px", border: "1px solid var(--border)", borderRadius: 10 }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead><tr><th style={TH}>Semaine</th><th style={{ ...TH, color: BLUE }}>PV cumulé</th><th style={{ ...TH, color: GREEN }}>EV cumulé</th><th style={{ ...TH, color: RED }}>AC cumulé</th></tr></thead>
          <tbody>
            {PV.map((p, i) => i === 0 ? null : (
              <tr key={i} style={i === 6 ? { background: "rgba(123,94,255,0.10)" } : undefined}>
                <td style={TD}>S{i}</td><td style={TD}>{p}</td><td style={TD}>{i <= 6 ? EV[i] : ""}</td><td style={TD}>{i <= 6 ? String(AC[i]).replace(".", ",") : ""}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Callout tone="info" title="Valeurs illustratives">Les chiffres de la semaine 6 (PV 55, EV 48, AC 60) servent de fil rouge. Les valeurs des semaines 1 à 5 sont construites pour l’exemple.</Callout>
      <Figure alt="Courbes en S du projet ArtiZen : PV, EV et AC cumulés jusqu’à la semaine 6, avec le PV prévu jusqu’à la semaine 10" caption="Les trois courbes se dessinent en même temps. Dès la semaine 3, le travail fait décroche et l’argent dépensé prend de l’avance.">
        <Chart xmax={10} ymax={100} xlabel="Semaines" unit="k€" vline={6} refline={{ y: 100, label: "BAC 100" }}
          series={[
            { pts: toPts(PV), color: BLUE, label: "PV plan" },
            { pts: toPts(EV), color: GREEN, label: "EV fait" },
            { pts: toPts(AC), color: RED, label: "AC dépensé" },
          ]} />
      </Figure>

      <H2 id="tendance">Lire la tendance</H2>
      <P>À la fin de la semaine 6 : PV 55 k€, EV 48 k€, AC 60 k€. Donc <strong>CV = −12 000 €</strong>, <strong>SV = −7 000 €</strong>, <strong>CPI = 0,80</strong> et <strong>SPI = 0,87</strong>.</P>
      <P>Mais le plus important est la tendance : CPI et SPI sont autour de 1 les deux premières semaines, puis décrochent en semaine 3.</P>
      <Figure alt="Courbes du CPI et du SPI semaine par semaine, autour de 1 puis en baisse à partir de la semaine 3" caption="Un indice qui baisse lentement vaut plus qu’un indice parfait calculé une seule fois.">
        <Chart xmax={6} ymax={1.2} xlabel="Semaines" unit="indice" refline={{ y: 1, label: "1 = dans le plan" }}
          series={[
            { pts: spi.map((v, i) => [i + 1, v] as [number, number]), color: VIO, label: "SPI" },
            { pts: cpi.map((v, i) => [i + 1, v] as [number, number]), color: RED, label: "CPI" },
          ]} />
      </Figure>
      <P>L’EVM n’est pas une photo, c’est un film.</P>

      <H2 id="previsions">Les prévisions : EAC, ETC, VAC, TCPI</H2>
      <div style={{ overflowX: "auto", margin: "16px 0 24px", border: "1px solid var(--border)", borderRadius: 10 }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead><tr><th style={TH}>Prévision</th><th style={TH}>Formule</th><th style={TH}>ArtiZen, semaine 6</th></tr></thead>
          <tbody>
            {[
              ["EAC, coût final", "BAC / CPI", "100 000 / 0,80 = 125 000 €"],
              ["ETC, reste à dépenser", "EAC − AC", "125 000 − 60 000 = 65 000 €"],
              ["VAC, écart final", "BAC − EAC", "−25 000 €"],
              ["Durée probable", "durée / SPI", "10 / 0,87 ≈ 11,5 semaines"],
              ["TCPI", "(BAC − EV) / (BAC − AC)", "52 / 40 = 1,30"],
            ].map(r => (
              <tr key={r[0]}>{r.map((c, i) => <td key={i} style={{ ...TD, fontWeight: i === 0 ? 700 : 400 }}>{c}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
      <P>Le CPI regarde dans le rétroviseur (ce qui s’est passé), le TCPI regarde par le pare-brise (ce qu’il faudrait faire pour tenir le budget). Ici, il faudrait travailler 30 % plus efficacement jusqu’à la fin : rarement réaliste. Et vous le savez <strong>à la semaine 6, pas à la semaine 10</strong>.</P>
      <Callout tone="tip" title="Les deux réponses pour le sponsor">Coût final probable : 125 000 €. Fin probable : environ 11,5 semaines au lieu de 10.</Callout>

      <H2 id="retenir">À retenir et à essayer</H2>
      <UL>
        <li><strong>3 valeurs</strong> : PV, EV, AC.</li>
        <li><strong>2 indices</strong> : CPI et SPI.</li>
        <li><strong>4 prévisions</strong> : EAC, ETC, VAC, TCPI.</li>
        <li><strong>2 réponses</strong> : le coût final et la date de fin.</li>
      </UL>
      <P><strong>Votre défi de la semaine :</strong> prenez un projet en cours, calculez son CPI et son SPI, et regardez s’ils sont au-dessus ou en dessous de 1. Dites-le en commentaire de la vidéo.</P>
    </>
  )
}

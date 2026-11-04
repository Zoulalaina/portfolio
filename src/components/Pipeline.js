import React from "react";

// Schéma animé : fichiers sources → Python → Databricks → livrables,
// le tout ordonnancé par Dollar Universe.
const noeuds = [
  { id: "src1", x: 20, y: 52, w: 128, label: "Fichiers sources", sub: "CSV, plats" },
  { id: "src2", x: 20, y: 172, w: 128, label: "Core banking", sub: "T24, jBase" },
  { id: "py", x: 198, y: 112, w: 112, label: "Python", sub: "ingestion" },
  { id: "dbx", x: 356, y: 112, w: 124, label: "Databricks", sub: "transformation" },
  { id: "out1", x: 530, y: 52, w: 120, label: "Rapports", sub: "automatisés" },
  { id: "out2", x: 530, y: 172, w: 120, label: "Fichiers", sub: "de sortie" },
];

const chemins = [
  "M148 78 C 175 78, 172 138, 198 138",
  "M148 198 C 175 198, 172 138, 198 138",
  "M310 138 L 356 138",
  "M480 138 C 505 138, 504 78, 530 78",
  "M480 138 C 505 138, 504 198, 530 198",
];

const Pipeline = () => (
  <svg className="pipeline" viewBox="0 0 670 330" role="img"
       aria-label="Schéma d'un pipeline de données : fichiers sources et core banking, ingestion Python, transformation Databricks, puis rapports et fichiers de sortie, ordonnancés par Dollar Universe">
    {/* Liaisons d'ordonnancement */}
    {[84, 254, 418, 590].map((x) => (
      <line key={x} x1={x} y1={x === 254 || x === 418 ? 164 : 224} x2={x} y2="262" className="pl-sched" />
    ))}
    <rect x="20" y="262" width="630" height="44" rx="12" className="pl-orch" />
    <text x="335" y="289" textAnchor="middle" className="pl-orch-txt">Dollar Universe : ordonnancement et supervision des jobs</text>

    {chemins.map((d, i) => (
      <path key={i} id={`pl-${i}`} d={d} className="pl-path" />
    ))}

    {noeuds.map((n) => (
      <g key={n.id}>
        <rect x={n.x} y={n.y} width={n.w} height="52" rx="12" className={n.id === "dbx" ? "pl-node pl-node--key" : "pl-node"} />
        <text x={n.x + 16} y={n.y + 23} className="pl-label">{n.label}</text>
        <text x={n.x + 16} y={n.y + 40} className="pl-sub">{n.sub}</text>
      </g>
    ))}

    {chemins.map((_, i) => (
      [0, 1].map((k) => (
        <circle key={`${i}-${k}`} r="4" className="pl-dot">
          <animateMotion dur="2.6s" begin={`${(i < 2 ? 0 : i < 3 ? 0.9 : 1.6) + k * 1.3}s`} repeatCount="indefinite">
            <mpath href={`#pl-${i}`} />
          </animateMotion>
        </circle>
      ))
    ))}
  </svg>
);

export default Pipeline;

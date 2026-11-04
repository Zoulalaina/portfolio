import React from "react";
import {FaGitAlt, FaJava, FaDatabase, FaClock} from 'react-icons/fa';
import {SiPython, SiDatabricks, SiDocker, SiLinux, SiPostgresql, SiMysql} from 'react-icons/si';
import {VscAzure} from 'react-icons/vsc';

const competences = [
    { nom: "Python", icone: <SiPython className="mb-2"/> },
    { nom: "SQL", icone: <FaDatabase className="mb-2"/> },
    { nom: "Azure Databricks", icone: <SiDatabricks className="mb-2"/> },
    { nom: "Azure Data Factory", icone: <VscAzure className="mb-2"/> },
    { nom: "Azure Blob Storage", icone: <VscAzure className="mb-2"/> },
    { nom: "Dollar Universe (batch)", icone: <FaClock className="mb-2"/> },
    { nom: "PostgreSQL", icone: <SiPostgresql className="mb-2"/> },
    { nom: "MySQL", icone: <SiMysql className="mb-2"/> },
    { nom: "Java", icone: <FaJava className="mb-2"/> },
    { nom: "Docker", icone: <SiDocker className="mb-2"/> },
    { nom: "Linux", icone: <SiLinux className="mb-2"/> },
    { nom: "Git", icone: <FaGitAlt className="mb-2"/> },
];

const experiences = [
    {
        poste: "Data Engineer / Consultant IT – MCB",
        periode: "03/2026 – Aujourd'hui",
        taches: [
            "Développer et maintenir des pipelines de données sur Azure Databricks.",
            "Migrer des rapports manuels VBA vers des flux automatisés en Python, ordonnancés sous Dollar Universe.",
            "Préparer, exécuter et ordonnancer les traitements batch ; contrôler les jobs et la conformité des fichiers de sortie.",
            "Adapter les scripts d'ingestion et de transformation Python aux évolutions des formats de fichiers sources.",
            "Superviser les flux, analyser les logs / spools en cas d'échec et corriger les anomalies.",
            "Escalader les incidents non résolus au Tech Lead et contribuer au suivi des actions correctives.",
        ],
    },
    {
        poste: "Stage : Développeur FullStack – MESUPRES Tsimbazaza",
        periode: "12/02/2024 – 12/07/2024",
        taches: [
            "Conception et création d'une application Web.",
            "Analyse et visualisation de données.",
        ],
    },
];

const formations = [
    "Attestation en Data Science – 2025 – Orange Digital Center",
    "Formation Java – 2026 – Mauritius Commercial Bank",
    "Formation Temenos T24 – 2026 – Mauritius Commercial Bank",
    "Licence en Informatique, Risques et Décisions – 2021–2024 – ESMIA Mahamasina",
];

const Apropos = () =>{
    return(
        <section className="py-5">
            <div className="container">
                <h2 className="mb-4">A propos de moi</h2>
                <div className="row">
                    <div className="col-md-6">
                    <p>Originaire de Madagascar, j'ai toujours été passionné par l'informatique et les données. Après une licence en Informatique et une formation en Data Science, je travaille aujourd'hui comme Data Engineer en environnement bancaire : je conçois et automatise des pipelines de données, j'ordonnance les traitements batch et je veille à la fiabilité des flux critiques.</p>
                </div>
                <div className="col-md-6">
                    <p>En dehors du travail, j'aime la musique, la guitare et le basket-ball. Je suis convaincu que l'équilibre entre vie professionnelle et vie personnelle est essentiel pour s'épanouir.</p>
                </div>
                </div>
            </div>

            <div className="container my-5">
                <h2 className="mb-4">Expériences</h2>
                {experiences.map((exp) => (
                    <div className="card mb-4" key={exp.poste}>
                        <div className="card-body">
                            <h5 className="card-title mb-1">{exp.poste}</h5>
                            <p className="text-secondary mb-2">{exp.periode}</p>
                            <ul className="mb-0">
                                {exp.taches.map((t) => <li key={t}>{t}</li>)}
                            </ul>
                        </div>
                    </div>
                ))}
            </div>

            <div className="container my-5">
                <h2>Mes compétences</h2>
                <div className="row">
                    {competences.map((c) => (
                        <div className="col-md-4 mb-4" key={c.nom}>
                            <div className="card">
                                <div className="card-body text-center">
                                {c.icone}
                                <h5 className="card-title">{c.nom}</h5>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="container my-5">
                <h2 className="mb-4">Formations</h2>
                <ul>
                    {formations.map((f) => <li key={f}>{f}</li>)}
                </ul>
            </div>
        </section>
    );
}
export default Apropos

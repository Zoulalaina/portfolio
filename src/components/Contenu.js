import React from "react";
import { Link } from "react-router-dom";
import sary from '../assets/sary2.JPG';
import cv from '../assets/Lalaina.pdf';
import { FaLinkedin, FaEnvelope, FaGithub } from "react-icons/fa";
const Contenu=()=>{
    return(
        <section className="py-5" style={{background: '#f1f1f1'}}>
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-md-4">
                        <img src={sary} alt="ANDRIANARISOA Zo Lalaina" className="img-fluid rounded-circle md-4 animate__animated animate__fadeInLeft"></img>
                        </div>
                        <div className="col-md-6">
                            <h1 className="md-4 animate__animated animate__fadeInRigth">
                                Bonjour, je suis ANDRIANARISOA Zo Lalaina
                            </h1>
                            <h4 className="text-secondary mb-3">Data Engineer – pipelines &amp; automatisation</h4>
                            <p className="lead md-4">Data Engineer en environnement bancaire, je conçois, automatise et supervise des pipelines de données fiables avec Python, Databricks et Azure Data Factory. J'ordonnance les traitements batch, fiabilise les flux critiques et garantis la qualité des données livrées.</p>
                            <div className="d-flex align-items-center mb-4">
                                <i className="bi bi-code-square fs-3 me-3">

                                </i>
                                <h3 className="mb-0">Compétences techniques</h3>

                            </div>
                            <ul className="list-unistyled">
                                <li>Data Engineering : pipelines ETL / ELT, Azure Databricks, Azure Data Factory, Azure Blob Storage</li>
                                <li>Python (pandas, numpy), SQL, Java</li>
                                <li>Orchestration batch avec Dollar Universe : ordonnancement, monitoring, analyse de logs</li>
                                <li>Bases de données : PostgreSQL, MySQL, jBase</li>
                                <li>Core banking : Temenos T24 (TAFJ / TAFC)</li>
                                <li>Git, Docker, Linux, SFTP</li>
                            </ul>
                            <div className="fs-4 mb-3">
                                <a href="https://www.linkedin.com/in/lalaina-andrianarisoa-b9485a2b4" target="_blank" rel="noreferrer" className="text-dark me-3" aria-label="LinkedIn"><FaLinkedin/></a>
                                <a href="https://github.com/Zoulalaina" target="_blank" rel="noreferrer" className="text-dark me-3" aria-label="GitHub"><FaGithub/></a>
                                <a href="mailto:andrianarisoalalaina046@gmail.com" className="text-dark" aria-label="Email"><FaEnvelope/></a>
                            </div>

                            <Link className="btn btn-primary" to= "/contact">Contactez-moi</Link> <Link className="btn btn-primary" to= "/cv">Voir CV</Link> <a className="btn btn-outline-primary" href={cv} download="CV_Data_Engineer_ANDRIANARISOA_Zo_Lalaina.pdf">Télécharger le CV</a>

                    </div>
                </div>
            </div>

        </section>
    );
}
export default Contenu

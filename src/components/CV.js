import React from "react";
import { FaDownload } from "react-icons/fa";
import cv from '../assets/Lalaina.pdf';

const Cv = () => (
  <section className="section cvpage">
    <div className="wrap">
      <div className="cvpage__head">
        <h2>Curriculum vitæ</h2>
        <a className="btn" href={cv} download="CV_Data_Engineer_ANDRIANARISOA_Zo_Lalaina.pdf">
          <FaDownload aria-hidden="true" /> Télécharger le PDF
        </a>
      </div>
      <iframe src={cv} title="CV ANDRIANARISOA Zo Lalaina" className="cvpage__frame"></iframe>
    </div>
  </section>
);

export default Cv;

import './App.css';
import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Route, Routes, Link, useLocation } from 'react-router-dom';
import { FaLinkedin, FaGithub, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaDownload, FaBars, FaTimes, FaExternalLinkAlt } from 'react-icons/fa';
import Pipeline from './components/Pipeline';
import Cv from './components/CV';
import photo from './assets/photo.jpg';
import logo from './assets/IMG_6101.JPG';
import cvPdf from './assets/Lalaina.pdf';
import imgPortail from './assets/accueil.PNG';
import imgPortfolio from './assets/projet1.PNG';
import imgLemurfit from './assets/lemurfit.png';
import imgSosfiara from './assets/sosfiara.png';
import { profil, experiences, competences, autresOutils, formations, projets } from './data';

const images = { accueil: imgPortail, projet1: imgPortfolio, lemurfit: imgLemurfit, sosfiara: imgSosfiara };
const sections = [
  { id: 'experience', label: 'Expérience' },
  { id: 'competences', label: 'Compétences' },
  { id: 'projets', label: 'Projets' },
  { id: 'contact', label: 'Contact' },
];

function Nav() {
  const [ouvert, setOuvert] = useState(false);
  const [actif, setActif] = useState('');
  const [defile, setDefile] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setDefile(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActif(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((s) => { const el = document.getElementById(s.id); if (el) obs.observe(el); });
    return () => { window.removeEventListener('scroll', onScroll); obs.disconnect(); };
  }, [pathname]);

  const lien = (id) => (pathname === '/' ? `#${id}` : `/#${id}`);

  return (
    <header className={`nav ${defile ? 'nav--defile' : ''}`}>
      <div className="wrap nav__inner">
        <Link to="/" className="nav__brand" onClick={() => setOuvert(false)}>
          <img src={logo} alt="" /> <span>Zo Lalaina</span>
        </Link>
        <button className="nav__toggle" aria-expanded={ouvert} aria-controls="menu"
                aria-label={ouvert ? 'Fermer le menu' : 'Ouvrir le menu'} onClick={() => setOuvert(!ouvert)}>
          {ouvert ? <FaTimes /> : <FaBars />}
        </button>
        <nav id="menu" className={`nav__menu ${ouvert ? 'is-open' : ''}`}>
          {sections.map((s) => (
            <a key={s.id} href={lien(s.id)} className={actif === s.id && pathname === '/' ? 'is-active' : ''}
               onClick={() => setOuvert(false)}>{s.label}</a>
          ))}
          <Link to="/cv" className="btn btn--small" onClick={() => setOuvert(false)}>Voir le CV</Link>
        </nav>
      </div>
    </header>
  );
}

function Accueil() {
  return (
    <section className="hero">
      <div className="wrap hero__grid">
        <div className="hero__text">
          <div className="hero__id">
            <img src={photo} alt="ANDRIANARISOA Zo Lalaina" className="hero__photo" />
            <p className="hero__status"><span className="dot" aria-hidden="true"></span> En poste chez MCB, Antananarivo</p>
          </div>
          <h1>Zo Lalaina<br />Andrianarisoa</h1>
          <p className="hero__role">{profil.poste}</p>
          <p className="hero__pitch">{profil.accroche}</p>
          <div className="hero__actions">
            <a href="#contact" className="btn">Me contacter</a>
            <a href={cvPdf} download="CV_Data_Engineer_ANDRIANARISOA_Zo_Lalaina.pdf" className="btn btn--ghost">
              <FaDownload aria-hidden="true" /> Télécharger le CV
            </a>
          </div>
        </div>
        <div className="hero__visual">
          <Pipeline />
          <p className="hero__caption">Le type de flux que je construis et que je fais tourner chaque jour.</p>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="section">
      <div className="wrap">
        <h2>Expérience</h2>
        <ol className="timeline">
          {experiences.map((e) => (
            <li key={e.poste} className={`timeline__item ${e.actuel ? 'is-current' : ''}`}>
              <div className="timeline__meta">
                <p className="timeline__date">{e.periode}</p>
                <p className="timeline__org">{e.entreprise}</p>
              </div>
              <div className="timeline__body">
                <h3>{e.poste}</h3>
                <ul>{e.taches.map((t) => <li key={t}>{t}</li>)}</ul>
              </div>
            </li>
          ))}
        </ol>

        <h3 className="sub">Formations</h3>
        <ul className="formations">
          {formations.map((f) => (
            <li key={f.titre}>
              <span className="formations__annee">{f.annee}</span>
              <span><strong>{f.titre}</strong><br /><span className="muted">{f.lieu}</span></span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Competences() {
  return (
    <section id="competences" className="section section--tint">
      <div className="wrap">
        <h2>Compétences</h2>
        <p className="lead">Classées selon l'étape du pipeline où je les utilise.</p>
        <div className="stages">
          {competences.map((c, i) => (
            <article key={c.etape} className="stage">
              <p className="stage__num" aria-hidden="true">{i + 1}</p>
              <h3>{c.etape}</h3>
              <p className="muted">{c.description}</p>
              <ul className="tags">{c.outils.map((o) => <li key={o}>{o}</li>)}</ul>
            </article>
          ))}
        </div>
        <p className="also"><span className="muted">Également :</span> {autresOutils.join(', ')}.</p>
      </div>
    </section>
  );
}

function Projets() {
  return (
    <section id="projets" className="section">
      <div className="wrap">
        <h2>Projets</h2>
        <div className="projets">
          {projets.map((p) => (
            <article key={p.titre} className="projet">
              <div className="projet__img"><img src={images[p.image]} alt={`Capture d'écran : ${p.titre}`} loading="lazy" /></div>
              <h3>{p.titre}</h3>
              <p className="muted">{p.description}</p>
              <ul className="tags">{p.techno.map((t) => <li key={t}>{t}</li>)}</ul>
              {p.lien && (
                <a href={p.lien} target="_blank" rel="noreferrer" className="projet__lien">
                  {p.lien.replace(/^https?:\/\//, '')} <FaExternalLinkAlt aria-hidden="true" />
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ nom: '', email: '', message: '' });
  const maj = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const envoyer = (e) => {
    e.preventDefault();
    const sujet = encodeURIComponent(`Contact portfolio – ${form.nom}`);
    const corps = encodeURIComponent(`${form.message}\n\n${form.nom}\n${form.email}`);
    window.location.href = `mailto:${profil.email}?subject=${sujet}&body=${corps}`;
  };

  return (
    <section id="contact" className="section section--ink">
      <div className="wrap contact">
        <div>
          <h2>Travaillons ensemble</h2>
          <p className="lead">Un poste en data engineering, un pipeline à fiabiliser ou une question : écrivez-moi.</p>
          <ul className="contact__list">
            <li><FaEnvelope aria-hidden="true" /><a href={`mailto:${profil.email}`}>{profil.email}</a></li>
            <li><FaPhoneAlt aria-hidden="true" /><a href={`tel:${profil.telephone.replace(/\s/g, '')}`}>{profil.telephone}</a></li>
            <li><FaMapMarkerAlt aria-hidden="true" /><span>{profil.adresse}</span></li>
          </ul>
          <div className="socials">
            <a href={profil.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
            <a href={profil.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
          </div>
        </div>
        <form className="form" onSubmit={envoyer}>
          <label>Nom<input name="nom" required value={form.nom} onChange={maj} autoComplete="name" /></label>
          <label>Email<input name="email" type="email" required value={form.email} onChange={maj} autoComplete="email" /></label>
          <label>Message<textarea name="message" rows="5" required value={form.message} onChange={maj} /></label>
          <button type="submit" className="btn btn--light">Envoyer par email</button>
          <p className="form__note">Le bouton ouvre votre messagerie avec le message prêt à envoyer.</p>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <p>© 2026 ANDRIANARISOA Zo Lalaina, Data Engineer</p>
      </div>
    </footer>
  );
}

function PageAccueil() {
  const { hash } = useLocation();
  useEffect(() => {
    if (hash) { const el = document.getElementById(hash.slice(1)); if (el) el.scrollIntoView(); }
  }, [hash]);
  return (<><Accueil /><Experience /><Competences /><Projets /><Contact /></>);
}

function ScrollTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => { if (!hash) window.scrollTo(0, 0); }, [pathname, hash]);
  return null;
}

function App() {
  return (
    <Router>
      <ScrollTop />
      <Nav />
      <main>
        <Routes>
          <Route path="/" element={<PageAccueil />} />
          <Route path="/cv" element={<Cv />} />
          <Route path="/apropos" element={<PageAccueil />} />
          <Route path="/contact" element={<PageAccueil />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;

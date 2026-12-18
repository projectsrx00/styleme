import React from "react";
import { Link } from "react-router-dom";
import "./About.css";

const goals = [
  {
    icon: "🗂️",
    title: "Organiser",
    text: "Gardez tous vos vêtements au même endroit, avec leur photo, leur couleur et leur saison.",
  },
  {
    icon: "✨",
    title: "Composer",
    text: "Créez des tenues à partir de ce que vous possédez déjà, sans rien acheter de plus.",
  },
  {
    icon: "🪄",
    title: "S'inspirer",
    text: "Laissez le styliste vous proposer des idées selon l'occasion, la saison et votre style.",
  },
];

const features = [
  {
    icon: "👗",
    title: "Ma garde-robe",
    text: "Ajoutez, modifiez et supprimez vos vêtements. Recherchez et filtrez par catégorie, couleur et saison.",
    path: "/closet",
  },
  {
    icon: "✨",
    title: "Créer une tenue",
    text: "Sélectionnez vos vêtements, donnez un nom à votre tenue et choisissez une occasion et un style.",
    path: "/outfit-creator",
  },
  {
    icon: "💖",
    title: "Mes tenues et favoris",
    text: "Retrouvez toutes vos tenues, modifiez-les et gardez vos préférées en favoris.",
    path: "/my-outfits",
  },
  {
    icon: "🪄",
    title: "Styliste intelligent",
    text: "Obtenez des tenues recommandées avec un pourcentage de compatibilité et les raisons du choix.",
    path: "/smart-stylist",
  },
  {
    icon: "📅",
    title: "Calendrier",
    text: "Planifiez la tenue de chaque jour, ajoutez une note et préparez votre semaine à l'avance.",
    path: "/calendar",
  },
  {
    icon: "🗂️",
    title: "Collections",
    text: "Regroupez vos tenues par thème : vacances, bureau, soirées, et bien d'autres.",
    path: "/collections",
  },
];

const steps = [
  {
    title: "Remplissez votre garde-robe",
    text: "Ajoutez vos vêtements un par un, avec une photo importée ou un lien.",
  },
  {
    title: "Créez vos premières tenues",
    text: "Associez un haut, un bas ou une robe, puis des chaussures et des accessoires.",
  },
  {
    title: "Demandez conseil au styliste",
    text: "Choisissez une occasion, une saison, un style et une couleur préférée.",
  },
  {
    title: "Planifiez et organisez",
    text: "Placez vos tenues dans le calendrier et rangez-les dans des collections.",
  },
];

const technologies = [
  "React 18",
  "Redux Toolkit",
  "React Router v5",
  "JavaScript",
  "LocalStorage",
  "CSS",
];

function About() {
  return (
    <div className="page about-page">
      <section className="about-hero">
        <p className="about-hero-label">À propos</p>
        <h1 className="about-hero-title">StyleMe</h1>
        <p className="about-hero-text">
          StyleMe est votre garde-robe virtuelle. Elle vous aide à retrouver
          vos vêtements, à composer des tenues qui vous ressemblent et à
          choisir chaque jour ce que vous allez porter, avec simplicité et
          élégance.
        </p>
        <Link to="/closet" className="btn btn-light about-hero-button">
          Découvrir ma garde-robe
        </Link>
      </section>

      <section className="about-section">
        <h2>Nos objectifs</h2>
        <div className="about-goals">
          {goals.map((goal) => (
            <article key={goal.title} className="card about-goal">
              <span className="about-icon">{goal.icon}</span>
              <h3>{goal.title}</h3>
              <p>{goal.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section">
        <h2>Les fonctionnalités</h2>
        <div className="about-features">
          {features.map((feature) => (
            <Link
              key={feature.title}
              to={feature.path}
              className="about-feature"
            >
              <span className="about-icon">{feature.icon}</span>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
              <span className="about-feature-link">Ouvrir →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="about-section">
        <h2>Comment bien démarrer</h2>
        <ol className="about-steps">
          {steps.map((step, index) => (
            <li key={step.title} className="about-step">
              <span className="about-step-number">{index + 1}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="card about-tech">
        <h2>Sous le capot</h2>
        <p>
          StyleMe est un projet pédagogique réalisé avec les technologies
          suivantes. Il fonctionne entièrement dans votre navigateur, sans
          serveur ni intelligence artificielle externe.
        </p>
        <div className="about-tech-tags">
          {technologies.map((technology) => (
            <span key={technology} className="badge">
              {technology}
            </span>
          ))}
        </div>
        <p className="about-tech-note">
          Vos données sont enregistrées uniquement dans le navigateur de cet
          appareil (LocalStorage). La connexion et la réinitialisation du mot de
          passe sont des simulations à but pédagogique, et les recommandations
          reposent sur des règles simples, pas sur un modèle d'IA.
        </p>
      </section>
    </div>
  );
}

export default About;
import React, { useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { CATEGORIES, getColorHex } from "../utils/constants";
import "./Dashboard.css";

const categoryIcons = {
  Hauts: "👚",
  Bas: "👖",
  Robes: "👗",
  Vestes: "🧥",
  Chaussures: "👠",
  Accessoires: "👜",
};

function getTodayString() {
  const today = new Date();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${today.getFullYear()}-${month}-${day}`;
}

function formatDate(dateString) {
  const [year, month, day] = dateString.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
}

function RecentThumb({ clothing }) {
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = clothing.image && !imageFailed;

  return (
    <div className="dashboard-recent-thumb">
      {showImage ? (
        <img
          src={clothing.image}
          alt={clothing.name}
          onError={() => setImageFailed(true)}
        />
      ) : (
        <span>{categoryIcons[clothing.category] || "👗"}</span>
      )}
    </div>
  );
}

function Dashboard() {
  const clothes = useSelector((state) => state.clothes.items);
  const outfits = useSelector((state) => state.outfits.items);
  const favoriteIds = useSelector((state) => state.favorites.ids);
  const collections = useSelector((state) => state.collections.items);
  const planning = useSelector((state) => state.calendar.items);

  const stats = [
    { label: "Vêtements", value: clothes.length, icon: "👗", path: "/closet" },
    { label: "Tenues", value: outfits.length, icon: "✨", path: "/my-outfits" },
    {
      label: "Favoris",
      value: favoriteIds.length,
      icon: "💖",
      path: "/my-outfits",
    },
    {
      label: "Collections",
      value: collections.length,
      icon: "🗂️",
      path: "/collections",
    },
  ];

  const recentClothes = [...clothes]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 4);

  const categoryStats = CATEGORIES.map((category) => ({
    name: category,
    count: clothes.filter((item) => item.category === category).length,
  }));
  const maxCount = Math.max(1, ...categoryStats.map((item) => item.count));

  const today = getTodayString();
  const upcoming = planning
    .filter((item) => item.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((item) => ({
      ...item,
      outfit: outfits.find((outfit) => outfit.id === item.outfitId),
    }))
    .filter((item) => item.outfit)
    .slice(0, 4);

  return (
    <div className="page dashboard-page">
      <div className="page-header">
        <div>
          <h1>Tableau de bord</h1>
          <p>Un aperçu de votre garde-robe et de vos prochaines tenues.</p>
        </div>
        <Link to="/outfit-creator" className="btn btn-primary">
          + Créer une tenue
        </Link>
      </div>

      <div className="dashboard-stats">
        {stats.map((stat) => (
          <Link key={stat.label} to={stat.path} className="dashboard-stat">
            <span className="dashboard-stat-icon">{stat.icon}</span>
            <span className="dashboard-stat-value">{stat.value}</span>
            <span className="dashboard-stat-label">{stat.label}</span>
          </Link>
        ))}
      </div>

      {clothes.length === 0 ? (
        <div className="empty-state">
          <h3>Bienvenue sur StyleMe</h3>
          <p>
            Votre garde-robe est vide. Ajoutez vos premiers vêtements pour voir
            apparaître vos statistiques.
          </p>
          <Link to="/closet" className="btn btn-primary dashboard-empty-button">
            + Ajouter un vêtement
          </Link>
        </div>
      ) : (
        <div className="dashboard-columns">
          <section className="card dashboard-section">
            <div className="dashboard-section-header">
              <h2>Récemment ajoutés</h2>
              <Link to="/closet">Tout voir</Link>
            </div>
            <ul className="dashboard-recent-list">
              {recentClothes.map((item) => (
                <li key={item.id} className="dashboard-recent-item">
                  <RecentThumb clothing={item} />
                  <div className="dashboard-recent-info">
                    <span className="dashboard-recent-name">{item.name}</span>
                    <span className="dashboard-recent-meta">
                      <span
                        className="dashboard-color-dot"
                        style={{ backgroundColor: getColorHex(item.color) }}
                      ></span>
                      {item.category} · {item.season}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section className="card dashboard-section">
            <div className="dashboard-section-header">
              <h2>Par catégorie</h2>
            </div>
            <ul className="dashboard-category-list">
              {categoryStats.map((item) => (
                <li key={item.name} className="dashboard-category-item">
                  <div className="dashboard-category-label">
                    <span>{item.name}</span>
                    <span className="dashboard-category-count">
                      {item.count}
                    </span>
                  </div>
                  <div className="dashboard-category-track">
                    <div
                      className="dashboard-category-bar"
                      style={{ width: `${(item.count / maxCount) * 100}%` }}
                    ></div>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section className="card dashboard-section dashboard-section-wide">
            <div className="dashboard-section-header">
              <h2>Prochaines tenues planifiées</h2>
              <Link to="/calendar">Calendrier</Link>
            </div>
            {upcoming.length === 0 ? (
              <p className="texte-gris">
                Aucune tenue planifiée pour le moment. Ouvrez le calendrier pour
                préparer vos prochains jours.
              </p>
            ) : (
              <ul className="dashboard-upcoming-list">
                {upcoming.map((item) => (
                  <li key={item.id} className="dashboard-upcoming-item">
                    <span className="dashboard-upcoming-date">
                      {formatDate(item.date)}
                    </span>
                    <span className="dashboard-upcoming-outfit">
                      {item.outfit.name}
                    </span>
                    <span className="badge">{item.outfit.occasion}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
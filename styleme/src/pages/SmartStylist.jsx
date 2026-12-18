import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { addOutfit } from "../redux/slices/outfitsSlice";
import {
  composeOutfits,
  getRecommendedClothes,
  hasCriteria,
} from "../utils/recommendations";
import {
  OCCASIONS,
  SEASONS,
  ALL_SEASONS,
  STYLES,
  COLORS,
  getColorHex,
} from "../utils/constants";
import "./SmartStylist.css";

const categoryIcons = {
  Hauts: "👚",
  Bas: "👖",
  Robes: "👗",
  Vestes: "🧥",
  Chaussures: "👠",
  Accessoires: "👜",
};

const emptyPreferences = { occasion: "", season: "", style: "", color: "" };

const MAX_RECOMMENDED_CLOTHES = 8;

const seasonChoices = SEASONS.filter((season) => season !== ALL_SEASONS);

function StylistThumb({ clothing }) {
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = clothing.image && !imageFailed;

  return (
    <div className="stylist-thumb" title={clothing.name}>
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

function SmartStylist() {
  const dispatch = useDispatch();
  const clothes = useSelector((state) => state.clothes.items);

  const [preferences, setPreferences] = useState(emptyPreferences);
  const [savedKeys, setSavedKeys] = useState([]);

  const criteriaChosen = hasCriteria(preferences);
  const recommendedClothes = criteriaChosen
    ? getRecommendedClothes(clothes, preferences)
    : [];
  const suggestedOutfits = criteriaChosen
    ? composeOutfits(clothes, preferences, 3)
    : [];
  const shownClothes = recommendedClothes.slice(0, MAX_RECOMMENDED_CLOTHES);

  function handleChange(event) {
    setPreferences({ ...preferences, [event.target.name]: event.target.value });
  }

  function handleReset() {
    setPreferences(emptyPreferences);
  }

  function handleSaveOutfit(suggestion) {
    dispatch(
      addOutfit({
        name: suggestion.name,
        clothesIds: suggestion.clothesIds,
        occasion: suggestion.occasion,
        style: suggestion.style,
      })
    );
    setSavedKeys([...savedKeys, suggestion.key]);
  }

  return (
    <div className="page stylist-page">
      <div className="page-header">
        <div>
          <h1>Styliste intelligent</h1>
          <p>
            Dites-nous ce que vous cherchons : StyleMe compose des tenues avec
            vos propres vêtements.
          </p>
        </div>
      </div>

      {clothes.length === 0 ? (
        <div className="empty-state">
          <h3>Votre garde-robe est vide</h3>
          <p>
            Le styliste a besoin de vêtements pour faire des recommandations.
            Ajoutez-en quelques-uns pour commencer.
          </p>
          <Link to="/closet" className="btn btn-primary stylist-empty-button">
            Aller à ma garde-robe
          </Link>
        </div>
      ) : (
        <>
          <section className="card stylist-preferences">
            <h2>Vos préférences</h2>
            <p className="texte-gris stylist-preferences-hint">
              Choisissez au moins un critère. Plus vous en précisez, plus les
              recommandations sont précises.
            </p>

            <div className="stylist-fields">
              <div className="form-group">
                <label htmlFor="stylist-occasion">Occasion</label>
                <select
                  id="stylist-occasion"
                  name="occasion"
                  value={preferences.occasion}
                  onChange={handleChange}
                >
                  <option value="">Peu importe</option>
                  {OCCASIONS.map((occasion) => (
                    <option key={occasion} value={occasion}>
                      {occasion}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="stylist-season">Saison</label>
                <select
                  id="stylist-season"
                  name="season"
                  value={preferences.season}
                  onChange={handleChange}
                >
                  <option value="">Peu importe</option>
                  {seasonChoices.map((season) => (
                    <option key={season} value={season}>
                      {season}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="stylist-style">Style préféré</label>
                <select
                  id="stylist-style"
                  name="style"
                  value={preferences.style}
                  onChange={handleChange}
                >
                  <option value="">Peu importe</option>
                  {STYLES.map((style) => (
                    <option key={style} value={style}>
                      {style}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="stylist-color">Couleur préférée</label>
                <select
                  id="stylist-color"
                  name="color"
                  value={preferences.color}
                  onChange={handleChange}
                >
                  <option value="">Peu importe</option>
                  {COLORS.map((color) => (
                    <option key={color.name} value={color.name}>
                      {color.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button
              type="button"
              className="btn btn-secondary btn-small"
              onClick={handleReset}
              disabled={!criteriaChosen && preferences.season === ""}
            >
              Réinitialiser
            </button>
          </section>

          {!criteriaChosen ? (
            <div className="empty-state stylist-waiting">
              <h3>Prête à vous conseiller</h3>
              <p>
                Sélectionnez une occasion, une saison, un style ou une couleur
                pour voir apparaître vos recommandations.
              </p>
            </div>
          ) : (
            <>
              <section className="stylist-section">
                <h2>Tenues recommandées</h2>

                {suggestedOutfits.length === 0 ? (
                  <div className="empty-state">
                    <h3>Impossible de composer une tenue</h3>
                    <p>
                      Il faut au moins une robe, ou un haut et un bas, qui
                      correspondent à vos critères. Essayez de modifier vos
                      préférences ou d'ajouter des vêtements.
                    </p>
                    <Link
                      to="/closet"
                      className="btn btn-secondary stylist-empty-button"
                    >
                      Ajouter des vêtements
                    </Link>
                  </div>
                ) : (
                  <div className="stylist-outfits">
                    {suggestedOutfits.map((suggestion) => {
                      const isSaved = savedKeys.includes(suggestion.key);

                      return (
                        <article
                          key={suggestion.key}
                          className="card stylist-outfit"
                        >
                          <div className="stylist-outfit-header">
                            <h3>{suggestion.name}</h3>
                            <span className="badge">
                              {suggestion.percent} % compatible
                            </span>
                          </div>

                          <div className="stylist-outfit-items">
                            {suggestion.items.map((item) => (
                              <div
                                key={item.clothing.id}
                                className="stylist-outfit-item"
                              >
                                <StylistThumb clothing={item.clothing} />
                                <span className="stylist-outfit-item-name">
                                  {item.clothing.name}
                                </span>
                                <span className="stylist-outfit-item-category">
                                  {item.clothing.category}
                                </span>
                              </div>
                            ))}
                          </div>

                          {isSaved ? (
                            <Link
                              to="/my-outfits"
                              className="btn btn-light btn-block"
                            >
                              ✓ Tenue enregistrée, voir mes tenues
                            </Link>
                          ) : (
                            <button
                              type="button"
                              className="btn btn-primary btn-block"
                              onClick={() => handleSaveOutfit(suggestion)}
                            >
                              Enregistrer cette tenue
                            </button>
                          )}
                        </article>
                      );
                    })}
                  </div>
                )}
              </section>

              <section className="stylist-section">
                <h2>Vêtements recommandés</h2>

                {recommendedClothes.length === 0 ? (
                  <div className="empty-state">
                    <h3>Aucun vêtement adapté</h3>
                    <p>
                      Aucun vêtement de votre garde-robe ne correspond à ces
                      critères. Essayez une autre saison ou une autre occasion.
                    </p>
                  </div>
                ) : (
                  <>
                    <p className="stylist-count">
                      {recommendedClothes.length} vêtement
                      {recommendedClothes.length > 1 ? "s" : ""} recommandé
                      {recommendedClothes.length > 1 ? "s" : ""}
                      {recommendedClothes.length > MAX_RECOMMENDED_CLOTHES
                        ? `, les ${MAX_RECOMMENDED_CLOTHES} meilleurs sont affichés`
                        : ""}
                    </p>

                    <div className="grid">
                      {shownClothes.map((item) => (
                        <article
                          key={item.clothing.id}
                          className="stylist-card"
                        >
                          <div className="stylist-card-image">
                            <StylistThumb clothing={item.clothing} />
                            <span className="badge stylist-card-percent">
                              {item.percent} %
                            </span>
                          </div>

                          <div className="stylist-card-body">
                            <h3 className="stylist-card-name">
                              {item.clothing.name}
                            </h3>
                            <span className="stylist-card-meta">
                              <span
                                className="stylist-card-dot"
                                style={{
                                  backgroundColor: getColorHex(
                                    item.clothing.color
                                  ),
                                }}
                              ></span>
                              {item.clothing.category} · {item.clothing.color}
                            </span>

                            <ul className="stylist-card-reasons">
                              {item.reasons.slice(0, 3).map((reason) => (
                                <li key={reason}>{reason}</li>
                              ))}
                            </ul>
                          </div>
                        </article>
                      ))}
                    </div>
                  </>
                )}
              </section>
            </>
          )}
        </>
      )}
    </div>
  );
}

export default SmartStylist;
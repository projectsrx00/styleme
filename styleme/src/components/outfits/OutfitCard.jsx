import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { toggleFavorite } from "../../redux/slices/favoritesSlice";
import "./OutfitCard.css";

const categoryIcons = {
  Hauts: "👚",
  Bas: "👖",
  Robes: "👗",
  Vestes: "🧥",
  Chaussures: "👠",
  Accessoires: "👜",
};

const MAX_THUMBS = 4;

function OutfitThumb({ clothing, extraCount }) {
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = clothing.image && !imageFailed;

  return (
    <div className="outfit-card-thumb" title={clothing.name}>
      {showImage ? (
        <img
          src={clothing.image}
          alt={clothing.name}
          onError={() => setImageFailed(true)}
        />
      ) : (
        <span className="outfit-card-thumb-icon">
          {categoryIcons[clothing.category] || "👗"}
        </span>
      )}
      {extraCount > 0 && (
        <span className="outfit-card-more">+{extraCount}</span>
      )}
    </div>
  );
}

function OutfitCard({ outfit, onEdit, onDelete }) {
  const dispatch = useDispatch();
  const allClothes = useSelector((state) => state.clothes.items);
  const favoriteIds = useSelector((state) => state.favorites.ids);

  const isFavorite = favoriteIds.includes(outfit.id);

  const outfitClothes = outfit.clothesIds
    .map((id) => allClothes.find((item) => item.id === id))
    .filter(Boolean);

  const visibleClothes = outfitClothes.slice(0, MAX_THUMBS);
  const hiddenCount = outfitClothes.length - visibleClothes.length;
  const clothesNames = outfitClothes.map((item) => item.name).join(", ");

  return (
    <article className="outfit-card">
      <div className="outfit-card-preview">
        {visibleClothes.length === 0 ? (
          <div className="outfit-card-empty">
            <span>✨</span>
            <p>Aucun vêtement</p>
          </div>
        ) : (
          <div
            className={`outfit-card-grid outfit-card-grid-${visibleClothes.length}`}
          >
            {visibleClothes.map((item, index) => (
              <OutfitThumb
                key={item.id}
                clothing={item}
                extraCount={index === visibleClothes.length - 1 ? hiddenCount : 0}
              />
            ))}
          </div>
        )}

        <button
          type="button"
          className={
            isFavorite
              ? "outfit-card-favorite outfit-card-favorite-active"
              : "outfit-card-favorite"
          }
          onClick={() => dispatch(toggleFavorite(outfit.id))}
          aria-pressed={isFavorite}
          aria-label={
            isFavorite ? "Retirer des favoris" : "Ajouter aux favoris"
          }
        >
          {isFavorite ? "♥" : "♡"}
        </button>
      </div>

      <div className="outfit-card-body">
        <h3 className="outfit-card-name">{outfit.name}</h3>

        <div className="outfit-card-tags">
          <span className="badge">{outfit.occasion}</span>
          <span className="outfit-card-style">{outfit.style}</span>
        </div>

        <p className="outfit-card-count">
          {outfitClothes.length} vêtement{outfitClothes.length > 1 ? "s" : ""}
        </p>

        {clothesNames && <p className="outfit-card-items">{clothesNames}</p>}
      </div>

      {(onEdit || onDelete) && (
        <div className="outfit-card-actions">
          {onEdit && (
            <button
              type="button"
              className="btn btn-secondary btn-small"
              onClick={() => onEdit(outfit)}
            >
              Modifier
            </button>
          )}
          {onDelete && (
            <button
              type="button"
              className="btn btn-primary btn-small"
              onClick={() => onDelete(outfit)}
            >
              Supprimer
            </button>
          )}
        </div>
      )}
    </article>
  );
}

export default OutfitCard;
import React, { useState } from "react";
import { getColorHex } from "../../utils/constants";
import "./ClothingCard.css";

const categoryIcons = {
  Hauts: "👚",
  Bas: "👖",
  Robes: "👗",
  Vestes: "🧥",
  Chaussures: "👠",
  Accessoires: "👜",
};

function ClothingCard({ clothing, onEdit, onDelete }) {
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = clothing.image && !imageFailed;
  const icon = categoryIcons[clothing.category] || "👗";

  return (
    <article className="clothing-card">
      <div className="clothing-card-image">
        {showImage ? (
          <img
            src={clothing.image}
            alt={clothing.name}
            onError={() => setImageFailed(true)}
          />
        ) : (
          <span className="clothing-card-placeholder">{icon}</span>
        )}
        <span className="badge clothing-card-category">{clothing.category}</span>
      </div>

      <div className="clothing-card-body">
        <h3 className="clothing-card-name">{clothing.name}</h3>

        <div className="clothing-card-details">
          <span className="clothing-card-color">
            <span
              className="clothing-card-color-dot"
              style={{ backgroundColor: getColorHex(clothing.color) }}
            ></span>
            {clothing.color}
          </span>
          <span className="clothing-card-season">{clothing.season}</span>
        </div>

        {clothing.description && (
          <p className="clothing-card-description">{clothing.description}</p>
        )}
      </div>

      <div className="clothing-card-actions">
        <button
          type="button"
          className="btn btn-secondary btn-small"
          onClick={() => onEdit(clothing)}
        >
          Modifier
        </button>
        <button
          type="button"
          className="btn btn-primary btn-small"
          onClick={() => onDelete(clothing)}
        >
          Supprimer
        </button>
      </div>
    </article>
  );
}

export default ClothingCard;
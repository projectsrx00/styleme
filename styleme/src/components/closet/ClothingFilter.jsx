import React from "react";
import { CATEGORIES, COLORS, SEASONS } from "../../utils/constants";
import "./ClothingFilter.css";

function ClothingFilter({ filters, onChange, onReset }) {
  const hasActiveFilter =
    filters.category !== "" || filters.color !== "" || filters.season !== "";

  function handleChange(event) {
    onChange({ ...filters, [event.target.name]: event.target.value });
  }

  return (
    <div className="clothing-filter">
      <div className="clothing-filter-field">
        <label htmlFor="filter-category">Catégorie</label>
        <select
          id="filter-category"
          name="category"
          value={filters.category}
          onChange={handleChange}
        >
          <option value="">Toutes les catégories</option>
          {CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <div className="clothing-filter-field">
        <label htmlFor="filter-color">Couleur</label>
        <select
          id="filter-color"
          name="color"
          value={filters.color}
          onChange={handleChange}
        >
          <option value="">Toutes les couleurs</option>
          {COLORS.map((color) => (
            <option key={color.name} value={color.name}>
              {color.name}
            </option>
          ))}
        </select>
      </div>

      <div className="clothing-filter-field">
        <label htmlFor="filter-season">Saison</label>
        <select
          id="filter-season"
          name="season"
          value={filters.season}
          onChange={handleChange}
        >
          <option value="">Toutes les saisons</option>
          {SEASONS.map((season) => (
            <option key={season} value={season}>
              {season}
            </option>
          ))}
        </select>
      </div>

      <button
        type="button"
        className="btn btn-secondary btn-small clothing-filter-reset"
        onClick={onReset}
        disabled={!hasActiveFilter}
      >
        Réinitialiser
      </button>
    </div>
  );
}

export default ClothingFilter;
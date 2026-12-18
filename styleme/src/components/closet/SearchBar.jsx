import React from "react";
import "./SearchBar.css";

function SearchBar({ value, onChange, placeholder }) {
  return (
    <div className="search-bar">
      <span className="search-bar-icon" aria-hidden="true">
        🔍
      </span>
      <input
        type="text"
        className="search-bar-input"
        placeholder={placeholder || "Rechercher..."}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-label="Rechercher"
      />
      {value && (
        <button
          type="button"
          className="search-bar-clear"
          onClick={() => onChange("")}
          aria-label="Effacer la recherche"
        >
          ×
        </button>
      )}
    </div>
  );
}

export default SearchBar;
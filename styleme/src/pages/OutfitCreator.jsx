import React, { useState } from "react";
import { useSelector } from "react-redux";
import { Link, useHistory, useLocation } from "react-router-dom";
import SearchBar from "../components/closet/SearchBar";
import OutfitForm from "../components/outfits/OutfitForm";
import { CATEGORIES, getColorHex } from "../utils/constants";
import "./OutfitCreator.css";

const categoryIcons = {
  Hauts: "👚",
  Bas: "👖",
  Robes: "👗",
  Vestes: "🧥",
  Chaussures: "👠",
  Accessoires: "👜",
};

function ClothingOption({ clothing, selected, onToggle }) {
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = clothing.image && !imageFailed;

  return (
    <button
      type="button"
      className={
        selected
          ? "creator-option creator-option-selected"
          : "creator-option"
      }
      onClick={() => onToggle(clothing.id)}
      aria-pressed={selected}
    >
      <div className="creator-option-image">
        {showImage ? (
          <img
            src={clothing.image}
            alt={clothing.name}
            onError={() => setImageFailed(true)}
          />
        ) : (
          <span className="creator-option-icon">
            {categoryIcons[clothing.category] || "👗"}
          </span>
        )}
        {selected && <span className="creator-option-check">✓</span>}
      </div>
      <span className="creator-option-name">{clothing.name}</span>
      <span className="creator-option-meta">
        <span
          className="creator-option-dot"
          style={{ backgroundColor: getColorHex(clothing.color) }}
        ></span>
        {clothing.category}
      </span>
    </button>
  );
}

function OutfitBuilder({ outfit }) {
  const history = useHistory();
  const clothes = useSelector((state) => state.clothes.items);
  const isEditing = Boolean(outfit);

  const [selectedIds, setSelectedIds] = useState(() =>
    outfit
      ? outfit.clothesIds.filter((id) => clothes.some((item) => item.id === id))
      : []
  );
  const [searchText, setSearchText] = useState("");
  const [activeCategory, setActiveCategory] = useState("");

  function toggleClothing(clothingId) {
    if (selectedIds.includes(clothingId)) {
      setSelectedIds(selectedIds.filter((id) => id !== clothingId));
    } else {
      setSelectedIds([...selectedIds, clothingId]);
    }
  }

  function clearSelection() {
    setSelectedIds([]);
  }

  function goToMyOutfits() {
    history.push("/my-outfits");
  }

  const visibleClothes = clothes
    .filter((item) => {
      const text = searchText.trim().toLowerCase();
      const matchText =
        text === "" ||
        item.name.toLowerCase().includes(text) ||
        item.color.toLowerCase().includes(text);
      const matchCategory = !activeCategory || item.category === activeCategory;
      return matchText && matchCategory;
    })
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  return (
    <div className="page creator-page">
      <div className="page-header">
        <div>
          <h1>{isEditing ? "Modifier la tenue" : "Créer une tenue"}</h1>
          <p>
            {isEditing
              ? "Changez les vêtements ou les informations de votre tenue."
              : "Sélectionnez vos vêtements, puis donnez un nom à votre tenue."}
          </p>
        </div>
      </div>

      {clothes.length === 0 ? (
        <div className="empty-state">
          <h3>Votre garde-robe est vide</h3>
          <p>Ajoutez d'abord des vêtements pour pouvoir composer une tenue.</p>
          <Link to="/closet" className="btn btn-primary creator-empty-button">
            Aller à ma garde-robe
          </Link>
        </div>
      ) : (
        <div className="creator-layout">
          <section className="creator-selection">
            <div className="creator-selection-header">
              <h2>Choisir les vêtements</h2>
              {selectedIds.length > 0 && (
                <button
                  type="button"
                  className="btn btn-secondary btn-small"
                  onClick={clearSelection}
                >
                  Vider la sélection
                </button>
              )}
            </div>

            <SearchBar
              value={searchText}
              onChange={setSearchText}
              placeholder="Rechercher un vêtement..."
            />

            <div className="creator-chips">
              <button
                type="button"
                className={
                  activeCategory === ""
                    ? "creator-chip creator-chip-active"
                    : "creator-chip"
                }
                onClick={() => setActiveCategory("")}
              >
                Tous
              </button>
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={
                    activeCategory === category
                      ? "creator-chip creator-chip-active"
                      : "creator-chip"
                  }
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            {visibleClothes.length === 0 ? (
              <div className="empty-state">
                <h3>Aucun résultat</h3>
                <p>Aucun vêtement ne correspond à votre recherche.</p>
              </div>
            ) : (
              <div className="creator-options">
                {visibleClothes.map((item) => (
                  <ClothingOption
                    key={item.id}
                    clothing={item}
                    selected={selectedIds.includes(item.id)}
                    onToggle={toggleClothing}
                  />
                ))}
              </div>
            )}
          </section>

          <aside className="card creator-side">
            <h2>Détails de la tenue</h2>
            <OutfitForm
              outfit={outfit}
              selectedIds={selectedIds}
              onSaved={goToMyOutfits}
              onCancel={goToMyOutfits}
            />
          </aside>
        </div>
      )}
    </div>
  );
}

function OutfitCreator() {
  const location = useLocation();
  const outfits = useSelector((state) => state.outfits.items);

  const editId = new URLSearchParams(location.search).get("edit");
  const outfit = editId ? outfits.find((item) => item.id === editId) : null;

  if (editId && !outfit) {
    return (
      <div className="page creator-page">
        <div className="empty-state">
          <h3>Tenue introuvable</h3>
          <p>Cette tenue n'existe plus ou a été supprimée.</p>
          <Link to="/my-outfits" className="btn btn-primary creator-empty-button">
            Retour à mes tenues
          </Link>
        </div>
      </div>
    );
  }

  return <OutfitBuilder key={editId || "new"} outfit={outfit} />;
}

export default OutfitCreator;
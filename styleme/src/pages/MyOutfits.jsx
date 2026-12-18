import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, useHistory } from "react-router-dom";
import {
  deleteOutfit,
  clearOutfitsError,
} from "../redux/slices/outfitsSlice";
import SearchBar from "../components/closet/SearchBar";
import OutfitCard from "../components/outfits/OutfitCard";
import ConfirmDialog from "../components/common/ConfirmDialog";
import { OCCASIONS, STYLES } from "../utils/constants";
import "./MyOutfits.css";

function MyOutfits() {
  const dispatch = useDispatch();
  const history = useHistory();
  const outfits = useSelector((state) => state.outfits.items);
  const error = useSelector((state) => state.outfits.error);
  const clothes = useSelector((state) => state.clothes.items);
  const favoriteIds = useSelector((state) => state.favorites.ids);

  const [view, setView] = useState("all");
  const [searchText, setSearchText] = useState("");
  const [occasionFilter, setOccasionFilter] = useState("");
  const [styleFilter, setStyleFilter] = useState("");
  const [outfitToDelete, setOutfitToDelete] = useState(null);

  const favoriteCount = outfits.filter((item) =>
    favoriteIds.includes(item.id)
  ).length;

  const hasActiveSearch =
    searchText.trim() !== "" || occasionFilter !== "" || styleFilter !== "";

  function getClothesNames(outfit) {
    return outfit.clothesIds
      .map((id) => clothes.find((item) => item.id === id))
      .filter(Boolean)
      .map((item) => item.name.toLowerCase())
      .join(" ");
  }

  const results = outfits
    .filter((item) => {
      const matchView = view === "all" || favoriteIds.includes(item.id);
      const text = searchText.trim().toLowerCase();
      const matchText =
        text === "" ||
        item.name.toLowerCase().includes(text) ||
        item.occasion.toLowerCase().includes(text) ||
        item.style.toLowerCase().includes(text) ||
        getClothesNames(item).includes(text);
      const matchOccasion = !occasionFilter || item.occasion === occasionFilter;
      const matchStyle = !styleFilter || item.style === styleFilter;
      return matchView && matchText && matchOccasion && matchStyle;
    })
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  function resetSearch() {
    setSearchText("");
    setOccasionFilter("");
    setStyleFilter("");
  }

  function openEdit(outfit) {
    history.push(`/outfit-creator?edit=${outfit.id}`);
  }

  function confirmDelete() {
    dispatch(deleteOutfit(outfitToDelete.id));
    setOutfitToDelete(null);
  }

  return (
    <div className="page myoutfits-page">
      <div className="page-header">
        <div>
          <h1>Mes tenues</h1>
          <p>Retrouvez, modifiez et organisez toutes vos tenues.</p>
        </div>
        <Link to="/outfit-creator" className="btn btn-primary">
          + Créer une tenue
        </Link>
      </div>

      {error && (
        <div className="myoutfits-alert">
          <span>{error}</span>
          <button
            type="button"
            className="myoutfits-alert-close"
            onClick={() => dispatch(clearOutfitsError())}
            aria-label="Fermer le message"
          >
            ×
          </button>
        </div>
      )}

      {outfits.length === 0 ? (
        <div className="empty-state">
          <h3>Aucune tenue pour le moment</h3>
          <p>
            Composez votre première tenue à partir des vêtements de votre
            garde-robe.
          </p>
          <Link
            to="/outfit-creator"
            className="btn btn-primary myoutfits-empty-button"
          >
            + Créer une tenue
          </Link>
        </div>
      ) : (
        <>
          <div className="myoutfits-tabs">
            <button
              type="button"
              className={
                view === "all"
                  ? "myoutfits-tab myoutfits-tab-active"
                  : "myoutfits-tab"
              }
              onClick={() => setView("all")}
            >
              Toutes ({outfits.length})
            </button>
            <button
              type="button"
              className={
                view === "favorites"
                  ? "myoutfits-tab myoutfits-tab-active"
                  : "myoutfits-tab"
              }
              onClick={() => setView("favorites")}
            >
              ♥ Favoris ({favoriteCount})
            </button>
          </div>

          <div className="myoutfits-tools">
            <SearchBar
              value={searchText}
              onChange={setSearchText}
              placeholder="Rechercher une tenue..."
            />
            <div className="myoutfits-filters">
              <select
                value={occasionFilter}
                onChange={(event) => setOccasionFilter(event.target.value)}
                aria-label="Filtrer par occasion"
              >
                <option value="">Toutes les occasions</option>
                {OCCASIONS.map((occasion) => (
                  <option key={occasion} value={occasion}>
                    {occasion}
                  </option>
                ))}
              </select>
              <select
                value={styleFilter}
                onChange={(event) => setStyleFilter(event.target.value)}
                aria-label="Filtrer par style"
              >
                <option value="">Tous les styles</option>
                {STYLES.map((style) => (
                  <option key={style} value={style}>
                    {style}
                  </option>
                ))}
              </select>
              <button
                type="button"
                className="btn btn-secondary btn-small myoutfits-reset"
                onClick={resetSearch}
                disabled={!hasActiveSearch}
              >
                Réinitialiser
              </button>
            </div>
          </div>

          <p className="myoutfits-count">
            {results.length} tenue{results.length > 1 ? "s" : ""} affichée
            {results.length > 1 ? "s" : ""}
          </p>

          {results.length === 0 ? (
            <div className="empty-state">
              {view === "favorites" && !hasActiveSearch ? (
                <>
                  <h3>Aucun favori</h3>
                  <p>
                    Cliquez sur le cœur d'une tenue pour la retrouver ici
                    facilement.
                  </p>
                </>
              ) : (
                <>
                  <h3>Aucun résultat</h3>
                  <p>Aucune tenue ne correspond à votre recherche.</p>
                  {hasActiveSearch && (
                    <button
                      type="button"
                      className="btn btn-secondary myoutfits-empty-button"
                      onClick={resetSearch}
                    >
                      Effacer la recherche et les filtres
                    </button>
                  )}
                </>
              )}
            </div>
          ) : (
            <div className="grid">
              {results.map((item) => (
                <OutfitCard
                  key={item.id}
                  outfit={item}
                  onEdit={openEdit}
                  onDelete={setOutfitToDelete}
                />
              ))}
            </div>
          )}
        </>
      )}

      <ConfirmDialog
        isOpen={outfitToDelete !== null}
        title="Supprimer la tenue"
        message={
          outfitToDelete
            ? `Voulez-vous vraiment supprimer « ${outfitToDelete.name} » ? Elle sera aussi retirée de vos favoris, de vos collections et de votre calendrier. Vos vêtements ne seront pas supprimés.`
            : ""
        }
        confirmText="Supprimer"
        onConfirm={confirmDelete}
        onCancel={() => setOutfitToDelete(null)}
      />
    </div>
  );
}

export default MyOutfits;
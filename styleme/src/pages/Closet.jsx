import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  deleteClothing,
  clearClothesError,
} from "../redux/slices/clothesSlice";
import SearchBar from "../components/closet/SearchBar";
import ClothingFilter from "../components/closet/ClothingFilter";
import ClothingCard from "../components/closet/ClothingCard";
import ClothingForm from "../components/closet/ClothingForm";
import Modal from "../components/common/Modal";
import ConfirmDialog from "../components/common/ConfirmDialog";
import "./Closet.css";

const emptyFilters = { category: "", color: "", season: "" };

function Closet() {
  const dispatch = useDispatch();
  const clothes = useSelector((state) => state.clothes.items);
  const error = useSelector((state) => state.clothes.error);

  const [searchText, setSearchText] = useState("");
  const [filters, setFilters] = useState(emptyFilters);
  const [showForm, setShowForm] = useState(false);
  const [clothingToEdit, setClothingToEdit] = useState(null);
  const [clothingToDelete, setClothingToDelete] = useState(null);

  const hasActiveSearch =
    searchText.trim() !== "" ||
    filters.category !== "" ||
    filters.color !== "" ||
    filters.season !== "";

  const results = clothes
    .filter((item) => {
      const text = searchText.trim().toLowerCase();
      const matchText =
        text === "" ||
        item.name.toLowerCase().includes(text) ||
        item.description.toLowerCase().includes(text) ||
        item.category.toLowerCase().includes(text) ||
        item.color.toLowerCase().includes(text);
      const matchCategory =
        !filters.category || item.category === filters.category;
      const matchColor = !filters.color || item.color === filters.color;
      const matchSeason = !filters.season || item.season === filters.season;
      return matchText && matchCategory && matchColor && matchSeason;
    })
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  function openAddForm() {
    setClothingToEdit(null);
    setShowForm(true);
  }

  function openEditForm(clothing) {
    setClothingToEdit(clothing);
    setShowForm(true);
  }

  function closeForm() {
    setShowForm(false);
    setClothingToEdit(null);
  }

  function resetSearch() {
    setSearchText("");
    setFilters(emptyFilters);
  }

  function confirmDelete() {
    dispatch(deleteClothing(clothingToDelete.id));
    setClothingToDelete(null);
  }

  return (
    <div className="page closet-page">
      <div className="page-header">
        <div>
          <h1>Ma garde-robe</h1>
          <p>Retrouvez, ajoutez et organisez tous vos vêtements.</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={openAddForm}>
          + Ajouter un vêtement
        </button>
      </div>

      {error && (
        <div className="closet-alert">
          <span>{error}</span>
          <button
            type="button"
            className="closet-alert-close"
            onClick={() => dispatch(clearClothesError())}
            aria-label="Fermer le message"
          >
            ×
          </button>
        </div>
      )}

      {clothes.length === 0 ? (
        <div className="empty-state">
          <h3>Votre garde-robe est vide</h3>
          <p>Ajoutez votre premier vêtement pour commencer à créer des tenues.</p>
          <button
            type="button"
            className="btn btn-primary closet-empty-button"
            onClick={openAddForm}
          >
            + Ajouter un vêtement
          </button>
        </div>
      ) : (
        <>
          <div className="closet-tools">
            <SearchBar
              value={searchText}
              onChange={setSearchText}
              placeholder="Rechercher un vêtement..."
            />
            <ClothingFilter
              filters={filters}
              onChange={setFilters}
              onReset={() => setFilters(emptyFilters)}
            />
          </div>

          <p className="closet-count">
            {results.length} vêtement{results.length > 1 ? "s" : ""} affiché
            {results.length > 1 ? "s" : ""} sur {clothes.length}
          </p>

          {results.length === 0 ? (
            <div className="empty-state">
              <h3>Aucun résultat</h3>
              <p>Aucun vêtement ne correspond à votre recherche.</p>
              {hasActiveSearch && (
                <button
                  type="button"
                  className="btn btn-secondary closet-empty-button"
                  onClick={resetSearch}
                >
                  Effacer la recherche et les filtres
                </button>
              )}
            </div>
          ) : (
            <div className="grid">
              {results.map((item) => (
                <ClothingCard
                  key={item.id}
                  clothing={item}
                  onEdit={openEditForm}
                  onDelete={setClothingToDelete}
                />
              ))}
            </div>
          )}
        </>
      )}

      <Modal
        isOpen={showForm}
        title={clothingToEdit ? "Modifier le vêtement" : "Ajouter un vêtement"}
        onClose={closeForm}
      >
        <ClothingForm clothing={clothingToEdit} onClose={closeForm} />
      </Modal>

      <ConfirmDialog
        isOpen={clothingToDelete !== null}
        title="Supprimer le vêtement"
        message={
          clothingToDelete
            ? `Voulez-vous vraiment supprimer « ${clothingToDelete.name} » ? Il sera aussi retiré de vos tenues. Cette action est irréversible.`
            : ""
        }
        confirmText="Supprimer"
        onConfirm={confirmDelete}
        onCancel={() => setClothingToDelete(null)}
      />
    </div>
  );
}

export default Closet;
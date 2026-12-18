import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import {
  addCollection,
  updateCollection,
  deleteCollection,
  addOutfitToCollection,
  removeOutfitFromCollection,
} from "../redux/slices/collectionsSlice";
import OutfitCard from "../components/outfits/OutfitCard";
import Modal from "../components/common/Modal";
import ConfirmDialog from "../components/common/ConfirmDialog";
import "./Collections.css";

function CollectionForm({ collection, onSaved, onCancel }) {
  const dispatch = useDispatch();
  const collections = useSelector((state) => state.collections.items);
  const isEditing = Boolean(collection);

  const [values, setValues] = useState({
    name: collection ? collection.name : "",
    description: collection ? collection.description : "",
  });
  const [formErrors, setFormErrors] = useState({});

  function handleChange(event) {
    setValues({ ...values, [event.target.name]: event.target.value });
  }

  function validateForm() {
    const newErrors = {};
    const cleanName = values.name.trim();

    if (!cleanName) {
      newErrors.name = "Le nom de la collection est obligatoire.";
    } else if (cleanName.length < 2) {
      newErrors.name = "Le nom doit contenir au moins 2 caractères.";
    } else {
      const nameTaken = collections.some(
        (item) =>
          item.name.toLowerCase() === cleanName.toLowerCase() &&
          (!isEditing || item.id !== collection.id)
      );
      if (nameTaken) {
        newErrors.name = "Une collection porte déjà ce nom.";
      }
    }

    return newErrors;
  }

  function handleSubmit(event) {
    event.preventDefault();
    const newErrors = validateForm();
    setFormErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    if (isEditing) {
      dispatch(updateCollection({ id: collection.id, ...values }));
    } else {
      dispatch(addCollection(values));
    }

    onSaved(!isEditing);
  }

  return (
    <form className="collections-form" onSubmit={handleSubmit} noValidate>
      <div className="form-group">
        <label htmlFor="collection-name">Nom de la collection</label>
        <input
          id="collection-name"
          name="name"
          type="text"
          placeholder="Ex : Vacances d'été"
          maxLength={40}
          value={values.name}
          className={formErrors.name ? "input-error" : ""}
          onChange={handleChange}
        />
        {formErrors.name && (
          <span className="error-text">{formErrors.name}</span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="collection-description">
          Description (facultative)
        </label>
        <textarea
          id="collection-description"
          name="description"
          placeholder="De quoi parle cette collection ?"
          maxLength={150}
          value={values.description}
          onChange={handleChange}
        ></textarea>
      </div>

      <div className="collections-form-actions">
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          Annuler
        </button>
        <button type="submit" className="btn btn-primary">
          {isEditing ? "Enregistrer les modifications" : "Créer la collection"}
        </button>
      </div>
    </form>
  );
}

function AddOutfitsForm({ collection, onClose }) {
  const dispatch = useDispatch();
  const outfits = useSelector((state) => state.outfits.items);

  const [selectedIds, setSelectedIds] = useState([]);
  const [showError, setShowError] = useState(false);

  const availableOutfits = outfits
    .filter((outfit) => !collection.outfitIds.includes(outfit.id))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  function toggleOutfit(outfitId) {
    setShowError(false);
    if (selectedIds.includes(outfitId)) {
      setSelectedIds(selectedIds.filter((id) => id !== outfitId));
    } else {
      setSelectedIds([...selectedIds, outfitId]);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (selectedIds.length === 0) {
      setShowError(true);
      return;
    }

    selectedIds.forEach((outfitId) => {
      dispatch(
        addOutfitToCollection({ collectionId: collection.id, outfitId })
      );
    });

    onClose();
  }

  if (outfits.length === 0) {
    return (
      <div className="collections-add-empty">
        <p>Vous n'avez pas encore de tenue à ajouter.</p>
        <Link to="/outfit-creator" className="btn btn-primary">
          + Créer une tenue
        </Link>
      </div>
    );
  }

  if (availableOutfits.length === 0) {
    return (
      <div className="collections-add-empty">
        <p>Toutes vos tenues sont déjà dans cette collection.</p>
        <button type="button" className="btn btn-secondary" onClick={onClose}>
          Fermer
        </button>
      </div>
    );
  }

  return (
    <form className="collections-add-form" onSubmit={handleSubmit}>
      <p className="texte-gris">
        Cochez les tenues à ajouter à « {collection.name} ».
      </p>

      <div className="collections-pick-list">
        {availableOutfits.map((outfit) => {
          const isSelected = selectedIds.includes(outfit.id);

          return (
            <label
              key={outfit.id}
              className={
                isSelected
                  ? "collections-pick collections-pick-selected"
                  : "collections-pick"
              }
            >
              <input
                type="checkbox"
                checked={isSelected}
                onChange={() => toggleOutfit(outfit.id)}
              />
              <span className="collections-pick-info">
                <span className="collections-pick-name">{outfit.name}</span>
                <span className="collections-pick-meta">
                  {outfit.occasion} · {outfit.style} ·{" "}
                  {outfit.clothesIds.length} vêtement
                  {outfit.clothesIds.length > 1 ? "s" : ""}
                </span>
              </span>
            </label>
          );
        })}
      </div>

      {showError && (
        <span className="error-text">Sélectionnez au moins une tenue.</span>
      )}

      <div className="collections-form-actions">
        <button type="button" className="btn btn-secondary" onClick={onClose}>
          Annuler
        </button>
        <button type="submit" className="btn btn-primary">
          Ajouter{selectedIds.length > 0 ? ` (${selectedIds.length})` : ""}
        </button>
      </div>
    </form>
  );
}

function Collections() {
  const dispatch = useDispatch();
  const collections = useSelector((state) => state.collections.items);
  const outfits = useSelector((state) => state.outfits.items);

  const [selectedId, setSelectedId] = useState("");
  const [selectNewest, setSelectNewest] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [collectionToEdit, setCollectionToEdit] = useState(null);
  const [collectionToDelete, setCollectionToDelete] = useState(null);
  const [showAddOutfits, setShowAddOutfits] = useState(false);

  useEffect(() => {
    if (selectNewest && collections.length > 0) {
      setSelectedId(collections[collections.length - 1].id);
      setSelectNewest(false);
    }
  }, [selectNewest, collections]);

  const activeCollection =
    collections.find((item) => item.id === selectedId) ||
    collections[0] ||
    null;

  const collectionOutfits = activeCollection
    ? activeCollection.outfitIds
        .map((id) => outfits.find((outfit) => outfit.id === id))
        .filter(Boolean)
    : [];

  function openCreateForm() {
    setCollectionToEdit(null);
    setShowForm(true);
  }

  function openEditForm(collection) {
    setCollectionToEdit(collection);
    setShowForm(true);
  }

  function closeForm() {
    setShowForm(false);
    setCollectionToEdit(null);
  }

  function handleFormSaved(isNew) {
    if (isNew) {
      setSelectNewest(true);
    }
    closeForm();
  }

  function confirmDelete() {
    dispatch(deleteCollection(collectionToDelete.id));
    setSelectedId("");
    setCollectionToDelete(null);
  }

  function handleRemoveOutfit(outfitId) {
    dispatch(
      removeOutfitFromCollection({
        collectionId: activeCollection.id,
        outfitId: outfitId,
      })
    );
  }

  return (
    <div className="page collections-page">
      <div className="page-header">
        <div>
          <h1>Collections</h1>
          <p>Regroupez vos tenues par thème, par saison ou par envie.</p>
        </div>
        <button
          type="button"
          className="btn btn-primary"
          onClick={openCreateForm}
        >
          + Nouvelle collection
        </button>
      </div>

      {collections.length === 0 ? (
        <div className="empty-state">
          <h3>Aucune collection pour le moment</h3>
          <p>
            Créez votre première collection, puis ajoutez-y vos tenues
            préférées.
          </p>
          <button
            type="button"
            className="btn btn-primary collections-empty-button"
            onClick={openCreateForm}
          >
            + Nouvelle collection
          </button>
        </div>
      ) : (
        <div className="collections-layout">
          <nav className="collections-list" aria-label="Mes collections">
            {collections.map((item) => (
              <button
                key={item.id}
                type="button"
                className={
                  activeCollection && item.id === activeCollection.id
                    ? "collections-item collections-item-active"
                    : "collections-item"
                }
                onClick={() => setSelectedId(item.id)}
                aria-pressed={
                  activeCollection ? item.id === activeCollection.id : false
                }
              >
                <span className="collections-item-name">{item.name}</span>
                <span className="collections-item-count">
                  {item.outfitIds.length} tenue
                  {item.outfitIds.length > 1 ? "s" : ""}
                </span>
              </button>
            ))}
          </nav>

          <section className="card collections-detail">
            <div className="collections-detail-header">
              <div className="collections-detail-text">
                <h2>{activeCollection.name}</h2>
                {activeCollection.description && (
                  <p className="collections-detail-description">
                    {activeCollection.description}
                  </p>
                )}
              </div>

              <div className="collections-detail-actions">
                <button
                  type="button"
                  className="btn btn-secondary btn-small"
                  onClick={() => openEditForm(activeCollection)}
                >
                  Modifier
                </button>
                <button
                  type="button"
                  className="btn btn-primary btn-small"
                  onClick={() => setCollectionToDelete(activeCollection)}
                >
                  Supprimer
                </button>
              </div>
            </div>

            <div className="collections-detail-bar">
              <span className="collections-detail-count">
                {collectionOutfits.length} tenue
                {collectionOutfits.length > 1 ? "s" : ""} dans cette collection
              </span>
              <button
                type="button"
                className="btn btn-light btn-small"
                onClick={() => setShowAddOutfits(true)}
              >
                + Ajouter des tenues
              </button>
            </div>

            {collectionOutfits.length === 0 ? (
              <div className="empty-state">
                <h3>Collection vide</h3>
                <p>
                  Ajoutez des tenues enregistrées pour donner vie à cette
                  collection.
                </p>
              </div>
            ) : (
              <div className="grid">
                {collectionOutfits.map((outfit) => (
                  <div key={outfit.id} className="collections-outfit">
                    <OutfitCard outfit={outfit} />
                    <button
                      type="button"
                      className="btn btn-secondary btn-small btn-block"
                      onClick={() => handleRemoveOutfit(outfit.id)}
                    >
                      Retirer de la collection
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}

      <Modal
        isOpen={showForm}
        title={collectionToEdit ? "Modifier la collection" : "Nouvelle collection"}
        onClose={closeForm}
      >
        <CollectionForm
          collection={collectionToEdit}
          onSaved={handleFormSaved}
          onCancel={closeForm}
        />
      </Modal>

      <Modal
        isOpen={showAddOutfits && activeCollection !== null}
        title="Ajouter des tenues"
        onClose={() => setShowAddOutfits(false)}
      >
        {activeCollection && (
          <AddOutfitsForm
            collection={activeCollection}
            onClose={() => setShowAddOutfits(false)}
          />
        )}
      </Modal>

      <ConfirmDialog
        isOpen={collectionToDelete !== null}
        title="Supprimer la collection"
        message={
          collectionToDelete
            ? `Voulez-vous vraiment supprimer la collection « ${collectionToDelete.name} » ? Vos tenues ne seront pas supprimées, elles resteront dans « Mes tenues ».`
            : ""
        }
        confirmText="Supprimer"
        onConfirm={confirmDelete}
        onCancel={() => setCollectionToDelete(null)}
      />
    </div>
  );
}

export default Collections;
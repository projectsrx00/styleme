import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addOutfit, updateOutfit } from "../../redux/slices/outfitsSlice";
import { OCCASIONS, STYLES } from "../../utils/constants";
import "./OutfitForm.css";

function OutfitForm({ outfit, selectedIds, onSaved, onCancel }) {
  const dispatch = useDispatch();
  const isEditing = Boolean(outfit);

  const [values, setValues] = useState({
    name: outfit ? outfit.name : "",
    occasion: outfit ? outfit.occasion : "",
    style: outfit ? outfit.style : "",
  });
  const [formErrors, setFormErrors] = useState({});

  function handleChange(event) {
    setValues({ ...values, [event.target.name]: event.target.value });
  }

  function validateForm() {
    const newErrors = {};

    if (!values.name.trim()) {
      newErrors.name = "Le nom de la tenue est obligatoire.";
    } else if (values.name.trim().length < 2) {
      newErrors.name = "Le nom doit contenir au moins 2 caractères.";
    }

    if (!values.occasion) {
      newErrors.occasion = "Choisissez une occasion.";
    }

    if (!values.style) {
      newErrors.style = "Choisissez un style.";
    }

    if (selectedIds.length === 0) {
      newErrors.clothes = "Sélectionnez au moins un vêtement.";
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

    const outfitData = {
      name: values.name,
      occasion: values.occasion,
      style: values.style,
      clothesIds: selectedIds,
    };

    if (isEditing) {
      dispatch(updateOutfit({ id: outfit.id, ...outfitData }));
    } else {
      dispatch(addOutfit(outfitData));
    }

    onSaved();
  }

  const showClothesError = formErrors.clothes && selectedIds.length === 0;

  return (
    <form className="outfit-form" onSubmit={handleSubmit} noValidate>
      <div className="outfit-form-count">
        <span className="outfit-form-count-number">{selectedIds.length}</span>
        <span>
          vêtement{selectedIds.length > 1 ? "s" : ""} sélectionné
          {selectedIds.length > 1 ? "s" : ""}
        </span>
      </div>
      {showClothesError && (
        <span className="error-text outfit-form-clothes-error">
          {formErrors.clothes}
        </span>
      )}

      <div className="form-group">
        <label htmlFor="outfit-name">Nom de la tenue</label>
        <input
          id="outfit-name"
          name="name"
          type="text"
          placeholder="Ex : Look du lundi"
          maxLength={50}
          value={values.name}
          className={formErrors.name ? "input-error" : ""}
          onChange={handleChange}
        />
        {formErrors.name && (
          <span className="error-text">{formErrors.name}</span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="outfit-occasion">Occasion</label>
        <select
          id="outfit-occasion"
          name="occasion"
          value={values.occasion}
          className={formErrors.occasion ? "input-error" : ""}
          onChange={handleChange}
        >
          <option value="">Choisir...</option>
          {OCCASIONS.map((occasion) => (
            <option key={occasion} value={occasion}>
              {occasion}
            </option>
          ))}
        </select>
        {formErrors.occasion && (
          <span className="error-text">{formErrors.occasion}</span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="outfit-style">Style</label>
        <select
          id="outfit-style"
          name="style"
          value={values.style}
          className={formErrors.style ? "input-error" : ""}
          onChange={handleChange}
        >
          <option value="">Choisir...</option>
          {STYLES.map((style) => (
            <option key={style} value={style}>
              {style}
            </option>
          ))}
        </select>
        {formErrors.style && (
          <span className="error-text">{formErrors.style}</span>
        )}
      </div>

      <div className="outfit-form-actions">
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          Annuler
        </button>
        <button type="submit" className="btn btn-primary">
          {isEditing ? "Enregistrer les modifications" : "Enregistrer la tenue"}
        </button>
      </div>
    </form>
  );
}

export default OutfitForm;
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addClothing, updateClothing } from "../../redux/slices/clothesSlice";
import {
  CATEGORIES,
  COLORS,
  SEASONS,
  IMAGE_MAX_DIMENSION,
  IMAGE_QUALITY,
  getColorHex,
} from "../../utils/constants";
import "./ClothingForm.css";

const MAX_FILE_SIZE = 10 * 1024 * 1024;

function resizeImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onerror = () => reject(new Error("Lecture impossible"));
    reader.onload = () => {
      const image = new Image();

      image.onerror = () => reject(new Error("Image invalide"));
      image.onload = () => {
        const ratio = Math.min(
          1,
          IMAGE_MAX_DIMENSION / Math.max(image.width, image.height)
        );
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(image.width * ratio);
        canvas.height = Math.round(image.height * ratio);

        const context = canvas.getContext("2d");
        context.fillStyle = "#ffffff";
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.drawImage(image, 0, 0, canvas.width, canvas.height);

        resolve(canvas.toDataURL("image/jpeg", IMAGE_QUALITY));
      };

      image.src = reader.result;
    };

    reader.readAsDataURL(file);
  });
}

function ClothingForm({ clothing, onClose }) {
  const dispatch = useDispatch();
  const isEditing = Boolean(clothing);

  const startImage = clothing && clothing.image ? clothing.image : "";
  const startIsUpload = startImage.startsWith("data:");

  const [values, setValues] = useState({
    name: clothing ? clothing.name : "",
    category: clothing ? clothing.category : "",
    color: clothing ? clothing.color : "",
    season: clothing ? clothing.season : "",
    description: clothing ? clothing.description : "",
  });
  const [imageMode, setImageMode] = useState(
    startImage && !startIsUpload ? "url" : "upload"
  );
  const [imageUrl, setImageUrl] = useState(
    startImage && !startIsUpload ? startImage : ""
  );
  const [imageData, setImageData] = useState(startIsUpload ? startImage : "");
  const [imageLoading, setImageLoading] = useState(false);
  const [previewFailed, setPreviewFailed] = useState(false);
  const [formErrors, setFormErrors] = useState({});

  const previewSrc = imageMode === "url" ? imageUrl.trim() : imageData;

  function handleChange(event) {
    setValues({ ...values, [event.target.name]: event.target.value });
  }

  function handleUrlChange(event) {
    setImageUrl(event.target.value);
    setPreviewFailed(false);
  }

  function handleModeChange(mode) {
    setImageMode(mode);
    setPreviewFailed(false);
    setFormErrors({ ...formErrors, image: "" });
  }

  async function handleFileChange(event) {
    const file = event.target.files[0];

    if (!file) {
      return;
    }

    if (!file.type.startsWith("image/")) {
      setFormErrors({
        ...formErrors,
        image: "Le fichier choisi n'est pas une image.",
      });
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setFormErrors({
        ...formErrors,
        image: "L'image est trop lourde (10 Mo maximum).",
      });
      return;
    }

    setImageLoading(true);

    try {
      const resizedImage = await resizeImage(file);
      setImageData(resizedImage);
      setPreviewFailed(false);
      setFormErrors((previous) => ({ ...previous, image: "" }));
    } catch (error) {
      setFormErrors((previous) => ({
        ...previous,
        image: "Impossible de lire cette image.",
      }));
    }

    setImageLoading(false);
  }

  function handleRemoveImage() {
    setImageUrl("");
    setImageData("");
    setPreviewFailed(false);
  }

  function validateForm() {
    const newErrors = {};

    if (!values.name.trim()) {
      newErrors.name = "Le nom est obligatoire.";
    } else if (values.name.trim().length < 2) {
      newErrors.name = "Le nom doit contenir au moins 2 caractères.";
    }

    if (!values.category) {
      newErrors.category = "Choisissez une catégorie.";
    }

    if (!values.color) {
      newErrors.color = "Choisissez une couleur.";
    }

    if (!values.season) {
      newErrors.season = "Choisissez une saison.";
    }

    if (
      imageMode === "url" &&
      imageUrl.trim() &&
      !/^https?:\/\/\S+$/i.test(imageUrl.trim())
    ) {
      newErrors.image = "Le lien doit commencer par http:// ou https://.";
    }

    return newErrors;
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (imageLoading) {
      return;
    }

    const newErrors = validateForm();
    setFormErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    const clothingData = {
      ...values,
      image: imageMode === "url" ? imageUrl.trim() : imageData,
    };

    if (isEditing) {
      dispatch(updateClothing({ id: clothing.id, ...clothingData }));
    } else {
      dispatch(addClothing(clothingData));
    }

    onClose();
  }

  return (
    <form className="clothing-form" onSubmit={handleSubmit} noValidate>
      <div className="form-group">
        <label htmlFor="clothing-name">Nom du vêtement</label>
        <input
          id="clothing-name"
          name="name"
          type="text"
          placeholder="Ex : Chemise en lin blanche"
          value={values.name}
          className={formErrors.name ? "input-error" : ""}
          onChange={handleChange}
        />
        {formErrors.name && (
          <span className="error-text">{formErrors.name}</span>
        )}
      </div>

      <div className="clothing-form-row">
        <div className="form-group">
          <label htmlFor="clothing-category">Catégorie</label>
          <select
            id="clothing-category"
            name="category"
            value={values.category}
            className={formErrors.category ? "input-error" : ""}
            onChange={handleChange}
          >
            <option value="">Choisir...</option>
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          {formErrors.category && (
            <span className="error-text">{formErrors.category}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="clothing-season">Saison</label>
          <select
            id="clothing-season"
            name="season"
            value={values.season}
            className={formErrors.season ? "input-error" : ""}
            onChange={handleChange}
          >
            <option value="">Choisir...</option>
            {SEASONS.map((season) => (
              <option key={season} value={season}>
                {season}
              </option>
            ))}
          </select>
          {formErrors.season && (
            <span className="error-text">{formErrors.season}</span>
          )}
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="clothing-color">Couleur</label>
        <div className="clothing-form-color">
          <span
            className="clothing-form-color-dot"
            style={{
              backgroundColor: values.color
                ? getColorHex(values.color)
                : "transparent",
            }}
          ></span>
          <select
            id="clothing-color"
            name="color"
            value={values.color}
            className={formErrors.color ? "input-error" : ""}
            onChange={handleChange}
          >
            <option value="">Choisir...</option>
            {COLORS.map((color) => (
              <option key={color.name} value={color.name}>
                {color.name}
              </option>
            ))}
          </select>
        </div>
        {formErrors.color && (
          <span className="error-text">{formErrors.color}</span>
        )}
      </div>

      <div className="form-group">
        <label>Image (facultative)</label>

        <div className="clothing-form-tabs">
          <button
            type="button"
            className={
              imageMode === "upload"
                ? "clothing-form-tab clothing-form-tab-active"
                : "clothing-form-tab"
            }
            onClick={() => handleModeChange("upload")}
          >
            Importer une photo
          </button>
          <button
            type="button"
            className={
              imageMode === "url"
                ? "clothing-form-tab clothing-form-tab-active"
                : "clothing-form-tab"
            }
            onClick={() => handleModeChange("url")}
          >
            Lien (URL)
          </button>
        </div>

        {imageMode === "upload" ? (
          <input
            type="file"
            accept="image/*"
            className="clothing-form-file"
            onChange={handleFileChange}
          />
        ) : (
          <input
            type="text"
            placeholder="https://exemple.com/image.jpg"
            value={imageUrl}
            className={formErrors.image ? "input-error" : ""}
            onChange={handleUrlChange}
          />
        )}

        {imageLoading && (
          <span className="texte-gris">Traitement de l'image...</span>
        )}
        {formErrors.image && (
          <span className="error-text">{formErrors.image}</span>
        )}

        {previewSrc && (
          <div className="clothing-form-preview">
            {previewFailed ? (
              <p className="error-text">
                Cette image ne peut pas être affichée. Vérifiez le lien.
              </p>
            ) : (
              <img
                src={previewSrc}
                alt="Aperçu du vêtement"
                onError={() => setPreviewFailed(true)}
              />
            )}
            <button
              type="button"
              className="btn btn-secondary btn-small"
              onClick={handleRemoveImage}
            >
              Retirer l'image
            </button>
          </div>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="clothing-description">Description (facultative)</label>
        <textarea
          id="clothing-description"
          name="description"
          placeholder="Matière, marque, occasion idéale..."
          maxLength={200}
          value={values.description}
          onChange={handleChange}
        ></textarea>
      </div>

      <div className="clothing-form-actions">
        <button type="button" className="btn btn-secondary" onClick={onClose}>
          Annuler
        </button>
        <button
          type="submit"
          className="btn btn-primary"
          disabled={imageLoading}
        >
          {isEditing ? "Enregistrer les modifications" : "Ajouter à ma garde-robe"}
        </button>
      </div>
    </form>
  );
}

export default ClothingForm;
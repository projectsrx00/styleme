import { createSlice } from "@reduxjs/toolkit";
import {
  STORAGE_KEYS,
  loadArrayFromStorage,
  saveToStorage,
} from "../../utils/storage";

const initialState = {
  items: loadArrayFromStorage(STORAGE_KEYS.clothes),
  error: null,
};

function persistClothes(state) {
  const saved = saveToStorage(STORAGE_KEYS.clothes, state.items);
  state.error = saved
    ? null
    : "Impossible d'enregistrer : le stockage du navigateur est plein. Utilisez une image plus petite ou une URL.";
}

const clothesSlice = createSlice({
  name: "clothes",
  initialState,
  reducers: {
    addClothing(state, action) {
      const { name, category, color, season, image, description } =
        action.payload;

      const newClothing = {
        id: Date.now().toString(),
        name: name.trim(),
        category: category,
        color: color,
        season: season,
        image: image || "",
        description: description ? description.trim() : "",
        createdAt: new Date().toISOString(),
      };

      state.items.push(newClothing);
      persistClothes(state);
    },

    updateClothing(state, action) {
      const { id, name, category, color, season, image, description } =
        action.payload;
      const index = state.items.findIndex((item) => item.id === id);

      if (index === -1) {
        return;
      }

      state.items[index] = {
        ...state.items[index],
        name: name.trim(),
        category: category,
        color: color,
        season: season,
        image: image || "",
        description: description ? description.trim() : "",
      };
      persistClothes(state);
    },

    deleteClothing(state, action) {
      const idToDelete = action.payload;
      state.items = state.items.filter((item) => item.id !== idToDelete);
      persistClothes(state);
    },

    clearClothesError(state) {
      state.error = null;
    },
  },
});

export const {
  addClothing,
  updateClothing,
  deleteClothing,
  clearClothesError,
} = clothesSlice.actions;

export default clothesSlice.reducer;
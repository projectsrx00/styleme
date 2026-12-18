import { createSlice } from "@reduxjs/toolkit";
import {
  STORAGE_KEYS,
  loadArrayFromStorage,
  saveToStorage,
} from "../../utils/storage";
import { deleteOutfit } from "./outfitsSlice";

const initialState = {
  ids: loadArrayFromStorage(STORAGE_KEYS.favorites),
};

function persistFavorites(state) {
  saveToStorage(STORAGE_KEYS.favorites, state.ids);
}

const favoritesSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    addFavorite(state, action) {
      const outfitId = action.payload;
      if (!state.ids.includes(outfitId)) {
        state.ids.push(outfitId);
        persistFavorites(state);
      }
    },

    removeFavorite(state, action) {
      const outfitId = action.payload;
      state.ids = state.ids.filter((id) => id !== outfitId);
      persistFavorites(state);
    },

    toggleFavorite(state, action) {
      const outfitId = action.payload;
      if (state.ids.includes(outfitId)) {
        state.ids = state.ids.filter((id) => id !== outfitId);
      } else {
        state.ids.push(outfitId);
      }
      persistFavorites(state);
    },
  },
  extraReducers: (builder) => {
    builder.addCase(deleteOutfit, (state, action) => {
      const deletedOutfitId = action.payload;
      state.ids = state.ids.filter((id) => id !== deletedOutfitId);
      persistFavorites(state);
    });
  },
});

export const { addFavorite, removeFavorite, toggleFavorite } =
  favoritesSlice.actions;

export default favoritesSlice.reducer;
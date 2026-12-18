import { createSlice } from "@reduxjs/toolkit";
import {
  STORAGE_KEYS,
  loadArrayFromStorage,
  saveToStorage,
} from "../../utils/storage";
import { deleteClothing } from "./clothesSlice";

const initialState = {
  items: loadArrayFromStorage(STORAGE_KEYS.outfits),
  error: null,
};

function persistOutfits(state) {
  const saved = saveToStorage(STORAGE_KEYS.outfits, state.items);
  state.error = saved
    ? null
    : "Impossible d'enregistrer les tenues : le stockage du navigateur est plein.";
}

const outfitsSlice = createSlice({
  name: "outfits",
  initialState,
  reducers: {
    addOutfit(state, action) {
      const { name, clothesIds, occasion, style } = action.payload;

      const newOutfit = {
        id: Date.now().toString(),
        name: name.trim(),
        clothesIds: [...clothesIds],
        occasion: occasion,
        style: style,
        createdAt: new Date().toISOString(),
      };

      state.items.push(newOutfit);
      persistOutfits(state);
    },

    updateOutfit(state, action) {
      const { id, name, clothesIds, occasion, style } = action.payload;
      const index = state.items.findIndex((item) => item.id === id);

      if (index === -1) {
        return;
      }

      state.items[index] = {
        ...state.items[index],
        name: name.trim(),
        clothesIds: [...clothesIds],
        occasion: occasion,
        style: style,
      };
      persistOutfits(state);
    },

    deleteOutfit(state, action) {
      const idToDelete = action.payload;
      state.items = state.items.filter((item) => item.id !== idToDelete);
      persistOutfits(state);
    },

    clearOutfitsError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(deleteClothing, (state, action) => {
      const deletedClothingId = action.payload;
      state.items.forEach((outfit) => {
        outfit.clothesIds = outfit.clothesIds.filter(
          (clothingId) => clothingId !== deletedClothingId
        );
      });
      persistOutfits(state);
    });
  },
});

export const { addOutfit, updateOutfit, deleteOutfit, clearOutfitsError } =
  outfitsSlice.actions;

export default outfitsSlice.reducer;
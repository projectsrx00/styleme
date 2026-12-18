import { createSlice } from "@reduxjs/toolkit";
import {
  STORAGE_KEYS,
  loadArrayFromStorage,
  saveToStorage,
} from "../../utils/storage";
import { deleteOutfit } from "./outfitsSlice";

const initialState = {
  items: loadArrayFromStorage(STORAGE_KEYS.collections),
};

function persistCollections(state) {
  saveToStorage(STORAGE_KEYS.collections, state.items);
}

const collectionsSlice = createSlice({
  name: "collections",
  initialState,
  reducers: {
    addCollection(state, action) {
      const { name, description } = action.payload;

      const newCollection = {
        id: Date.now().toString(),
        name: name.trim(),
        description: description ? description.trim() : "",
        outfitIds: [],
        createdAt: new Date().toISOString(),
      };

      state.items.push(newCollection);
      persistCollections(state);
    },

    updateCollection(state, action) {
      const { id, name, description } = action.payload;
      const collection = state.items.find((item) => item.id === id);

      if (!collection) {
        return;
      }

      collection.name = name.trim();
      collection.description = description ? description.trim() : "";
      persistCollections(state);
    },

    deleteCollection(state, action) {
      const idToDelete = action.payload;
      state.items = state.items.filter((item) => item.id !== idToDelete);
      persistCollections(state);
    },

    addOutfitToCollection(state, action) {
      const { collectionId, outfitId } = action.payload;
      const collection = state.items.find((item) => item.id === collectionId);

      if (!collection) {
        return;
      }

      if (!collection.outfitIds.includes(outfitId)) {
        collection.outfitIds.push(outfitId);
        persistCollections(state);
      }
    },

    removeOutfitFromCollection(state, action) {
      const { collectionId, outfitId } = action.payload;
      const collection = state.items.find((item) => item.id === collectionId);

      if (!collection) {
        return;
      }

      collection.outfitIds = collection.outfitIds.filter(
        (id) => id !== outfitId
      );
      persistCollections(state);
    },
  },
  extraReducers: (builder) => {
    builder.addCase(deleteOutfit, (state, action) => {
      const deletedOutfitId = action.payload;
      state.items.forEach((collection) => {
        collection.outfitIds = collection.outfitIds.filter(
          (id) => id !== deletedOutfitId
        );
      });
      persistCollections(state);
    });
  },
});

export const {
  addCollection,
  updateCollection,
  deleteCollection,
  addOutfitToCollection,
  removeOutfitFromCollection,
} = collectionsSlice.actions;

export default collectionsSlice.reducer;
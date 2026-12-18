import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import clothesReducer from "./slices/clothesSlice";
import outfitsReducer from "./slices/outfitsSlice";
import favoritesReducer from "./slices/favoritesSlice";
import collectionsReducer from "./slices/collectionsSlice";
import calendarReducer from "./slices/calendarSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    clothes: clothesReducer,
    outfits: outfitsReducer,
    favorites: favoritesReducer,
    collections: collectionsReducer,
    calendar: calendarReducer,
  },
});

export default store;
import { createSlice } from "@reduxjs/toolkit";
import {
  STORAGE_KEYS,
  loadArrayFromStorage,
  saveToStorage,
} from "../../utils/storage";
import { deleteOutfit } from "./outfitsSlice";

const initialState = {
  items: loadArrayFromStorage(STORAGE_KEYS.calendar),
};

function persistCalendar(state) {
  saveToStorage(STORAGE_KEYS.calendar, state.items);
}

const calendarSlice = createSlice({
  name: "calendar",
  initialState,
  reducers: {
    addPlanning(state, action) {
      const { date, outfitId, note } = action.payload;

      const newPlanning = {
        id: Date.now().toString(),
        date: date,
        outfitId: outfitId,
        note: note ? note.trim() : "",
      };

      state.items.push(newPlanning);
      persistCalendar(state);
    },

    updatePlanning(state, action) {
      const { id, date, outfitId, note } = action.payload;
      const index = state.items.findIndex((item) => item.id === id);

      if (index === -1) {
        return;
      }

      state.items[index] = {
        ...state.items[index],
        date: date,
        outfitId: outfitId,
        note: note ? note.trim() : "",
      };
      persistCalendar(state);
    },

    deletePlanning(state, action) {
      const idToDelete = action.payload;
      state.items = state.items.filter((item) => item.id !== idToDelete);
      persistCalendar(state);
    },
  },
  extraReducers: (builder) => {
    builder.addCase(deleteOutfit, (state, action) => {
      const deletedOutfitId = action.payload;
      state.items = state.items.filter(
        (item) => item.outfitId !== deletedOutfitId
      );
      persistCalendar(state);
    });
  },
});

export const { addPlanning, updatePlanning, deletePlanning } =
  calendarSlice.actions;

export default calendarSlice.reducer;
import { createSlice } from "@reduxjs/toolkit";
import {
  STORAGE_KEYS,
  loadArrayFromStorage,
  loadFromStorage,
  saveToStorage,
  removeFromStorage,
  loadFromSessionStorage,
  saveToSessionStorage,
  removeFromSessionStorage,
} from "../../utils/storage";

function loadSavedUser() {
  const rememberedUser = loadFromStorage(STORAGE_KEYS.session, null);
  if (rememberedUser && rememberedUser.id) {
    return rememberedUser;
  }
  const sessionUser = loadFromSessionStorage(STORAGE_KEYS.session, null);
  if (sessionUser && sessionUser.id) {
    return sessionUser;
  }
  return null;
}

const savedUser = loadSavedUser();

const initialState = {
  user: savedUser,
  isAuthenticated: savedUser !== null,
  error: null,
  successMessage: null,
};

function clearSavedSession() {
  removeFromStorage(STORAGE_KEYS.session);
  removeFromSessionStorage(STORAGE_KEYS.session);
}

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    registerUser(state, action) {
      const { name, email, password } = action.payload;
      const cleanEmail = email.trim().toLowerCase();
      const users = loadArrayFromStorage(STORAGE_KEYS.users);
      const emailExists = users.some((user) => user.email === cleanEmail);

      if (emailExists) {
        state.error = "Un compte existe déjà avec cet email.";
        state.successMessage = null;
        return;
      }

      const newUser = {
        id: Date.now().toString(),
        name: name.trim(),
        email: cleanEmail,
        password: password,
      };

      users.push(newUser);
      saveToStorage(STORAGE_KEYS.users, users);
      state.error = null;
      state.successMessage =
        "Compte créé avec succès. Vous pouvez maintenant vous connecter.";
    },

    loginUser(state, action) {
      const { email, password, remember } = action.payload;
      const cleanEmail = email.trim().toLowerCase();
      const users = loadArrayFromStorage(STORAGE_KEYS.users);
      const foundUser = users.find(
        (user) => user.email === cleanEmail && user.password === password
      );

      if (!foundUser) {
        state.error = "Email ou mot de passe incorrect.";
        state.successMessage = null;
        state.isAuthenticated = false;
        state.user = null;
        return;
      }

      const sessionUser = {
        id: foundUser.id,
        name: foundUser.name,
        email: foundUser.email,
      };

      clearSavedSession();
      if (remember) {
        saveToStorage(STORAGE_KEYS.session, sessionUser);
      } else {
        saveToSessionStorage(STORAGE_KEYS.session, sessionUser);
      }

      state.user = sessionUser;
      state.isAuthenticated = true;
      state.error = null;
      state.successMessage = null;
    },

    logoutUser(state) {
      clearSavedSession();
      state.user = null;
      state.isAuthenticated = false;
      state.error = null;
      state.successMessage = null;
    },

    resetPassword(state, action) {
      const { email, newPassword } = action.payload;
      const cleanEmail = email.trim().toLowerCase();
      const users = loadArrayFromStorage(STORAGE_KEYS.users);
      const userIndex = users.findIndex((user) => user.email === cleanEmail);

      if (userIndex === -1) {
        state.error = "Aucun compte n'est associé à cet email.";
        state.successMessage = null;
        return;
      }

      users[userIndex].password = newPassword;
      saveToStorage(STORAGE_KEYS.users, users);
      state.error = null;
      state.successMessage =
        "Mot de passe modifié avec succès. Vous pouvez vous connecter.";
    },

    clearAuthMessages(state) {
      state.error = null;
      state.successMessage = null;
    },
  },
});

export const {
  registerUser,
  loginUser,
  logoutUser,
  resetPassword,
  clearAuthMessages,
} = authSlice.actions;

export default authSlice.reducer;
export const STORAGE_KEYS = {
  users: "styleme_users",
  session: "styleme_session",
  clothes: "styleme_clothes",
  outfits: "styleme_outfits",
  favorites: "styleme_favorites",
  collections: "styleme_collections",
  calendar: "styleme_calendar",
};

export function loadFromStorage(key, defaultValue) {
  try {
    const savedValue = localStorage.getItem(key);
    if (savedValue === null) {
      return defaultValue;
    }
    return JSON.parse(savedValue);
  } catch (error) {
    return defaultValue;
  }
}

export function loadArrayFromStorage(key) {
  const value = loadFromStorage(key, []);
  return Array.isArray(value) ? value : [];
}

export function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    return false;
  }
}

export function removeFromStorage(key) {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    return;
  }
}

export function loadFromSessionStorage(key, defaultValue) {
  try {
    const savedValue = sessionStorage.getItem(key);
    if (savedValue === null) {
      return defaultValue;
    }
    return JSON.parse(savedValue);
  } catch (error) {
    return defaultValue;
  }
}

export function saveToSessionStorage(key, value) {
  try {
    sessionStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    return false;
  }
}

export function removeFromSessionStorage(key) {
  try {
    sessionStorage.removeItem(key);
  } catch (error) {
    return;
  }
}
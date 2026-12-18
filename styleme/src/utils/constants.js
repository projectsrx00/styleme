export const CATEGORIES = [
  "Hauts",
  "Bas",
  "Robes",
  "Vestes",
  "Chaussures",
  "Accessoires",
];

export const ALL_SEASONS = "Toutes saisons";

export const SEASONS = ["Printemps", "Été", "Automne", "Hiver", ALL_SEASONS];

export const COLORS = [
  { name: "Noir", hex: "#1f1f1f" },
  { name: "Blanc", hex: "#ffffff" },
  { name: "Beige", hex: "#d8c3a5" },
  { name: "Gris", hex: "#9a9a9a" },
  { name: "Bordeaux", hex: "#64313e" },
  { name: "Rose", hex: "#f2a7b8" },
  { name: "Rouge", hex: "#c62828" },
  { name: "Bleu", hex: "#3f6fb5" },
  { name: "Vert", hex: "#4f8a5b" },
  { name: "Jaune", hex: "#f0c93b" },
  { name: "Marron", hex: "#7a5236" },
  { name: "Autre", hex: "#cfcfcf" },
];

export const OCCASIONS = [
  "Quotidien",
  "Travail",
  "Soirée",
  "Sport",
  "Cérémonie",
];

export const STYLES = ["Classique", "Casual", "Chic", "Sportif", "Bohème"];

export const IMAGE_MAX_DIMENSION = 600;

export const IMAGE_QUALITY = 0.7;

export function getColorHex(colorName) {
  const found = COLORS.find((color) => color.name === colorName);
  return found ? found.hex : "#cfcfcf";
}
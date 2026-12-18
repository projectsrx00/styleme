import React from "react";
import { NavLink } from "react-router-dom";
import "./Sidebar.css";

const menuItems = [
  { path: "/dashboard", label: "Tableau de bord", icon: "🏠" },
  { path: "/closet", label: "Ma garde-robe", icon: "👗" },
  { path: "/outfit-creator", label: "Créer une tenue", icon: "✨" },
  { path: "/my-outfits", label: "Mes tenues", icon: "💖" },
  { path: "/smart-stylist", label: "Styliste intelligent", icon: "🪄" },
  { path: "/calendar", label: "Calendrier", icon: "📅" },
  { path: "/collections", label: "Collections", icon: "🗂️" },
  { path: "/about", label: "À propos", icon: "ℹ️" },
];

function Sidebar({ isOpen, onClose }) {
  return (
    <>
      <div
        className={isOpen ? "sidebar-backdrop sidebar-backdrop-visible" : "sidebar-backdrop"}
        onClick={onClose}
      ></div>

      <aside className={isOpen ? "sidebar sidebar-open" : "sidebar"}>
        <div className="sidebar-brand">
          <span className="sidebar-brand-name">StyleMe</span>
          <span className="sidebar-brand-tagline">Votre garde-robe virtuelle</span>
        </div>

        <nav className="sidebar-nav">
          <ul>
            {menuItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className="sidebar-link"
                  activeClassName="sidebar-link-active"
                  onClick={onClose}
                >
                  <span className="sidebar-link-icon">{item.icon}</span>
                  <span>{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
}

export default Sidebar;
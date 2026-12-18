import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { useHistory } from "react-router-dom";
import { logoutUser } from "../../redux/slices/authSlice";
import "./Header.css";

function Header({ onMenuClick }) {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const history = useHistory();

  const userName = user ? user.name : "";
  const firstName = userName.split(" ")[0];
  const initial = userName ? userName.charAt(0).toUpperCase() : "?";

  function handleLogout() {
    dispatch(logoutUser());
    history.push("/login");
  }

  return (
    <header className="header">
      <div className="header-left">
        <button
          type="button"
          className="header-menu-button"
          onClick={onMenuClick}
          aria-label="Ouvrir le menu"
        >
          ☰
        </button>
        <p className="header-greeting">
          Bonjour, <span className="header-greeting-name">{firstName}</span> 👋
        </p>
      </div>

      <div className="header-right">
        <div className="header-user">
          <span className="header-avatar">{initial}</span>
          <span className="header-user-name">{userName}</span>
        </div>
        <button
          type="button"
          className="btn btn-secondary btn-small"
          onClick={handleLogout}
        >
          Déconnexion
        </button>
      </div>
    </header>
  );
}

export default Header;
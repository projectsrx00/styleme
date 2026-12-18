import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, Redirect, useHistory } from "react-router-dom";
import { registerUser, clearAuthMessages } from "../redux/slices/authSlice";
import "./Login.css";
import "./Register.css";

function Register() {
  const dispatch = useDispatch();
  const history = useHistory();
  const { isAuthenticated, error, successMessage } = useSelector(
    (state) => state.auth
  );

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [formErrors, setFormErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    dispatch(clearAuthMessages());
  }, [dispatch]);

  useEffect(() => {
    if (submitted && successMessage) {
      history.push("/login");
    }
  }, [submitted, successMessage, history]);

  function validateForm() {
    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = "Le nom est obligatoire.";
    } else if (name.trim().length < 2) {
      newErrors.name = "Le nom doit contenir au moins 2 caractères.";
    }

    if (!email.trim()) {
      newErrors.email = "L'email est obligatoire.";
    } else if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      newErrors.email = "Le format de l'email est invalide.";
    }

    if (!password) {
      newErrors.password = "Le mot de passe est obligatoire.";
    } else if (password.length < 6) {
      newErrors.password =
        "Le mot de passe doit contenir au moins 6 caractères.";
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = "Veuillez confirmer le mot de passe.";
    } else if (confirmPassword !== password) {
      newErrors.confirmPassword = "Les mots de passe ne correspondent pas.";
    }

    return newErrors;
  }

  function handleSubmit(event) {
    event.preventDefault();
    const newErrors = validateForm();
    setFormErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    setSubmitted(true);
    dispatch(registerUser({ name, email, password }));
  }

  if (isAuthenticated) {
    return <Redirect to="/dashboard" />;
  }

  return (
    <div className="login-page">
      <div className="login-visual">
        <h1 className="login-visual-title">StyleMe</h1>
        <p className="login-visual-text">
          Rejoignez StyleMe et donnez à chaque vêtement la place qu'il mérite
          dans votre garde-robe.
        </p>
      </div>

      <div className="login-form-side">
        <form
          className="login-card register-card"
          onSubmit={handleSubmit}
          noValidate
        >
          <h2 className="login-title">Créer un compte</h2>
          <p className="login-subtitle">
            Quelques informations suffisent pour commencer.
          </p>

          {error && <div className="auth-alert auth-alert-error">{error}</div>}

          <div className="form-group">
            <label htmlFor="register-name">Nom complet</label>
            <input
              id="register-name"
              type="text"
              placeholder="Votre nom et prénom"
              value={name}
              className={formErrors.name ? "input-error" : ""}
              onChange={(event) => setName(event.target.value)}
            />
            {formErrors.name && (
              <span className="error-text">{formErrors.name}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="register-email">Email</label>
            <input
              id="register-email"
              type="email"
              placeholder="exemple@email.com"
              value={email}
              className={formErrors.email ? "input-error" : ""}
              onChange={(event) => setEmail(event.target.value)}
            />
            {formErrors.email && (
              <span className="error-text">{formErrors.email}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="register-password">Mot de passe</label>
            <div className="password-field">
              <input
                id="register-password"
                type={showPassword ? "text" : "password"}
                placeholder="Au moins 6 caractères"
                value={password}
                className={formErrors.password ? "input-error" : ""}
                onChange={(event) => setPassword(event.target.value)}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Masquer" : "Afficher"}
              </button>
            </div>
            {formErrors.password && (
              <span className="error-text">{formErrors.password}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="register-confirm">Confirmer le mot de passe</label>
            <div className="password-field">
              <input
                id="register-confirm"
                type={showPassword ? "text" : "password"}
                placeholder="Retapez le mot de passe"
                value={confirmPassword}
                className={formErrors.confirmPassword ? "input-error" : ""}
                onChange={(event) => setConfirmPassword(event.target.value)}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Masquer" : "Afficher"}
              </button>
            </div>
            {formErrors.confirmPassword && (
              <span className="error-text">{formErrors.confirmPassword}</span>
            )}
          </div>

          <button type="submit" className="btn btn-primary btn-block">
            Créer mon compte
          </button>

          <p className="login-footer">
            Vous avez déjà un compte ? <Link to="/login">Se connecter</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Register;
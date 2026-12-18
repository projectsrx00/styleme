import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, Redirect, useHistory } from "react-router-dom";
import { resetPassword, clearAuthMessages } from "../redux/slices/authSlice";
import "./Login.css";
import "./ForgotPassword.css";

function ForgotPassword() {
  const dispatch = useDispatch();
  const history = useHistory();
  const { isAuthenticated, error, successMessage } = useSelector(
    (state) => state.auth
  );

  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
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

    if (!email.trim()) {
      newErrors.email = "L'email est obligatoire.";
    } else if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      newErrors.email = "Le format de l'email est invalide.";
    }

    if (!newPassword) {
      newErrors.newPassword = "Le nouveau mot de passe est obligatoire.";
    } else if (newPassword.length < 6) {
      newErrors.newPassword =
        "Le mot de passe doit contenir au moins 6 caractères.";
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = "Veuillez confirmer le mot de passe.";
    } else if (confirmPassword !== newPassword) {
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
    dispatch(resetPassword({ email, newPassword }));
  }

  if (isAuthenticated) {
    return <Redirect to="/dashboard" />;
  }

  return (
    <div className="login-page">
      <div className="login-visual">
        <h1 className="login-visual-title">StyleMe</h1>
        <p className="login-visual-text">
          Un oubli, ça arrive. Retrouvez l'accès à votre garde-robe en quelques
          secondes.
        </p>
      </div>

      <div className="login-form-side">
        <form
          className="login-card forgot-card"
          onSubmit={handleSubmit}
          noValidate
        >
          <h2 className="login-title">Mot de passe oublié</h2>
          <p className="login-subtitle">
            Saisissez l'email de votre compte et choisissez un nouveau mot de
            passe.
          </p>

          {error && <div className="auth-alert auth-alert-error">{error}</div>}

          <div className="form-group">
            <label htmlFor="forgot-email">Email</label>
            <input
              id="forgot-email"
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
            <label htmlFor="forgot-password">Nouveau mot de passe</label>
            <div className="password-field">
              <input
                id="forgot-password"
                type={showPassword ? "text" : "password"}
                placeholder="Au moins 6 caractères"
                value={newPassword}
                className={formErrors.newPassword ? "input-error" : ""}
                onChange={(event) => setNewPassword(event.target.value)}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Masquer" : "Afficher"}
              </button>
            </div>
            {formErrors.newPassword && (
              <span className="error-text">{formErrors.newPassword}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="forgot-confirm">Confirmer le mot de passe</label>
            <div className="password-field">
              <input
                id="forgot-confirm"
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
            Modifier le mot de passe
          </button>

          <p className="login-footer">
            Vous vous en souvenez ? <Link to="/login">Retour à la connexion</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default ForgotPassword;
import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, Redirect, useLocation } from "react-router-dom";
import { loginUser, clearAuthMessages } from "../redux/slices/authSlice";
import loginImage from "../images/Gemini_Generated_Image_f316a0428e9834ff.jpeg";
import "./Login.css";

function Login() {
  const dispatch = useDispatch();
  const location = useLocation();

  const { isAuthenticated, error, successMessage } = useSelector(
    (state) => state.auth
  );

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formErrors, setFormErrors] = useState({});

  useEffect(() => {
    return () => {
      dispatch(clearAuthMessages());
    };
  }, [dispatch]);

  function validateForm() {
    const newErrors = {};

    if (!email.trim()) {
      newErrors.email = "L'email est obligatoire.";
    } else if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      newErrors.email = "Le format de l'email est invalide.";
    }

    if (!password) {
      newErrors.password = "Le mot de passe est obligatoire.";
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

    dispatch(loginUser({ email, password, remember }));
  }

  if (isAuthenticated) {
    const destination =
      location.state && location.state.from
        ? location.state.from
        : { pathname: "/dashboard" };

    return <Redirect to={destination} />;
  }

  return (
    <div className="login-page">
      <div
        className="login-visual"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)), url(${loginImage})`,
        }}
      >
        <h1 className="login-visual-title">StyleMe</h1>
        <p className="login-visual-text">
          Organisez votre garde-robe, créez vos plus belles tenues et trouvez
          l'inspiration chaque jour.
        </p>
      </div>

      <div className="login-form-side">
        <form className="login-card" onSubmit={handleSubmit} noValidate>
          <h2 className="login-title">Bon retour parmi nous</h2>
          <p className="login-subtitle">
            Connectez-vous pour accéder à votre garde-robe.
          </p>

          {successMessage && (
            <div className="auth-alert auth-alert-success">
              {successMessage}
            </div>
          )}

          {error && <div className="auth-alert auth-alert-error">{error}</div>}

          <div className="form-group">
            <label htmlFor="login-email">Email</label>
            <input
              id="login-email"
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
            <label htmlFor="login-password">Mot de passe</label>
            <div className="password-field">
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                placeholder="Votre mot de passe"
                value={password}
                className={formErrors.password ? "input-error" : ""}
                onChange={(event) => setPassword(event.target.value)}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword((visible) => !visible)}
                aria-label={
                  showPassword
                    ? "Masquer le mot de passe"
                    : "Afficher le mot de passe"
                }
              >
                {showPassword ? "Masquer" : "Afficher"}
              </button>
            </div>
            {formErrors.password && (
              <span className="error-text">{formErrors.password}</span>
            )}
          </div>

          <div className="login-options">
            <label className="remember-label" htmlFor="login-remember">
              <input
                id="login-remember"
                type="checkbox"
                checked={remember}
                onChange={(event) => setRemember(event.target.checked)}
              />
              Se souvenir de moi
            </label>

            <Link to="/forgot-password">Mot de passe oublié ?</Link>
          </div>

          <button type="submit" className="btn btn-primary btn-block">
            Se connecter
          </button>

          <p className="login-footer">
            Pas encore de compte ? <Link to="/register">Créer un compte</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;

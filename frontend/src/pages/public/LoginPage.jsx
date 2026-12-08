import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";

import {
  Truck,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ArrowRight,
  ShieldCheck,
  AlertCircle,
  LoaderCircle,
} from "lucide-react";

import { useAuth } from "../../auth/AuthContext";

function LoginPage() {
  const { login, isAuthenticated } = useAuth();

  const location = useLocation();

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const redirectTo = location.state?.from?.pathname || "/dashboard";

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");

    if (!formData.username.trim() || !formData.password) {
      setError("Please enter your username and password.");
      return;
    }

    try {
      setLoading(true);

      await login({
        username: formData.username.trim(),
        password: formData.password,
      });

      // AuthContext handles authentication state.
      // Redirect is handled by the component below.
    } catch (err) {
      const status = err.response?.status;

      if (!err.response) {
        setError(
          "Unable to connect to TruckPlan AI. Please check whether the backend server is running."
        );
      } else if (status === 401) {
        setError("Invalid username or password.");
      } else if (status === 403) {
        setError("Your account does not have permission to sign in.");
      } else {
        setError(
          err.response?.data?.message ||
            "Login failed. Please try again."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">

      {/* LEFT BRAND PANEL */}

      <section className="auth-brand-panel">

        <Link to="/" className="auth-brand-logo">
          <span className="auth-brand-icon">
            <Truck size={25} />
          </span>

          <span>
            TruckPlan <strong>AI</strong>
          </span>
        </Link>

        <div className="auth-brand-content">

          <span className="auth-brand-eyebrow">
            TRANSPORTATION MANAGEMENT
          </span>

          <h1>
            Your Logistics Operations.
            <span> One Connected Platform.</span>
          </h1>

          <p>
            Manage orders, coordinate dispatch operations,
            monitor your fleet and track shipments through
            one connected workspace.
          </p>

          <div className="auth-brand-features">

            <div>
              <span className="auth-feature-check">
                <ShieldCheck size={18} />
              </span>

              <span>
                Centralized operational workspace
              </span>
            </div>

            <div>
              <span className="auth-feature-check">
                <ShieldCheck size={18} />
              </span>

              <span>
                Connected fleet and dispatch management
              </span>
            </div>

            <div>
              <span className="auth-feature-check">
                <ShieldCheck size={18} />
              </span>

              <span>
                Shipment visibility and reporting
              </span>
            </div>

          </div>

        </div>

        <div className="auth-brand-footer">
          © {new Date().getFullYear()} TruckPlan AI. All rights reserved.
        </div>

      </section>

      {/* RIGHT LOGIN PANEL */}

      <section className="auth-form-panel">

        <div className="auth-form-container">

          <div className="auth-mobile-brand">
            <Link to="/" className="auth-brand-logo">
              <span className="auth-brand-icon">
                <Truck size={23} />
              </span>

              <span>
                TruckPlan <strong>AI</strong>
              </span>
            </Link>
          </div>

          <div className="auth-heading">

            <span className="auth-form-eyebrow">
              WELCOME BACK
            </span>

            <h2>Sign in to your account</h2>

            <p>
              Enter your credentials to access your
              TruckPlan AI workspace.
            </p>

          </div>

          {error && (
            <div className="auth-error-message">
              <AlertCircle size={19} />

              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit}>

            {/* USERNAME */}

            <div className="auth-form-group">

              <label htmlFor="username">
                Username or Email
              </label>

              <div className="auth-input-wrapper">

                <Mail size={19} />

                <input
                  id="username"
                  name="username"
                  type="text"
                  placeholder="Enter your username or email"
                  value={formData.username}
                  onChange={handleChange}
                  autoComplete="username"
                  required
                />

              </div>

            </div>

            {/* PASSWORD */}

            <div className="auth-form-group">

              <div className="auth-label-row">
                <label htmlFor="password">
                  Password
                </label>
              </div>

              <div className="auth-input-wrapper">

                <LockKeyhole size={19} />

                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="auth-password-toggle"
                  onClick={() => setShowPassword((previous) => !previous)}
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                >
                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>

              </div>

            </div>

            {/* SUBMIT */}

            <button
              type="submit"
              className="auth-submit-button"
              disabled={loading}
            >

              {loading ? (
                <>
                  <LoaderCircle size={19} className="auth-spinner" />
                  Signing in...
                </>
              ) : (
                <>
                  Sign In
                  <ArrowRight size={18} />
                </>
              )}

            </button>

          </form>

          <div className="auth-divider">
            <span>NEW TO TRUCKPLAN AI?</span>
          </div>

          <Link
            to="/register"
            className="auth-secondary-button"
          >
            Create an Account
            <ArrowRight size={17} />
          </Link>

          <div className="auth-security-note">
            <ShieldCheck size={17} />

            <span>
              Access to your workspace is protected by
              account authentication.
            </span>
          </div>

          <div className="auth-back-link">
            <Link to="/">
              <ArrowRight size={15} className="auth-back-arrow" />
              Back to website
            </Link>
          </div>

        </div>

      </section>

    </div>
  );
}

export default LoginPage;

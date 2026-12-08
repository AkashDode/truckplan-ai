import { useState } from "react";
import { Link, Navigate } from "react-router-dom";

import {
  Truck,
  Eye,
  EyeOff,
  Building2,
  User,
  Mail,
  LockKeyhole,
  ArrowRight,
  ShieldCheck,
  AlertCircle,
  LoaderCircle,
  CheckCircle2,
} from "lucide-react";

import { useAuth } from "../../auth/AuthContext";

function RegisterPage() {
  const { register, isAuthenticated } = useAuth();

  const [formData, setFormData] = useState({
    companyName: "",
    firstName: "",
    lastName: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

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

  const validateForm = () => {
    if (
      !formData.companyName.trim() ||
      !formData.firstName.trim() ||
      !formData.lastName.trim() ||
      !formData.username.trim() ||
      !formData.email.trim() ||
      !formData.password
    ) {
      return "Please complete all required fields.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      return "Please enter a valid email address.";
    }

    if (formData.username.trim().length < 3) {
      return "Username must contain at least 3 characters.";
    }

    if (formData.password.length < 8) {
      return "Password must contain at least 8 characters.";
    }

    if (formData.password !== formData.confirmPassword) {
      return "Password and confirm password do not match.";
    }

    if (!agreeTerms) {
      return "Please accept the terms before creating your account.";
    }

    return "";
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");

    const validationError = validateForm();

    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setLoading(true);

      await register({
        companyName: formData.companyName.trim(),
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        username: formData.username.trim(),
        email: formData.email.trim(),
        password: formData.password,
      });

      // AuthContext handles the registration response
      // and authentication state.
    } catch (err) {
      const status = err.response?.status;

      if (!err.response) {
        setError(
          "Unable to connect to TruckPlan AI. Please check whether the backend server is running."
        );
      } else if (status === 409) {
        setError(
          "An account with these details may already exist. Please use different registration details."
        );
      } else if (status === 400) {
        setError(
          err.response?.data?.message ||
            "Please check your registration details."
        );
      } else {
        setError(
          err.response?.data?.message ||
            "Registration failed. Please try again."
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
            GET STARTED WITH TRUCKPLAN AI
          </span>

          <h1>
            Bring Your Logistics
            <span> Operations Together.</span>
          </h1>

          <p>
            Create your company workspace and explore
            a connected platform for managing orders,
            fleets, drivers, dispatches and shipments.
          </p>

          <div className="auth-brand-features">

            <div>
              <span className="auth-feature-check">
                <CheckCircle2 size={18} />
              </span>

              <span>
                Create your company workspace
              </span>
            </div>

            <div>
              <span className="auth-feature-check">
                <CheckCircle2 size={18} />
              </span>

              <span>
                Organize transportation operations
              </span>
            </div>

            <div>
              <span className="auth-feature-check">
                <CheckCircle2 size={18} />
              </span>

              <span>
                Manage your operational team
              </span>
            </div>

          </div>

        </div>

        <div className="auth-brand-footer">
          © {new Date().getFullYear()} TruckPlan AI. All rights reserved.
        </div>

      </section>

      {/* RIGHT REGISTRATION PANEL */}

      <section className="auth-form-panel">

        <div className="auth-form-container register-form-container">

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
              CREATE YOUR WORKSPACE
            </span>

            <h2>Create your company account</h2>

            <p>
              Enter your details to get started with TruckPlan AI.
            </p>

          </div>

          {error && (
            <div className="auth-error-message">
              <AlertCircle size={19} />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit}>

            {/* COMPANY DETAILS */}

            <div className="register-form-section">

              <div className="register-section-heading">
                <Building2 size={19} />
                <h5>Company Information</h5>
              </div>

              <div className="auth-form-group">

                <label htmlFor="companyName">
                  Company Name *
                </label>

                <div className="auth-input-wrapper">
                  <Building2 size={19} />

                  <input
                    id="companyName"
                    name="companyName"
                    type="text"
                    placeholder="Enter your company name"
                    value={formData.companyName}
                    onChange={handleChange}
                    autoComplete="organization"
                    required
                  />
                </div>

              </div>

            </div>

            {/* PERSONAL DETAILS */}

            <div className="register-form-section">

              <div className="register-section-heading">
                <User size={19} />
                <h5>Administrator Details</h5>
              </div>

              <div className="row g-3">

                <div className="col-md-6">
                  <div className="auth-form-group">

                    <label htmlFor="firstName">
                      First Name *
                    </label>

                    <div className="auth-input-wrapper">
                      <User size={19} />

                      <input
                        id="firstName"
                        name="firstName"
                        type="text"
                        placeholder="First name"
                        value={formData.firstName}
                        onChange={handleChange}
                        autoComplete="given-name"
                        required
                      />
                    </div>

                  </div>
                </div>

                <div className="col-md-6">
                  <div className="auth-form-group">

                    <label htmlFor="lastName">
                      Last Name *
                    </label>

                    <div className="auth-input-wrapper">
                      <User size={19} />

                      <input
                        id="lastName"
                        name="lastName"
                        type="text"
                        placeholder="Last name"
                        value={formData.lastName}
                        onChange={handleChange}
                        autoComplete="family-name"
                        required
                      />
                    </div>

                  </div>
                </div>

              </div>

              <div className="auth-form-group">

                <label htmlFor="username">
                  Username *
                </label>

                <div className="auth-input-wrapper">
                  <User size={19} />

                  <input
                    id="username"
                    name="username"
                    type="text"
                    placeholder="Choose a username"
                    value={formData.username}
                    onChange={handleChange}
                    autoComplete="username"
                    minLength={3}
                    required
                  />
                </div>

              </div>

              <div className="auth-form-group">

                <label htmlFor="email">
                  Business Email *
                </label>

                <div className="auth-input-wrapper">
                  <Mail size={19} />

                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@company.com"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                    required
                  />
                </div>

              </div>

            </div>

            {/* PASSWORD DETAILS */}

            <div className="register-form-section">

              <div className="register-section-heading">
                <LockKeyhole size={19} />
                <h5>Security Information</h5>
              </div>

              <div className="auth-form-group">

                <label htmlFor="password">
                  Password *
                </label>

                <div className="auth-input-wrapper">
                  <LockKeyhole size={19} />

                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a password"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="new-password"
                    minLength={8}
                    required
                  />

                  <button
                    type="button"
                    className="auth-password-toggle"
                    onClick={() =>
                      setShowPassword((previous) => !previous)
                    }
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

                <span className="auth-field-hint">
                  Use at least 8 characters.
                </span>

              </div>

              <div className="auth-form-group">

                <label htmlFor="confirmPassword">
                  Confirm Password *
                </label>

                <div className="auth-input-wrapper">
                  <LockKeyhole size={19} />

                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    autoComplete="new-password"
                    required
                  />

                  <button
                    type="button"
                    className="auth-password-toggle"
                    onClick={() =>
                      setShowConfirmPassword((previous) => !previous)
                    }
                    aria-label={
                      showConfirmPassword
                        ? "Hide confirm password"
                        : "Show confirm password"
                    }
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </button>
                </div>

              </div>

            </div>

            {/* TERMS */}

            <label className="auth-terms-checkbox">

              <input
                type="checkbox"
                checked={agreeTerms}
                onChange={(event) => {
                  setAgreeTerms(event.target.checked);
                  setError("");
                }}
              />

              <span>
                I agree to the applicable terms of service
                and privacy policy.
              </span>

            </label>

            {/* SUBMIT */}

            <button
              type="submit"
              className="auth-submit-button"
              disabled={loading}
            >

              {loading ? (
                <>
                  <LoaderCircle size={19} className="auth-spinner" />
                  Creating Account...
                </>
              ) : (
                <>
                  Create Company Account
                  <ArrowRight size={18} />
                </>
              )}

            </button>

          </form>

          <div className="auth-divider">
            <span>ALREADY HAVE AN ACCOUNT?</span>
          </div>

          <Link
            to="/login"
            className="auth-secondary-button"
          >
            Sign In
            <ArrowRight size={17} />
          </Link>

          <div className="auth-security-note">
            <ShieldCheck size={17} />

            <span>
              Keep your account credentials secure.
              Company access should be managed by authorized users.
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

export default RegisterPage;

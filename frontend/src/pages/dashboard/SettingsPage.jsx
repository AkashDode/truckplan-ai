
import { useEffect, useState } from "react";

import {
  UserRound,
  Building2,
  ShieldCheck,
  SlidersHorizontal,
  Pencil,
  LockKeyhole,
  Save,
  LoaderCircle,
  CheckCircle2,
  AlertCircle,
  Mail,
  Phone,
  CalendarDays,
  Globe,
  Clock3,
  RefreshCw,
} from "lucide-react";

import Modal from "../../components/common/Modal";
import settingsApi from "../../api/settingsApi";
import { useAuth } from "../../auth/AuthContext";

const defaultPreferences = {
  dateFormat: "MM/DD/YYYY",
  timeZone: "America/New_York",
  compactView: false,
};

const getErrorMessage = (error) =>
  error.response?.data?.message ||
  error.response?.data?.error ||
  error.message ||
  "Something went wrong. Please try again.";

const tabs = [
  {
    id: "account",
    label: "My Account",
    description: "Personal information",
    icon: UserRound,
  },
  {
    id: "company",
    label: "Company Profile",
    description: "Business information",
    icon: Building2,
  },
  {
    id: "security",
    label: "Security",
    description: "Password and access",
    icon: ShieldCheck,
  },
  {
    id: "preferences",
    label: "Preferences",
    description: "Application settings",
    icon: SlidersHorizontal,
  },
];

export default function SettingsPage() {
  const { user, updateUser } = useAuth();

  const [activeTab, setActiveTab] = useState("account");

  const [account, setAccount] = useState(null);
  const [company, setCompany] = useState(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [modal, setModal] = useState("");

  const [accountForm, setAccountForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
  });

  const [companyForm, setCompanyForm] = useState({
    companyName: "",
    contactEmail: "",
    contactPhone: "",
  });

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [preferences, setPreferences] = useState(() => {
    try {
      const saved = localStorage.getItem("truckplan_preferences");

      return saved
        ? { ...defaultPreferences, ...JSON.parse(saved) }
        : defaultPreferences;
    } catch {
      return defaultPreferences;
    }
  });

  const isCompanyAdmin = [
    "COMPANY_ADMIN",
    "SUPER_ADMIN",
  ].includes(user?.role);

  const loadSettings = async () => {
    try {
      setLoading(true);
      setError("");

      const [accountData, companyData] = await Promise.all([
        settingsApi.getAccount(),
        settingsApi.getCompany(),
      ]);

      setAccount(accountData);
      setCompany(companyData);

      setAccountForm({
        firstName: accountData.firstName || "",
        lastName: accountData.lastName || "",
        email: accountData.email || "",
      });

      setCompanyForm({
        companyName: companyData.companyName || "",
        contactEmail: companyData.contactEmail || "",
        contactPhone: companyData.contactPhone || "",
      });
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSettings();
  }, []);

  const openAccountModal = () => {
    setAccountForm({
      firstName: account?.firstName || "",
      lastName: account?.lastName || "",
      email: account?.email || "",
    });

    setError("");
    setSuccess("");
    setModal("account");
  };

  const openCompanyModal = () => {
    setCompanyForm({
      companyName: company?.companyName || "",
      contactEmail: company?.contactEmail || "",
      contactPhone: company?.contactPhone || "",
    });

    setError("");
    setSuccess("");
    setModal("company");
  };

  const openPasswordModal = () => {
    setPasswordForm({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });

    setError("");
    setSuccess("");
    setModal("password");
  };

  const handleAccountSave = async (event) => {
    event.preventDefault();

    try {
      setSaving(true);
      setError("");

      const updated = await settingsApi.updateAccount(accountForm);

      setAccount(updated);

      updateUser({
        email: updated.email,
      });

      setModal("");
      setSuccess("Your account information has been updated.");
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const handleCompanySave = async (event) => {
    event.preventDefault();

    try {
      setSaving(true);
      setError("");

      const updated = await settingsApi.updateCompany(companyForm);

      setCompany(updated);

      updateUser({
        companyName: updated.companyName,
      });

      setModal("");
      setSuccess("Company information has been updated.");
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordSave = async (event) => {
    event.preventDefault();

    try {
      setSaving(true);
      setError("");

      await settingsApi.changePassword(passwordForm);

      setModal("");
      setSuccess("Password changed successfully.");
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const handlePreferenceChange = (key, value) => {
    const updated = {
      ...preferences,
      [key]: value,
    };

    setPreferences(updated);

    localStorage.setItem(
      "truckplan_preferences",
      JSON.stringify(updated)
    );

    setSuccess("Preferences saved on this device.");
  };

  const clearMessages = () => {
    setError("");
    setSuccess("");
  };

  const activeTabInfo = tabs.find(
    (tab) => tab.id === activeTab
  );

  if (loading) {
    return (
      <div className="dashboard-page settings-loading">
        <LoaderCircle size={30} className="settings-spinner" />
        <p>Loading your settings...</p>
      </div>
    );
  }

  return (
    <div className="dashboard-page settings-page">
      <div className="dashboard-page-header settings-page-header">
        <div>
          <span className="page-eyebrow">WORKSPACE CONFIGURATION</span>
          <h1>Settings</h1>
          <p>
            Manage your account, company information, security
            and application preferences.
          </p>
        </div>

        <button
          type="button"
          className="btn btn-outline-custom"
          onClick={() => {
            clearMessages();
            loadSettings();
          }}
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {error && !modal && (
        <div className="alert alert-danger settings-alert">
          <AlertCircle size={17} />
          {error}
        </div>
      )}

      {success && (
        <div className="alert alert-success settings-alert">
          <CheckCircle2 size={17} />
          {success}
          <button
            type="button"
            className="settings-alert-close"
            onClick={clearMessages}
            aria-label="Dismiss message"
          >
            ×
          </button>
        </div>
      )}

      <div className="settings-layout">
        <aside className="settings-sidebar">
          <div className="settings-sidebar-heading">
            <span>SETTINGS</span>
          </div>

          {tabs.map((tab) => {
            const Icon = tab.icon;

            return (
              <button
                key={tab.id}
                type="button"
                className={`settings-nav-item ${
                  activeTab === tab.id ? "active" : ""
                }`}
                onClick={() => {
                  setActiveTab(tab.id);
                  clearMessages();
                }}
              >
                <span className="settings-nav-icon">
                  <Icon size={19} />
                </span>

                <span className="settings-nav-text">
                  <strong>{tab.label}</strong>
                  <small>{tab.description}</small>
                </span>
              </button>
            );
          })}
        </aside>

        <main className="settings-content">
          <div className="settings-content-heading">
            <div>
              <span className="settings-section-eyebrow">
                WORKSPACE SETTINGS
              </span>
              <h2>{activeTabInfo?.label}</h2>
              <p>{activeTabInfo?.description}</p>
            </div>
          </div>

          {activeTab === "account" && (
            <div className="settings-card">
              <div className="settings-card-header">
                <div>
                  <h3>Personal Information</h3>
                  <p>
                    Your personal details associated with
                    your TruckPlan account.
                  </p>
                </div>

                <button
                  type="button"
                  className="btn btn-primary-custom"
                  onClick={openAccountModal}
                >
                  <Pencil size={16} />
                  Edit Profile
                </button>
              </div>

              <div className="settings-profile-summary">
                <div className="settings-profile-avatar">
                  {(
                    account?.firstName?.[0] ||
                    account?.username?.[0] ||
                    "U"
                  ).toUpperCase()}
                </div>

                <div>
                  <h3>
                    {[account?.firstName, account?.lastName]
                      .filter(Boolean)
                      .join(" ") || account?.username}
                  </h3>

                  <p>{account?.email}</p>

                  <span className="settings-role-badge">
                    {account?.role || user?.role}
                  </span>
                </div>
              </div>

              <div className="settings-details-grid">
                <Detail
                  label="First Name"
                  value={account?.firstName}
                  icon={UserRound}
                />

                <Detail
                  label="Last Name"
                  value={account?.lastName}
                  icon={UserRound}
                />

                <Detail
                  label="Username"
                  value={account?.username}
                  icon={UserRound}
                />

                <Detail
                  label="Email Address"
                  value={account?.email}
                  icon={Mail}
                />
              </div>

              <div className="settings-info-note">
                <ShieldCheck size={18} />
                <span>
                  Your username is currently read-only because
                  it identifies your JWT login session.
                </span>
              </div>
            </div>
          )}

          {activeTab === "company" && (
            <div className="settings-card">
              <div className="settings-card-header">
                <div>
                  <h3>Company Information</h3>
                  <p>
                    Business information associated with
                    your workspace.
                  </p>
                </div>

                {isCompanyAdmin && (
                  <button
                    type="button"
                    className="btn btn-primary-custom"
                    onClick={openCompanyModal}
                  >
                    <Pencil size={16} />
                    Edit Company
                  </button>
                )}
              </div>

              <div className="settings-company-banner">
                <div className="settings-company-icon">
                  <Building2 size={28} />
                </div>

                <div>
                  <h3>{company?.companyName || "Company"}</h3>
                  <p>TruckPlan workspace</p>
                </div>

                <span className="settings-status-badge">
                  {company?.status || "ACTIVE"}
                </span>
              </div>

              <div className="settings-details-grid">
                <Detail
                  label="Company Name"
                  value={company?.companyName}
                  icon={Building2}
                />

                <Detail
                  label="Contact Email"
                  value={company?.contactEmail}
                  icon={Mail}
                />

                <Detail
                  label="Contact Phone"
                  value={company?.contactPhone}
                  icon={Phone}
                />

                <Detail
                  label="Company ID"
                  value={company?.companyId}
                  icon={ShieldCheck}
                />
              </div>

              {!isCompanyAdmin && (
                <div className="settings-info-note">
                  <ShieldCheck size={18} />
                  <span>
                    Only Company Administrators can edit
                    company information.
                  </span>
                </div>
              )}
            </div>
          )}

          {activeTab === "security" && (
            <div className="settings-card">
              <div className="settings-card-header">
                <div>
                  <h3>Account Security</h3>
                  <p>
                    Protect your account with a strong password.
                  </p>
                </div>
              </div>

              <div className="settings-security-item">
                <div className="settings-security-icon">
                  <LockKeyhole size={23} />
                </div>

                <div className="settings-security-description">
                  <h4>Password</h4>
                  <p>
                    Change your password to keep your account secure.
                  </p>
                </div>

                <button
                  type="button"
                  className="btn btn-outline-custom"
                  onClick={openPasswordModal}
                >
                  Change Password
                </button>
              </div>

              <div className="settings-info-note">
                <ShieldCheck size={18} />
                <span>
                  Your current password is verified before a
                  new password is saved.
                </span>
              </div>
            </div>
          )}

          {activeTab === "preferences" && (
            <div className="settings-card">
              <div className="settings-card-header">
                <div>
                  <h3>Application Preferences</h3>
                  <p>
                    Customize how information is displayed
                    in your workspace.
                  </p>
                </div>
              </div>

              <div className="settings-preference-list">
                <div className="settings-preference-item">
                  <div className="settings-preference-info">
                    <div className="settings-preference-icon">
                      <CalendarDays size={20} />
                    </div>

                    <div>
                      <h4>Date Format</h4>
                      <p>Choose how dates appear in the interface.</p>
                    </div>
                  </div>

                  <select
                    className="form-select settings-preference-select"
                    value={preferences.dateFormat}
                    onChange={(event) =>
                      handlePreferenceChange(
                        "dateFormat",
                        event.target.value
                      )
                    }
                  >
                    <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                    <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                    <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                  </select>
                </div>

                <div className="settings-preference-item">
                  <div className="settings-preference-info">
                    <div className="settings-preference-icon">
                      <Globe size={20} />
                    </div>

                    <div>
                      <h4>Time Zone</h4>
                      <p>Select your preferred operating time zone.</p>
                    </div>
                  </div>

                  <select
                    className="form-select settings-preference-select"
                    value={preferences.timeZone}
                    onChange={(event) =>
                      handlePreferenceChange(
                        "timeZone",
                        event.target.value
                      )
                    }
                  >
                    <option value="America/New_York">
                      Eastern Time
                    </option>
                    <option value="America/Chicago">
                      Central Time
                    </option>
                    <option value="America/Denver">
                      Mountain Time
                    </option>
                    <option value="America/Los_Angeles">
                      Pacific Time
                    </option>
                    <option value="America/Toronto">
                      Toronto
                    </option>
                    <option value="America/Vancouver">
                      Vancouver
                    </option>
                    <option value="Asia/Kolkata">
                      India Standard Time
                    </option>
                    <option value="UTC">UTC</option>
                  </select>
                </div>

                <div className="settings-preference-item">
                  <div className="settings-preference-info">
                    <div className="settings-preference-icon">
                      <SlidersHorizontal size={20} />
                    </div>

                    <div>
                      <h4>Compact View</h4>
                      <p>
                        Preference for a denser information layout.
                      </p>
                    </div>
                  </div>

                  <label className="settings-toggle">
                    <input
                      type="checkbox"
                      checked={preferences.compactView}
                      onChange={(event) =>
                        handlePreferenceChange(
                          "compactView",
                          event.target.checked
                        )
                      }
                    />
                    <span />
                  </label>
                </div>
              </div>

              <div className="settings-info-note">
                <Clock3 size={18} />
                <span>
                  Preferences are currently saved in this browser.
                  They are not yet synchronized across devices.
                </span>
              </div>
            </div>
          )}
        </main>
      </div>

      {modal === "account" && (
        <Modal
          title="Edit Personal Information"
          onClose={() => setModal("")}
        >
          <form onSubmit={handleAccountSave}>
            <FormError error={error} />

            <div className="settings-modal-form-grid">
              <Field
                label="First Name"
                value={accountForm.firstName}
                onChange={(value) =>
                  setAccountForm({
                    ...accountForm,
                    firstName: value,
                  })
                }
                required
              />

              <Field
                label="Last Name"
                value={accountForm.lastName}
                onChange={(value) =>
                  setAccountForm({
                    ...accountForm,
                    lastName: value,
                  })
                }
                required
              />

              <div className="form-group settings-form-full">
                <label>Email Address</label>
                <input
                  type="email"
                  className="form-control"
                  value={accountForm.email}
                  onChange={(event) =>
                    setAccountForm({
                      ...accountForm,
                      email: event.target.value,
                    })
                  }
                  required
                />
              </div>
            </div>

            <ModalActions
              saving={saving}
              onCancel={() => setModal("")}
              label="Save Changes"
            />
          </form>
        </Modal>
      )}

      {modal === "company" && (
        <Modal
          title="Edit Company Information"
          onClose={() => setModal("")}
        >
          <form onSubmit={handleCompanySave}>
            <FormError error={error} />

            <div className="settings-modal-form-grid">
              <div className="form-group settings-form-full">
                <label>Company Name</label>
                <input
                  type="text"
                  className="form-control"
                  value={companyForm.companyName}
                  onChange={(event) =>
                    setCompanyForm({
                      ...companyForm,
                      companyName: event.target.value,
                    })
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label>Contact Email</label>
                <input
                  type="email"
                  className="form-control"
                  value={companyForm.contactEmail}
                  onChange={(event) =>
                    setCompanyForm({
                      ...companyForm,
                      contactEmail: event.target.value,
                    })
                  }
                />
              </div>

              <div className="form-group">
                <label>Contact Phone</label>
                <input
                  type="tel"
                  className="form-control"
                  value={companyForm.contactPhone}
                  onChange={(event) =>
                    setCompanyForm({
                      ...companyForm,
                      contactPhone: event.target.value,
                    })
                  }
                />
              </div>
            </div>

            <ModalActions
              saving={saving}
              onCancel={() => setModal("")}
              label="Save Company"
            />
          </form>
        </Modal>
      )}

      {modal === "password" && (
        <Modal
          title="Change Password"
          onClose={() => setModal("")}
        >
          <form onSubmit={handlePasswordSave}>
            <FormError error={error} />

            <div className="settings-password-fields">
              <PasswordField
                label="Current Password"
                value={passwordForm.currentPassword}
                onChange={(value) =>
                  setPasswordForm({
                    ...passwordForm,
                    currentPassword: value,
                  })
                }
              />

              <PasswordField
                label="New Password"
                value={passwordForm.newPassword}
                onChange={(value) =>
                  setPasswordForm({
                    ...passwordForm,
                    newPassword: value,
                  })
                }
              />

              <PasswordField
                label="Confirm New Password"
                value={passwordForm.confirmPassword}
                onChange={(value) =>
                  setPasswordForm({
                    ...passwordForm,
                    confirmPassword: value,
                  })
                }
              />

              <p className="settings-password-hint">
                Use at least 8 characters. Your new password
                must differ from your current password.
              </p>
            </div>

            <ModalActions
              saving={saving}
              onCancel={() => setModal("")}
              label="Update Password"
            />
          </form>
        </Modal>
      )}
    </div>
  );
}

function Detail({ label, value, icon: Icon }) {
  return (
    <div className="settings-detail-item">
      <div className="settings-detail-icon">
        <Icon size={17} />
      </div>

      <div>
        <span>{label}</span>
        <strong>{value || "Not provided"}</strong>
      </div>
    </div>
  );
}

function Field({ label, value, onChange, required }) {
  return (
    <div className="form-group">
      <label>{label}</label>
      <input
        type="text"
        className="form-control"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        required={required}
      />
    </div>
  );
}

function PasswordField({ label, value, onChange }) {
  return (
    <div className="form-group">
      <label>{label}</label>
      <input
        type="password"
        className="form-control"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        autoComplete="new-password"
        minLength={label === "Current Password" ? undefined : 8}
        maxLength={72}
        required
      />
    </div>
  );
}

function FormError({ error }) {
  if (!error) return null;

  return (
    <div className="alert alert-danger settings-modal-error">
      <AlertCircle size={17} />
      {error}
    </div>
  );
}

function ModalActions({ saving, onCancel, label }) {
  return (
    <div className="settings-modal-actions">
      <button
        type="button"
        className="btn btn-outline-custom"
        onClick={onCancel}
        disabled={saving}
      >
        Cancel
      </button>

      <button
        type="submit"
        className="btn btn-primary-custom"
        disabled={saving}
      >
        {saving ? (
          <>
            <LoaderCircle size={16} className="settings-spinner" />
            Saving...
          </>
        ) : (
          <>
            <Save size={16} />
            {label}
          </>
        )}
      </button>
    </div>
  );
}

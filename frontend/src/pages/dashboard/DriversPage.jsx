
import { useEffect, useState } from "react";
import {
  Plus,
  Search,
  RefreshCw,
  Users,
  X,
  Phone,
  Mail,
  IdCard,
  Pencil,
} from "lucide-react";
import driverApi from "../../api/driverApi";

const initialForm = {
  firstName: "",
  lastName: "",
  phone: "",
  email: "",
  licenseNumber: "",
  licenseState: "",
  licenseExpiry: "",
  status: "AVAILABLE",
};

const statusOptions = [
  { value: "AVAILABLE", label: "Available" },
  { value: "ON_DUTY", label: "On Duty" },
  { value: "ON_LEAVE", label: "On Leave" },
  { value: "INACTIVE", label: "Inactive" },
];

export default function DriversPage() {
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [updatingStatusId, setUpdatingStatusId] = useState(null);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingDriverId, setEditingDriverId] = useState(null);
  const [form, setForm] = useState(initialForm);

  const loadDrivers = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await driverApi.getAll();
      const data = response?.data ?? response;

      setDrivers(Array.isArray(data) ? data : data?.content ?? []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load drivers. Check the backend API."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDrivers();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingDriverId(null);
    setForm(initialForm);
  };

  const handleEdit = (driver) => {
    setEditingDriverId(driver.id);

    setForm({
      firstName: driver.firstName || "",
      lastName: driver.lastName || "",
      phone: driver.phone || "",
      email: driver.email || "",
      licenseNumber: driver.licenseNumber || "",
      licenseState: driver.licenseState || "",
      licenseExpiry: driver.licenseExpiry || "",
      status: driver.status || "AVAILABLE",
    });

    setShowForm(true);
    setError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    try {
      setSaving(true);

      if (editingDriverId !== null) {
        await driverApi.update(editingDriverId, form);
      } else {
        await driverApi.create(form);
      }

      closeForm();
      await loadDrivers();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to save driver. Verify the backend API fields."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleStatusChange = async (driverId, status) => {
    try {
      setError("");
      setUpdatingStatusId(driverId);

      await driverApi.updateStatus(driverId, status);

      setDrivers((previous) =>
        previous.map((driver) =>
          driver.id === driverId
            ? { ...driver, status }
            : driver
        )
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to update driver status."
      );
    } finally {
      setUpdatingStatusId(null);
    }
  };

  const filteredDrivers = drivers.filter((driver) => {
    const query = search.toLowerCase();

    return [
      driver.firstName,
      driver.lastName,
      driver.phone,
      driver.email,
      driver.licenseNumber,
      driver.licenseState,
      driver.status,
    ].some((value) =>
      String(value ?? "").toLowerCase().includes(query)
    );
  });

  const statusClass = (status) => {
    const value = String(status || "").toLowerCase();

    if (value === "available") {
      return "status-badge status-success";
    }

    if (value === "on_duty" || value === "assigned") {
      return "status-badge status-info";
    }

    if (value === "inactive") {
      return "status-badge status-danger";
    }

    return "status-badge status-warning";
  };

  return (
    <div className="dashboard-page">
      <div className="dashboard-page-header">
        <div>
          <span className="page-eyebrow">WORKFORCE MANAGEMENT</span>
          <h1>Drivers</h1>
          <p>Manage driver profiles, licenses and availability.</p>
        </div>

        <button
          type="button"
          className="btn btn-primary-custom"
          onClick={() => {
            if (showForm) {
              closeForm();
            } else {
              setEditingDriverId(null);
              setForm(initialForm);
              setShowForm(true);
            }
          }}
        >
          {showForm ? <X size={18} /> : <Plus size={18} />}
          {showForm ? "Close Form" : "Add Driver"}
        </button>
      </div>

      {error && (
        <div className="alert alert-warning">
          {error}
        </div>
      )}

      {showForm && (
        <div className="dashboard-panel mb-4">
          <div className="dashboard-panel-header">
            <div>
              <h3>
                {editingDriverId !== null
                  ? "Edit Driver"
                  : "Add New Driver"}
              </h3>
              <p>
                Enter the driver's personal and license information.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="dashboard-form-grid">
              <div className="form-group">
                <label htmlFor="firstName">First Name *</label>
                <input
                  id="firstName"
                  name="firstName"
                  className="form-control"
                  value={form.firstName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="lastName">Last Name *</label>
                <input
                  id="lastName"
                  name="lastName"
                  className="form-control"
                  value={form.lastName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone *</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  className="form-control"
                  value={form.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className="form-control"
                  value={form.email}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="licenseNumber">
                  License Number *
                </label>
                <input
                  id="licenseNumber"
                  name="licenseNumber"
                  className="form-control"
                  value={form.licenseNumber}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="licenseState">
                  License State *
                </label>
                <input
                  id="licenseState"
                  name="licenseState"
                  className="form-control"
                  value={form.licenseState}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="licenseExpiry">
                  License Expiry *
                </label>
                <input
                  id="licenseExpiry"
                  name="licenseExpiry"
                  type="date"
                  className="form-control"
                  value={form.licenseExpiry}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="status">Driver Status *</label>
                <select
                  id="status"
                  name="status"
                  className="form-select"
                  value={form.status}
                  onChange={handleChange}
                >
                  {statusOptions.map((option) => (
                    <option
                      key={option.value}
                      value={option.value}
                    >
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="d-flex justify-content-end gap-2 mt-4">
              <button
                type="button"
                className="btn btn-outline-custom"
                onClick={closeForm}
                disabled={saving}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="btn btn-primary-custom"
                disabled={saving}
              >
                {saving
                  ? "Saving..."
                  : editingDriverId !== null
                    ? "Update Driver"
                    : "Save Driver"}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="dashboard-panel">
        <div className="dashboard-panel-header">
          <div>
            <h3>Driver Directory</h3>
            <p>{drivers.length} registered drivers</p>
          </div>

          <button
            type="button"
            className="btn btn-outline-custom"
            onClick={loadDrivers}
            disabled={loading}
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>

        <div className="dashboard-toolbar">
          <div className="dashboard-search">
            <Search size={18} />
            <input
              type="search"
              placeholder="Search drivers..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
        </div>

        <div className="table-responsive">
          <table className="table dashboard-table align-middle">
            <thead>
              <tr>
                <th>Driver</th>
                <th>Contact</th>
                <th>License Number</th>
                <th>License State</th>
                <th>License Expiry</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="7" className="text-center py-5">
                    Loading drivers...
                  </td>
                </tr>
              ) : filteredDrivers.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center py-5">
                    <Users size={30} className="mb-2" />
                    <p className="mb-0">No drivers found.</p>
                  </td>
                </tr>
              ) : (
                filteredDrivers.map((driver) => (
                  <tr key={driver.id}>
                    <td>
                      <strong>
                        {driver.firstName} {driver.lastName}
                      </strong>
                    </td>

                    <td>
                      <div className="d-flex flex-column gap-1">
                        <span>
                          <Phone size={14} className="me-1" />
                          {driver.phone || "—"}
                        </span>
                        <span>
                          <Mail size={14} className="me-1" />
                          {driver.email || "—"}
                        </span>
                      </div>
                    </td>

                    <td>
                      <IdCard size={15} className="me-1" />
                      {driver.licenseNumber || "—"}
                    </td>

                    <td>{driver.licenseState || "—"}</td>

                    <td>{driver.licenseExpiry || "—"}</td>

                    <td>
                      <div className="d-flex flex-column gap-2">
                        <span className={statusClass(driver.status)}>
                          {driver.status || "Unknown"}
                        </span>

                        <select
                          className="form-select form-select-sm"
                          value={driver.status || "AVAILABLE"}
                          disabled={updatingStatusId === driver.id}
                          onChange={(event) =>
                            handleStatusChange(
                              driver.id,
                              event.target.value
                            )
                          }
                          aria-label={`Change status for ${driver.firstName} ${driver.lastName}`}
                        >
                          {statusOptions.map((option) => (
                            <option
                              key={option.value}
                              value={option.value}
                            >
                              {option.label}
                            </option>
                          ))}
                        </select>

                        {updatingStatusId === driver.id && (
                          <small>Updating...</small>
                        )}
                      </div>
                    </td>

                    <td>
                      <button
                        type="button"
                        className="btn btn-outline-custom btn-sm"
                        onClick={() => handleEdit(driver)}
                        disabled={saving}
                        title="Edit driver"
                      >
                        <Pencil size={15} />
                        Edit
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

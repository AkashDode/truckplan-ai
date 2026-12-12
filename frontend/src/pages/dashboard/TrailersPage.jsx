
import { useEffect, useState } from "react";
import {
  Plus,
  Search,
  RefreshCw,
  Container,
  Weight,
  Pencil,
} from "lucide-react";
import trailerApi from "../../api/trailerApi";
import Modal from "../../components/common/Modal";

const initialForm = {
  trailerNumber: "",
  trailerType: "",
  vin: "",
  capacity: "",
  status: "AVAILABLE",
};

export default function TrailersPage() {
  const [trailers, setTrailers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [modalError, setModalError] = useState("");
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingTrailerId, setEditingTrailerId] = useState(null);
  const [form, setForm] = useState(initialForm);

  const loadTrailers = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await trailerApi.getAll();
      const data = response?.data ?? response;

      setTrailers(
        Array.isArray(data) ? data : data?.content ?? []
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load trailers. Check the backend API."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTrailers();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const openCreateModal = () => {
    setEditingTrailerId(null);
    setForm({ ...initialForm });
    setModalError("");
    setShowForm(true);
  };

  const closeForm = () => {
    if (saving) return;

    setShowForm(false);
    setEditingTrailerId(null);
    setForm({ ...initialForm });
    setModalError("");
  };

  const handleEdit = (trailer) => {
    setEditingTrailerId(trailer.id);

    setForm({
      trailerNumber: trailer.trailerNumber ?? "",
      trailerType: trailer.trailerType ?? "",
      vin: trailer.vin ?? "",
      capacity: trailer.capacity ?? "",
      status: trailer.status ?? "AVAILABLE",
    });

    setError("");
    setModalError("");
    setShowForm(true);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setModalError("");

    try {
      setSaving(true);

      const payload = {
        ...form,
        capacity: Number(form.capacity),
      };

      if (editingTrailerId !== null) {
        await trailerApi.update(editingTrailerId, payload);
      } else {
        await trailerApi.create(payload);
      }

      setShowForm(false);
      setEditingTrailerId(null);
      setForm({ ...initialForm });

      await loadTrailers();
    } catch (err) {
      setModalError(
        err.response?.data?.message ||
          "Unable to save trailer. Verify the backend API fields."
      );
    } finally {
      setSaving(false);
    }
  };

  const filteredTrailers = trailers.filter((trailer) => {
    const query = search.toLowerCase();

    return [
      trailer.trailerNumber,
      trailer.trailerType,
      trailer.vin,
      trailer.status,
    ].some((value) => String(value ?? "").toLowerCase().includes(query));
  });

  const statusClass = (status) => {
    const value = String(status || "").toLowerCase();

    if (value === "available") return "status-badge status-success";

    if (value === "in_use" || value === "assigned") {
      return "status-badge status-info";
    }

    if (value === "maintenance") {
      return "status-badge status-warning";
    }

    return "status-badge status-danger";
  };

  return (
    <div className="dashboard-page">
      <div className="dashboard-page-header">
        <div>
          <span className="page-eyebrow">FLEET MANAGEMENT</span>
          <h1>Trailers</h1>
          <p>Manage trailer inventory, types and carrying capacity.</p>
        </div>

        <button
          type="button"
          className="btn btn-primary-custom"
          onClick={openCreateModal}
        >
          <Plus size={18} />
          Add Trailer
        </button>
      </div>

      {error && <div className="alert alert-warning">{error}</div>}

      {showForm && (
        <Modal
          title={
            editingTrailerId !== null
              ? "Edit Trailer"
              : "Add New Trailer"
          }
          onClose={closeForm}
        >
          <form onSubmit={handleSubmit}>
            {modalError && (
              <div className="alert alert-warning">
                {modalError}
              </div>
            )}

            <div className="dashboard-form-grid">
              <div className="form-group">
                <label htmlFor="trailerNumber">Trailer Number *</label>
                <input
                  id="trailerNumber"
                  name="trailerNumber"
                  className="form-control"
                  value={form.trailerNumber}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="trailerType">Trailer Type *</label>
                <select
                  id="trailerType"
                  name="trailerType"
                  className="form-select"
                  value={form.trailerType}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select trailer type</option>
                  <option value="DRY_VAN">Dry Van</option>
                  <option value="REEFER">Reefer</option>
                  <option value="FLATBED">Flatbed</option>
                  <option value="TANKER">Tanker</option>
                  <option value="STEP_DECK">Step Deck</option>
                  <option value="OTHER">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="trailerVin">VIN *</label>
                <input
                  id="trailerVin"
                  name="vin"
                  className="form-control"
                  value={form.vin}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="capacity">Capacity *</label>
                <input
                  id="capacity"
                  name="capacity"
                  type="number"
                  min="0.01"
                  step="0.01"
                  className="form-control"
                  value={form.capacity}
                  onChange={handleChange}
                  required
                  placeholder="Enter capacity"
                />
              </div>

              <div className="form-group">
                <label htmlFor="trailerStatus">Status *</label>
                <select
                  id="trailerStatus"
                  name="status"
                  className="form-select"
                  value={form.status}
                  onChange={handleChange}
                >
                  <option value="AVAILABLE">Available</option>
                  <option value="IN_USE">In Use</option>
                  <option value="MAINTENANCE">Maintenance</option>
                  <option value="INACTIVE">Inactive</option>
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
                  : editingTrailerId !== null
                    ? "Update Trailer"
                    : "Save Trailer"}
              </button>
            </div>
          </form>
        </Modal>
      )}

      <div className="dashboard-panel">
        <div className="dashboard-panel-header">
          <div>
            <h3>Trailer Inventory</h3>
            <p>{trailers.length} registered trailers</p>
          </div>

          <button
            type="button"
            className="btn btn-outline-custom"
            onClick={loadTrailers}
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
              placeholder="Search trailers..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
        </div>

        <div className="table-responsive">
          <table className="table dashboard-table align-middle">
            <thead>
              <tr>
                <th>Trailer Number</th>
                <th>Trailer Type</th>
                <th>VIN</th>
                <th>Capacity</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6" className="text-center py-5">
                    Loading trailers...
                  </td>
                </tr>
              ) : filteredTrailers.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-5">
                    <Container size={30} className="mb-2" />
                    <p className="mb-0">No trailers found.</p>
                  </td>
                </tr>
              ) : (
                filteredTrailers.map((trailer) => (
                  <tr key={trailer.id}>
                    <td>
                      <strong>{trailer.trailerNumber || "—"}</strong>
                    </td>
                    <td>{trailer.trailerType || "—"}</td>
                    <td>{trailer.vin || "—"}</td>
                    <td>
                      <Weight size={15} className="me-1" />
                      {trailer.capacity ?? "—"}
                    </td>
                    <td>
                      <span className={statusClass(trailer.status)}>
                        {trailer.status || "Unknown"}
                      </span>
                    </td>
                    <td>
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-custom"
                        onClick={() => handleEdit(trailer)}
                        title="Edit trailer"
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

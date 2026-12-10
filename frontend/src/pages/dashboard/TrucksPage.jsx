
import { useEffect, useState } from "react";
import {
  Plus,
  Search,
  RefreshCw,
  Truck,
  X,
  Gauge,
  Pencil,
} from "lucide-react";
import truckApi from "../../api/truckApi";

const initialForm = {
  truckNumber: "",
  vin: "",
  make: "",
  model: "",
  manufacturingYear: "",
  licensePlate: "",
  currentMileage: "",
  status: "AVAILABLE",
};

export default function TrucksPage() {
  const [trucks, setTrucks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingTruckId, setEditingTruckId] = useState(null);
  const [form, setForm] = useState(initialForm);

  const loadTrucks = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await truckApi.getAll();
      const data = response?.data ?? response;

      setTrucks(Array.isArray(data) ? data : data?.content ?? []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load trucks. Check the backend API."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTrucks();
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
    setEditingTruckId(null);
    setForm(initialForm);
  };

  const handleEdit = (truck) => {
    setEditingTruckId(truck.id);

    setForm({
      truckNumber: truck.truckNumber ?? "",
      vin: truck.vin ?? "",
      make: truck.make ?? "",
      model: truck.model ?? "",
      manufacturingYear: truck.manufacturingYear ?? "",
      licensePlate: truck.licensePlate ?? "",
      currentMileage: truck.currentMileage ?? "",
      status: truck.status ?? "AVAILABLE",
    });

    setError("");
    setShowForm(true);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    try {
      setSaving(true);

      const payload = {
        ...form,
        manufacturingYear: Number(form.manufacturingYear),
        currentMileage: Number(form.currentMileage || 0),
      };

      if (editingTruckId !== null) {
        await truckApi.update(editingTruckId, payload);
      } else {
        await truckApi.create(payload);
      }

      closeForm();
      await loadTrucks();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to save truck. Verify the backend API fields."
      );
    } finally {
      setSaving(false);
    }
  };

  const filteredTrucks = trucks.filter((truck) => {
    const query = search.toLowerCase();

    return [
      truck.truckNumber,
      truck.make,
      truck.model,
      truck.licensePlate,
      truck.vin,
      truck.status,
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
          <h1>Trucks</h1>
          <p>Manage your truck inventory and vehicle information.</p>
        </div>

        <button
          type="button"
          className="btn btn-primary-custom"
          onClick={() => {
            if (showForm) {
              closeForm();
            } else {
              setEditingTruckId(null);
              setForm(initialForm);
              setShowForm(true);
            }
          }}
        >
          {showForm ? <X size={18} /> : <Plus size={18} />}
          {showForm ? "Close Form" : "Add Truck"}
        </button>
      </div>

      {error && <div className="alert alert-warning">{error}</div>}

      {showForm && (
        <div className="dashboard-panel mb-4">
          <div className="dashboard-panel-header">
            <div>
              <h3>
                {editingTruckId !== null ? "Edit Truck" : "Add New Truck"}
              </h3>
              <p>Enter the vehicle details below.</p>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="dashboard-form-grid">
              <div className="form-group">
                <label htmlFor="truckNumber">Truck Number *</label>
                <input
                  id="truckNumber"
                  name="truckNumber"
                  className="form-control"
                  value={form.truckNumber}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="vin">VIN *</label>
                <input
                  id="vin"
                  name="vin"
                  className="form-control"
                  value={form.vin}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="make">Make *</label>
                <input
                  id="make"
                  name="make"
                  className="form-control"
                  value={form.make}
                  onChange={handleChange}
                  required
                  placeholder="e.g. Freightliner"
                />
              </div>

              <div className="form-group">
                <label htmlFor="model">Model *</label>
                <input
                  id="model"
                  name="model"
                  className="form-control"
                  value={form.model}
                  onChange={handleChange}
                  required
                  placeholder="e.g. Cascadia"
                />
              </div>

              <div className="form-group">
                <label htmlFor="manufacturingYear">
                  Manufacturing Year *
                </label>
                <input
                  id="manufacturingYear"
                  name="manufacturingYear"
                  type="number"
                  min="1900"
                  max="2100"
                  className="form-control"
                  value={form.manufacturingYear}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="licensePlate">License Plate *</label>
                <input
                  id="licensePlate"
                  name="licensePlate"
                  className="form-control"
                  value={form.licensePlate}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="currentMileage">Current Mileage</label>
                <input
                  id="currentMileage"
                  name="currentMileage"
                  type="number"
                  min="0"
                  className="form-control"
                  value={form.currentMileage}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="status">Vehicle Status *</label>
                <select
                  id="status"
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
                  : editingTruckId !== null
                    ? "Update Truck"
                    : "Save Truck"}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="dashboard-panel">
        <div className="dashboard-panel-header">
          <div>
            <h3>Truck Inventory</h3>
            <p>{trucks.length} registered trucks</p>
          </div>

          <button
            type="button"
            className="btn btn-outline-custom"
            onClick={loadTrucks}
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
              placeholder="Search trucks..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
        </div>

        <div className="table-responsive">
          <table className="table dashboard-table align-middle">
            <thead>
              <tr>
                <th>Truck Number</th>
                <th>Make / Model</th>
                <th>Year</th>
                <th>License Plate</th>
                <th>Mileage</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="7" className="text-center py-5">
                    Loading trucks...
                  </td>
                </tr>
              ) : filteredTrucks.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center py-5">
                    <Truck size={30} className="mb-2" />
                    <p className="mb-0">No trucks found.</p>
                  </td>
                </tr>
              ) : (
                filteredTrucks.map((truck) => (
                  <tr key={truck.id}>
                    <td>
                      <strong>{truck.truckNumber || "—"}</strong>
                    </td>
                    <td>
                      {[truck.make, truck.model].filter(Boolean).join(" ") || "—"}
                    </td>
                    <td>{truck.manufacturingYear || "—"}</td>
                    <td>{truck.licensePlate || "—"}</td>
                    <td>
                      <Gauge size={15} className="me-1" />
                      {truck.currentMileage ?? "—"}
                    </td>
                    <td>
                      <span className={statusClass(truck.status)}>
                        {truck.status || "Unknown"}
                      </span>
                    </td>
                    <td>
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-custom"
                        onClick={() => handleEdit(truck)}
                        title="Edit truck"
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

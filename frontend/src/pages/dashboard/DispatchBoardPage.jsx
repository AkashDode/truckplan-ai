import { useEffect, useState } from "react";
import {
  Plus,
  Search,
  RefreshCw,
  Truck,
  X,
  ClipboardList,
} from "lucide-react";
import dispatchApi from "../../api/dispatchApi";
import orderApi from "../../api/orderApi";
import truckApi from "../../api/truckApi";
import trailerApi from "../../api/trailerApi";
import driverApi from "../../api/driverApi";

const initialForm = {
  orderId: "",
  truckId: "",
  trailerId: "",
  driverId: "",
  dispatchDate: "",
  freightRate: "",
  plannedMileage: "",
};

export default function DispatchBoardPage() {
  const [dispatches, setDispatches] = useState([]);
  const [orders, setOrders] = useState([]);
  const [trucks, setTrucks] = useState([]);
  const [trailers, setTrailers] = useState([]);
  const [drivers, setDrivers] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(initialForm);

  const loadDispatches = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await dispatchApi.getAll();
      const data = response?.data ?? response;

      setDispatches(
        Array.isArray(data) ? data : data?.content ?? []
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load dispatches. Check the backend API."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDispatches();
  }, []);

  useEffect(() => {
    const loadResources = async () => {
      const results = await Promise.allSettled([
        orderApi.getAll(),
        truckApi.getAll(),
        trailerApi.getAll(),
        driverApi.getAll(),
      ]);

      const extract = (result) => {
        if (result.status !== "fulfilled") return [];

        const data = result.value?.data ?? result.value;
        return Array.isArray(data) ? data : data?.content ?? [];
      };

      setOrders(extract(results[0]));
      setTrucks(extract(results[1]));
      setTrailers(extract(results[2]));
      setDrivers(extract(results[3]));
    };

    loadResources();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    try {
      setSaving(true);

      await dispatchApi.create({
        orderId: Number(form.orderId),
        truckId: Number(form.truckId),
        trailerId: form.trailerId ? Number(form.trailerId) : null,
        driverId: Number(form.driverId),
        dispatchDate: form.dispatchDate,
        freightRate: Number(form.freightRate),
        plannedMileage: Number(form.plannedMileage),
      });

      setForm(initialForm);
      setShowForm(false);
      await loadDispatches();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to create dispatch. Verify the backend API."
      );
    } finally {
      setSaving(false);
    }
  };

  const filteredDispatches = dispatches.filter((dispatch) => {
    const query = search.toLowerCase();
    const status = String(dispatch.status || "").toUpperCase();

    const matchesSearch = [
      dispatch.id,
      dispatch.orderNumber,
      dispatch.truckNumber,
      dispatch.driverName,
      dispatch.status,
    ].some((value) => String(value ?? "").toLowerCase().includes(query));

    const matchesStatus =
      statusFilter === "ALL" || status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const statusClass = (status) => {
    const value = String(status || "").toLowerCase();

    if (value.includes("complete") || value.includes("deliver")) {
      return "status-badge status-success";
    }

    if (value.includes("transit") || value.includes("progress")) {
      return "status-badge status-info";
    }

    if (value.includes("cancel")) {
      return "status-badge status-danger";
    }

    return "status-badge status-warning";
  };

  return (
    <div className="dashboard-page">
      <div className="dashboard-page-header">
        <div>
          <span className="page-eyebrow">FLEET OPERATIONS</span>
          <h1>Dispatch Board</h1>
          <p>Coordinate orders, vehicles and driver assignments.</p>
        </div>

        <button
          type="button"
          className="btn btn-primary-custom"
          onClick={() => setShowForm((previous) => !previous)}
        >
          {showForm ? <X size={18} /> : <Plus size={18} />}
          {showForm ? "Close Form" : "Create Dispatch"}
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
              <h3>Create Dispatch</h3>
              <p>Assign an order to a driver and vehicle.</p>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="dashboard-form-grid">
              <div className="form-group">
                <label htmlFor="orderId">Order *</label>
                <select
                  id="orderId"
                  name="orderId"
                  className="form-select"
                  value={form.orderId}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select order</option>
                  {orders.map((order) => (
                    <option key={order.id} value={order.id}>
                      {order.orderNumber || `Order #${order.id}`}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="truckId">Truck *</label>
                <select
                  id="truckId"
                  name="truckId"
                  className="form-select"
                  value={form.truckId}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select truck</option>
                  {trucks.map((truck) => (
                    <option key={truck.id} value={truck.id}>
                      {truck.truckNumber || `Truck #${truck.id}`}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="trailerId">Trailer</label>
                <select
                  id="trailerId"
                  name="trailerId"
                  className="form-select"
                  value={form.trailerId}
                  onChange={handleChange}
                >
                  <option value="">No trailer selected</option>
                  {trailers.map((trailer) => (
                    <option key={trailer.id} value={trailer.id}>
                      {trailer.trailerNumber || `Trailer #${trailer.id}`}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="driverId">Driver *</label>
                <select
                  id="driverId"
                  name="driverId"
                  className="form-select"
                  value={form.driverId}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select driver</option>
                  {drivers.map((driver) => (
                    <option key={driver.id} value={driver.id}>
                      {driver.firstName} {driver.lastName}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="dispatchDate">Dispatch Date *</label>
                <input
                  id="dispatchDate"
                  name="dispatchDate"
                  type="date"
                  className="form-control"
                  value={form.dispatchDate}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="freightRate">Freight Rate</label>
                <input
                  id="freightRate"
                  name="freightRate"
                  type="number"
                  min="0"
                  step="0.01"
                  className="form-control"
                  value={form.freightRate}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="plannedMileage">Planned Mileage</label>
                <input
                  id="plannedMileage"
                  name="plannedMileage"
                  type="number"
                  min="0"
                  className="form-control"
                  value={form.plannedMileage}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="d-flex justify-content-end gap-2 mt-4">
              <button
                type="button"
                className="btn btn-outline-custom"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="btn btn-primary-custom"
                disabled={saving}
              >
                {saving ? "Saving..." : "Save Dispatch"}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="dashboard-panel">
        <div className="dashboard-panel-header">
          <div>
            <h3>Dispatch Operations</h3>
            <p>{dispatches.length} dispatch records</p>
          </div>

          <button
            type="button"
            className="btn btn-outline-custom"
            onClick={loadDispatches}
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
              placeholder="Search dispatches..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <select
            className="form-select"
            style={{ maxWidth: "190px" }}
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <option value="ALL">All Statuses</option>
            <option value="PENDING">Pending</option>
            <option value="ASSIGNED">Assigned</option>
            <option value="IN_TRANSIT">In Transit</option>
            <option value="COMPLETED">Completed</option>
            <option value="CANCELLED">Cancelled</option>
          </select>
        </div>

        <div className="table-responsive">
          <table className="table dashboard-table align-middle">
            <thead>
              <tr>
                <th>Dispatch ID</th>
                <th>Order</th>
                <th>Truck</th>
                <th>Driver</th>
                <th>Dispatch Date</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6" className="text-center py-5">
                    Loading dispatches...
                  </td>
                </tr>
              ) : filteredDispatches.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-5">
                    <ClipboardList size={30} className="mb-2" />
                    <p className="mb-0">No dispatches found.</p>
                  </td>
                </tr>
              ) : (
                filteredDispatches.map((dispatch) => (
                  <tr key={dispatch.id}>
                    <td>
                      <strong>#{dispatch.id}</strong>
                    </td>
                    <td>
                      {dispatch.orderNumber ||
                        dispatch.order?.orderNumber ||
                        "—"}
                    </td>
                    <td>
                      {dispatch.truckNumber ||
                        dispatch.truck?.truckNumber ||
                        "—"}
                    </td>
                    <td>
                      {dispatch.driverName ||
                        `${dispatch.driver?.firstName || ""} ${dispatch.driver?.lastName || ""}`.trim() ||
                        "—"}
                    </td>
                    <td>{dispatch.dispatchDate || "—"}</td>
                    <td>
                      <span className={statusClass(dispatch.status)}>
                        {dispatch.status || "Pending"}
                      </span>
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

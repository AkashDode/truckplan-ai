
import { useEffect, useState } from "react";
import {
  Plus,
  Search,
  RefreshCw,
  Truck,
  X,
  ClipboardList,
  Pencil,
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

const extractRows = (response) => {
  const data = response?.data ?? response;

  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.content)) return data.content;
  if (Array.isArray(data?.items)) return data.items;

  return [];
};

const extractRecord = (response) => response?.data ?? response;

const getId = (record, directField, relationField) =>
  record?.[directField] ??
  record?.[relationField]?.id ??
  "";

const getDateValue = (value) => {
  if (!value) return "";

  // Handles both LocalDate and ISO date-time values.
  return String(value).substring(0, 10);
};

const isEditable = (status) =>
  ["PENDING", "ASSIGNED"].includes(
    String(status || "").toUpperCase()
  );

export default function DispatchBoardPage() {
  const [dispatches, setDispatches] = useState([]);
  const [orders, setOrders] = useState([]);
  const [trucks, setTrucks] = useState([]);
  const [trailers, setTrailers] = useState([]);
  const [drivers, setDrivers] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [modalError, setModalError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const [showModal, setShowModal] = useState(false);
  const [editingDispatch, setEditingDispatch] = useState(null);
  const [form, setForm] = useState(initialForm);

  const loadDispatches = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await dispatchApi.getAll();
      setDispatches(extractRows(response));
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load dispatches. Check the backend API."
      );
    } finally {
      setLoading(false);
    }
  };

  const loadResources = async () => {
    const results = await Promise.allSettled([
      orderApi.getAll(),
      truckApi.getAll(),
      trailerApi.getAll(),
      driverApi.getAll(),
    ]);

    const extract = (result) =>
      result.status === "fulfilled" ? extractRows(result.value) : [];

    setOrders(extract(results[0]));
    setTrucks(extract(results[1]));
    setTrailers(extract(results[2]));
    setDrivers(extract(results[3]));
  };

  useEffect(() => {
    loadDispatches();
    loadResources();
  }, []);

  const openCreateModal = () => {
    setEditingDispatch(null);
    setForm({ ...initialForm });
    setModalError("");
    setShowModal(true);
  };

  const openEditModal = async (dispatch) => {
    if (!isEditable(dispatch.status)) return;

    try {
      setModalError("");
      setError("");

      // Fetch the full record to populate all editable fields.
      const response = await dispatchApi.getById(dispatch.id);
      const record = extractRecord(response);

      setEditingDispatch(record);

      setForm({
        orderId: String(getId(record, "orderId", "order") || ""),
        truckId: String(getId(record, "truckId", "truck") || ""),
        trailerId: String(getId(record, "trailerId", "trailer") || ""),
        driverId: String(getId(record, "driverId", "driver") || ""),
        dispatchDate: getDateValue(record.dispatchDate),
        freightRate: record.freightRate ?? "",
        plannedMileage: record.plannedMileage ?? "",
      });

      setShowModal(true);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load dispatch details for editing."
      );
    }
  };

  const closeModal = () => {
    if (saving) return;

    setShowModal(false);
    setEditingDispatch(null);
    setForm({ ...initialForm });
    setModalError("");
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setModalError("");

    if (!form.orderId || !form.truckId || !form.driverId) {
      setModalError("Please select an order, truck and driver.");
      return;
    }

    if (!form.dispatchDate) {
      setModalError("Please select a dispatch date.");
      return;
    }

    if (form.freightRate === "" || Number(form.freightRate) < 0) {
      setModalError("Please enter a valid freight rate.");
      return;
    }

    if (
      form.plannedMileage !== "" &&
      Number(form.plannedMileage) < 0
    ) {
      setModalError("Planned mileage cannot be negative.");
      return;
    }

    const payload = {
      orderId: Number(form.orderId),
      truckId: Number(form.truckId),
      trailerId: form.trailerId ? Number(form.trailerId) : null,
      driverId: Number(form.driverId),
      dispatchDate: form.dispatchDate,
      freightRate: Number(form.freightRate),
      plannedMileage:
        form.plannedMileage === ""
          ? null
          : Number(form.plannedMileage),
    };

    try {
      setSaving(true);

      if (editingDispatch) {
        await dispatchApi.update(editingDispatch.id, payload);
      } else {
        await dispatchApi.create(payload);
      }

      setShowModal(false);
      setEditingDispatch(null);
      setForm({ ...initialForm });
      setModalError("");

      await Promise.all([loadDispatches(), loadResources()]);
    } catch (err) {
      setModalError(
        err.response?.data?.message ||
          (editingDispatch
            ? "Unable to update dispatch. Check resource availability and dispatch status."
            : "Unable to create dispatch. Check resource availability and form details.")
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
    ].some((value) =>
      String(value ?? "").toLowerCase().includes(query)
    );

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
      {/* PAGE HEADER */}
      <div className="dashboard-page-header">
        <div>
          <span className="page-eyebrow">FLEET OPERATIONS</span>
          <h1>Dispatch Board</h1>
          <p>Coordinate orders, vehicles and driver assignments.</p>
        </div>

        <button
          type="button"
          className="btn btn-primary-custom"
          onClick={openCreateModal}
        >
          <Plus size={18} />
          Create Dispatch
        </button>
      </div>

      {error && (
        <div className="alert alert-warning">
          {error}
        </div>
      )}

      {/* DISPATCH TABLE */}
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
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="7" className="text-center py-5">
                    Loading dispatches...
                  </td>
                </tr>
              ) : filteredDispatches.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center py-5">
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

                    <td>
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-custom"
                        onClick={() => openEditModal(dispatch)}
                        disabled={!isEditable(dispatch.status)}
                        title={
                          isEditable(dispatch.status)
                            ? "Edit dispatch"
                            : "Only pending and assigned dispatches can be edited"
                        }
                      >
                        <Pencil size={14} />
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

      {/* CREATE / EDIT MODAL */}
      {showModal && (
        <div
          className="tp-modal-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeModal();
            }
          }}
        >
          <div
            className="tp-modal dispatch-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="dispatch-modal-title"
          >
            <div className="tp-modal-header">
              <div>
                <span className="page-eyebrow">FLEET OPERATIONS</span>
                <h3 id="dispatch-modal-title">
                  {editingDispatch ? "Edit Dispatch" : "Create Dispatch"}
                </h3>
                <p>
                  {editingDispatch
                    ? `Update assignment details for Dispatch #${editingDispatch.id}.`
                    : "Assign an order to a driver and vehicle."}
                </p>
              </div>

              <button
                type="button"
                className="tp-modal-close"
                onClick={closeModal}
                disabled={saving}
                aria-label="Close dispatch form"
              >
                <X size={21} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="tp-modal-body">
                {modalError && (
                  <div className="alert alert-warning" role="alert">
                    {modalError}
                  </div>
                )}

                <div className="dashboard-form-grid">
                  <div className="form-group">
                    <label htmlFor="dispatch-order">Order *</label>
                    <select
                      id="dispatch-order"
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
                    <label htmlFor="dispatch-truck">Truck *</label>
                    <select
                      id="dispatch-truck"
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
                    <label htmlFor="dispatch-trailer">Trailer</label>
                    <select
                      id="dispatch-trailer"
                      name="trailerId"
                      className="form-select"
                      value={form.trailerId}
                      onChange={handleChange}
                    >
                      <option value="">No trailer selected</option>
                      {trailers.map((trailer) => (
                        <option key={trailer.id} value={trailer.id}>
                          {trailer.trailerNumber ||
                            `Trailer #${trailer.id}`}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="dispatch-driver">Driver *</label>
                    <select
                      id="dispatch-driver"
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
                    <label htmlFor="dispatch-date">Dispatch Date *</label>
                    <input
                      id="dispatch-date"
                      name="dispatchDate"
                      type="date"
                      className="form-control"
                      value={form.dispatchDate}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="dispatch-rate">Freight Rate *</label>
                    <input
                      id="dispatch-rate"
                      name="freightRate"
                      type="number"
                      min="0"
                      step="0.01"
                      className="form-control"
                      value={form.freightRate}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="dispatch-mileage">
                      Planned Mileage
                    </label>
                    <input
                      id="dispatch-mileage"
                      name="plannedMileage"
                      type="number"
                      min="0"
                      step="1"
                      className="form-control"
                      value={form.plannedMileage}
                      onChange={handleChange}
                    />
                  </div>
                </div>
              </div>

              <div className="tp-modal-footer">
                <button
                  type="button"
                  className="btn btn-outline-custom"
                  onClick={closeModal}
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
                    : editingDispatch
                      ? "Update Dispatch"
                      : "Create Dispatch"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}


import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Plus,
  Search,
  RefreshCw,
  Package,
  Pencil,
  Eye,
  X,
} from "lucide-react";

import orderApi from "../../api/orderApi";
import customerApi from "../../api/customerApi";
import Modal from "../../components/common/Modal";

const initialForm = {
  customerId: "",
  commodity: "",
  freightWeight: "",
  quantity: 1,
  freightRate: "",
  pickupDate: "",
  deliveryDate: "",
  specialInstructions: "",
};

const extractRows = (response) => {
  if (Array.isArray(response)) return response;
  if (Array.isArray(response?.content)) return response.content;
  if (Array.isArray(response?.data)) return response.data;
  if (Array.isArray(response?.items)) return response.items;
  return [];
};

const formatDate = (date) => {
  if (!date) return "—";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return "—";

  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const formatStatus = (status) => {
  if (!status) return "N/A";

  return String(status)
    .replaceAll("_", " ")
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase());
};

const getStatusClass = (status) => {
  const value = String(status || "").toUpperCase();

  switch (value) {
    case "PENDING":
      return "status-pending";

    case "ASSIGNED":
      return "status-assigned";

    case "IN_TRANSIT":
      return "status-in-transit";

    case "DELIVERED":
    case "COMPLETED":
      return "status-delivered";

    case "CANCELLED":
      return "status-cancelled";

    default:
      return "status-default";
  }
};

const getCustomerId = (order) =>
  order.customerId ?? order.customer?.id ?? "";

const getCustomerName = (order) =>
  order.customerName ??
  order.customer?.customerName ??
  order.customer?.name ??
  "N/A";

const getOrderStatus = (order) =>
  String(order.status || "").toUpperCase();

const canEditOrder = (order) => {
  return ![
    "ASSIGNED",
    "IN_TRANSIT",
    "DELIVERED",
    "COMPLETED",
    "CANCELLED",
  ].includes(getOrderStatus(order));
};

export default function OrdersPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [orders, setOrders] = useState([]);
  const [customers, setCustomers] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [searchTerm, setSearchTerm] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [editingOrder, setEditingOrder] = useState(null);

  const [form, setForm] = useState(initialForm);

  // Load orders and customers.
  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const [ordersResponse, customersResponse] =
        await Promise.all([
          orderApi.getAll(),
          customerApi.getAll(),
        ]);

      setOrders(extractRows(ordersResponse));
      setCustomers(extractRows(customersResponse));
    } catch (err) {
      console.error("Unable to load orders:", err);

      setError(
        err.response?.data?.message ||
          "Unable to load orders. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Reset form.
  const resetForm = () => {
    setForm({ ...initialForm });
    setEditingOrder(null);
  };

  // Open Add Order popup.
  const handleAddOrder = () => {
    resetForm();
    setError("");
    setSuccess("");
    setShowModal(true);
  };

  // Open Edit Order popup.
  const handleEditOrder = (order) => {
    if (!canEditOrder(order)) return;

    setEditingOrder(order);

    setForm({
      customerId: String(getCustomerId(order) || ""),
      commodity: order.commodity || "",
      freightWeight: order.freightWeight ?? "",
      quantity: order.quantity ?? 1,
      freightRate: order.freightRate ?? "",
      pickupDate: order.pickupDate || "",
      deliveryDate: order.deliveryDate || "",
      specialInstructions: order.specialInstructions || "",
    });

    setError("");
    setSuccess("");
    setShowModal(true);
  };

  // Close popup.
  const handleCloseModal = () => {
    if (saving) return;

    setShowModal(false);
    resetForm();
    setError("");
  };

  // Automatically open Add Order popup from Dashboard.
  useEffect(() => {
    if (searchParams.get("modal") === "create") {
      handleAddOrder();

      // Remove query parameter after opening popup.
      setSearchParams({}, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  // Update form values.
  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Validate form.
  const validateForm = () => {
    if (!form.customerId) {
      return "Please select a customer.";
    }

    if (!form.commodity.trim()) {
      return "Please enter the commodity.";
    }

    if (
      form.freightWeight === "" ||
      Number(form.freightWeight) <= 0
    ) {
      return "Freight weight must be greater than zero.";
    }

    if (
      form.quantity === "" ||
      Number(form.quantity) <= 0
    ) {
      return "Quantity must be greater than zero.";
    }

    if (
      form.freightRate === "" ||
      Number(form.freightRate) < 0
    ) {
      return "Please enter a valid freight rate.";
    }

    if (!form.pickupDate) {
      return "Please select a pickup date.";
    }

    if (!form.deliveryDate) {
      return "Please select a delivery date.";
    }

    if (form.deliveryDate < form.pickupDate) {
      return "Delivery date cannot be earlier than pickup date.";
    }

    return "";
  };

  // Create or update order.
  const handleSubmit = async (event) => {
    event.preventDefault();

    const validationError = validateForm();

    if (validationError) {
      setError(validationError);
      return;
    }

    const payload = {
      customerId: Number(form.customerId),
      commodity: form.commodity.trim(),
      freightWeight: Number(form.freightWeight),
      quantity: Number(form.quantity),
      freightRate: Number(form.freightRate),
      pickupDate: form.pickupDate,
      deliveryDate: form.deliveryDate,
      specialInstructions: form.specialInstructions.trim(),
    };

    try {
      setSaving(true);
      setError("");

      if (editingOrder) {
        await orderApi.update(editingOrder.id, payload);
        setSuccess("Order updated successfully.");
      } else {
        await orderApi.create(payload);
        setSuccess("Order created successfully.");
      }

      setShowModal(false);
      resetForm();

      await loadData();
    } catch (err) {
      console.error("Order save failed:", err);

      setError(
        err.response?.data?.message ||
          err.response?.data?.error ||
          "Unable to save order. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  // View order details.
  const handleViewOrder = (order) => {
    const details = [
      `Order Number: ${order.orderNumber || order.id}`,
      `Customer: ${getCustomerName(order)}`,
      `Commodity: ${order.commodity || "N/A"}`,
      `Weight: ${order.freightWeight ?? "N/A"}`,
      `Quantity: ${order.quantity ?? "N/A"}`,
      `Freight Rate: ${order.freightRate ?? "N/A"}`,
      `Pickup Date: ${formatDate(order.pickupDate)}`,
      `Delivery Date: ${formatDate(order.deliveryDate)}`,
      `Status: ${formatStatus(order.status)}`,
      `Instructions: ${order.specialInstructions || "N/A"}`,
    ].join("\n");

    window.alert(details);
  };

  // Search orders.
  const filteredOrders = orders.filter((order) => {
    const search = searchTerm.toLowerCase();

    return (
      String(order.orderNumber || "").toLowerCase().includes(search) ||
      String(getCustomerName(order)).toLowerCase().includes(search) ||
      String(order.commodity || "").toLowerCase().includes(search) ||
      String(order.status || "").toLowerCase().includes(search)
    );
  });

  return (
    <div className="dashboard-page">
      {/* PAGE HEADER */}
      <div className="dashboard-page-header">
        <div>
          <span className="page-eyebrow">OPERATIONS</span>
          <h1>Orders</h1>
          <p>Manage customer freight orders and shipments.</p>
        </div>

        <button
          type="button"
          className="btn btn-primary-custom"
          onClick={handleAddOrder}
        >
          <Plus size={18} />
          Create Order
        </button>
      </div>

      {/* ALERTS */}
      {error && !showModal && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      {success && (
        <div className="alert alert-success" role="alert">
          {success}
          <button
            type="button"
            className="btn-close float-end"
            aria-label="Dismiss"
            onClick={() => setSuccess("")}
          />
        </div>
      )}

      {/* ORDERS PANEL */}
      <div className="dashboard-panel">
        <div className="dashboard-panel-header">
          <div>
            <h3>Order Management</h3>
            <p>
              {orders.length} registered orders
            </p>
          </div>

          <button
            type="button"
            className="btn btn-outline-primary"
            onClick={loadData}
            disabled={loading}
          >
            <RefreshCw
              size={16}
              className={loading ? "spin" : ""}
            />
            Refresh
          </button>
        </div>

        {/* SEARCH */}
        <div className="d-flex gap-2 mb-3">
          <div className="position-relative flex-grow-1">
            <Search
              size={17}
              className="position-absolute"
              style={{
                left: "12px",
                top: "50%",
                transform: "translateY(-50%)",
                color: "#64748b",
              }}
            />

            <input
              type="text"
              className="form-control"
              placeholder="Search by order number, customer, commodity or status..."
              value={searchTerm}
              onChange={(event) =>
                setSearchTerm(event.target.value)
              }
              style={{ paddingLeft: "38px" }}
            />
          </div>
        </div>

        {/* TABLE */}
        <div className="table-responsive">
          <table className="table dashboard-table align-middle">
            <thead>
              <tr>
                <th>Order Number</th>
                <th>Customer</th>
                <th>Commodity</th>
                <th>Weight</th>
                <th>Pickup Date</th>
                <th>Delivery Date</th>
                <th>Freight Rate</th>
                <th>Status</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="9" className="text-center py-4">
                    Loading orders...
                  </td>
                </tr>
              ) : filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan="9" className="text-center py-5">
                    <Package
                      size={32}
                      className="mb-2 text-secondary"
                    />
                    <div>No orders found.</div>
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => (
                  <tr key={order.id}>
                    <td>
                      <strong>
                        {order.orderNumber || `ORD-${order.id}`}
                      </strong>
                    </td>

                    <td>{getCustomerName(order)}</td>

                    <td>{order.commodity || "—"}</td>

                    <td>
                      {order.freightWeight ?? "—"}
                    </td>

                    <td>{formatDate(order.pickupDate)}</td>

                    <td>{formatDate(order.deliveryDate)}</td>

                    <td>
                      {order.freightRate != null
                        ? Number(order.freightRate).toLocaleString(
                            "en-US",
                            {
                              minimumFractionDigits: 2,
                              maximumFractionDigits: 2,
                            }
                          )
                        : "—"}
                    </td>

                    <td>
                      <span
                        className={`dashboard-status-badge ${getStatusClass(
                          order.status
                        )}`}
                      >
                        {formatStatus(order.status)}
                      </span>
                    </td>

                    <td>
                      <div className="d-flex justify-content-center gap-2">
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-primary"
                          title="View order"
                          onClick={() => handleViewOrder(order)}
                        >
                          <Eye size={16} />
                        </button>

                        <button
                          type="button"
                          className="btn btn-sm btn-outline-secondary"
                          title={
                            canEditOrder(order)
                              ? "Edit order"
                              : "This order cannot be edited"
                          }
                          disabled={!canEditOrder(order)}
                          onClick={() => handleEditOrder(order)}
                        >
                          <Pencil size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ADD / EDIT ORDER POPUP */}
      {showModal && (
        <Modal
          title={editingOrder ? "Edit Order" : "Create New Order"}
          onClose={handleCloseModal}
        >
          <form onSubmit={handleSubmit}>
            {error && (
              <div className="alert alert-danger" role="alert">
                {error}
              </div>
            )}

            <div className="dashboard-form-grid">
              {/* CUSTOMER */}
              <div className="form-group">
                <label htmlFor="customerId">
                  Customer <span className="text-danger">*</span>
                </label>

                <select
                  id="customerId"
                  name="customerId"
                  className="form-select"
                  value={form.customerId}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Customer</option>

                  {customers.map((customer) => (
                    <option
                      key={customer.id}
                      value={customer.id}
                    >
                      {customer.customerName ||
                        customer.name ||
                        `Customer #${customer.id}`}
                    </option>
                  ))}
                </select>
              </div>

              {/* COMMODITY */}
              <div className="form-group">
                <label htmlFor="commodity">
                  Commodity <span className="text-danger">*</span>
                </label>

                <input
                  id="commodity"
                  name="commodity"
                  type="text"
                  className="form-control"
                  placeholder="e.g. Electronics, Food, Steel"
                  value={form.commodity}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* FREIGHT WEIGHT */}
              <div className="form-group">
                <label htmlFor="freightWeight">
                  Freight Weight <span className="text-danger">*</span>
                </label>

                <input
                  id="freightWeight"
                  name="freightWeight"
                  type="number"
                  min="0.01"
                  step="0.01"
                  className="form-control"
                  placeholder="Enter freight weight"
                  value={form.freightWeight}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* QUANTITY */}
              <div className="form-group">
                <label htmlFor="quantity">
                  Quantity <span className="text-danger">*</span>
                </label>

                <input
                  id="quantity"
                  name="quantity"
                  type="number"
                  min="1"
                  step="1"
                  className="form-control"
                  placeholder="Enter quantity"
                  value={form.quantity}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* FREIGHT RATE */}
              <div className="form-group">
                <label htmlFor="freightRate">
                  Freight Rate <span className="text-danger">*</span>
                </label>

                <input
                  id="freightRate"
                  name="freightRate"
                  type="number"
                  min="0"
                  step="0.01"
                  className="form-control"
                  placeholder="Enter freight rate"
                  value={form.freightRate}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* PICKUP DATE */}
              <div className="form-group">
                <label htmlFor="pickupDate">
                  Pickup Date <span className="text-danger">*</span>
                </label>

                <input
                  id="pickupDate"
                  name="pickupDate"
                  type="date"
                  className="form-control"
                  value={form.pickupDate}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* DELIVERY DATE */}
              <div className="form-group">
                <label htmlFor="deliveryDate">
                  Delivery Date <span className="text-danger">*</span>
                </label>

                <input
                  id="deliveryDate"
                  name="deliveryDate"
                  type="date"
                  className="form-control"
                  min={form.pickupDate || undefined}
                  value={form.deliveryDate}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* SPECIAL INSTRUCTIONS */}
              <div
                className="form-group"
                style={{ gridColumn: "1 / -1" }}
              >
                <label htmlFor="specialInstructions">
                  Special Instructions
                </label>

                <textarea
                  id="specialInstructions"
                  name="specialInstructions"
                  className="form-control"
                  rows="3"
                  placeholder="Enter additional shipment instructions..."
                  value={form.specialInstructions}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* FORM ACTIONS */}
            <div className="d-flex justify-content-end gap-2 mt-4 pt-3 border-top">
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={handleCloseModal}
                disabled={saving}
              >
                <X size={16} />
                Cancel
              </button>

              <button
                type="submit"
                className="btn btn-primary-custom"
                disabled={saving}
              >
                {saving
                  ? "Saving..."
                  : editingOrder
                    ? "Update Order"
                    : "Create Order"}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}

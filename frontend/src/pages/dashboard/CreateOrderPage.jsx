
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Save,
  Package,
  CalendarDays,
  MapPin,
  Truck,
} from "lucide-react";

import orderApi from "../../api/orderApi";
import customerApi from "../../api/customerApi";

const initialForm = {
  customerId: "",
  commodity: "",
  freightWeight: "",
  quantity: "1",
  freightRate: "",
  pickupDate: "",
  deliveryDate: "",
  originAddress: "",
  destinationAddress: "",
  specialInstructions: "",
};

export default function CreateOrderPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState(initialForm);
  const [customers, setCustomers] = useState([]);
  const [loadingCustomers, setLoadingCustomers] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadCustomers = async () => {
      try {
        const response = await customerApi.getAll();
        const data = response?.data ?? response;

        setCustomers(
          Array.isArray(data) ? data : data?.content ?? []
        );
      } catch {
        setCustomers([]);
      } finally {
        setLoadingCustomers(false);
      }
    };

    loadCustomers();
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

    if (form.deliveryDate < form.pickupDate) {
      setError("Delivery date cannot be earlier than pickup date.");
      return;
    }

    if (!form.originAddress.trim()) {
      setError("Please enter the pickup address.");
      return;
    }

    if (!form.destinationAddress.trim()) {
      setError("Please enter the delivery address.");
      return;
    }

    try {
      setSaving(true);

      await orderApi.create({
        ...form,
        customerId: Number(form.customerId),
        freightWeight: Number(form.freightWeight),
        quantity: Number(form.quantity),
        freightRate: Number(form.freightRate),
        originAddress: form.originAddress.trim(),
        destinationAddress: form.destinationAddress.trim(),
      });

      navigate("/dashboard/orders");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to create order. Please verify the backend API."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="dashboard-page">

      {/* Page Header */}
      <div className="dashboard-page-header">
        <div>
          <Link to="/dashboard/orders" className="back-link">
            <ArrowLeft size={17} />
            Back to Orders
          </Link>

          <span className="page-eyebrow">
            ORDER MANAGEMENT
          </span>

          <h1>Create New Order</h1>

          <p>
            Enter freight details, pickup location and delivery location.
          </p>
        </div>
      </div>

      {error && (
        <div className="alert alert-danger">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>

        {/* Order Information */}
        <div className="dashboard-panel mb-4">

          <div className="dashboard-panel-header">
            <div>
              <h3>
                <Package size={19} className="me-2" />
                Order Information
              </h3>

              <p>
                Basic information about this freight order.
              </p>
            </div>
          </div>

          <div className="dashboard-form-grid">

            <div className="form-group">
              <label htmlFor="customerId">
                Customer *
              </label>

              <select
                id="customerId"
                name="customerId"
                className="form-select"
                value={form.customerId}
                onChange={handleChange}
                required
                disabled={loadingCustomers}
              >
                <option value="">
                  {loadingCustomers
                    ? "Loading customers..."
                    : "Select customer"}
                </option>

                {customers.map((customer) => (
                  <option
                    key={customer.id}
                    value={customer.id}
                  >
                    {customer.customerName ||
                      customer.name ||
                      customer.companyName}
                  </option>
                ))}
              </select>

              {!loadingCustomers && customers.length === 0 && (
                <small className="text-muted">
                  No customers found. Add a customer before creating an order.
                </small>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="commodity">
                Commodity *
              </label>

              <input
                id="commodity"
                name="commodity"
                className="form-control"
                placeholder="e.g. Electronics"
                value={form.commodity}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="freightWeight">
                Freight Weight *
              </label>

              <input
                id="freightWeight"
                name="freightWeight"
                type="number"
                min="0.01"
                step="0.01"
                className="form-control"
                placeholder="Enter weight"
                value={form.freightWeight}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="quantity">
                Quantity *
              </label>

              <input
                id="quantity"
                name="quantity"
                type="number"
                min="1"
                className="form-control"
                value={form.quantity}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="freightRate">
                Freight Rate *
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

          </div>
        </div>

        {/* Shipment Locations */}
        <div className="dashboard-panel mb-4">

          <div className="dashboard-panel-header">
            <div>
              <h3>
                <MapPin size={19} className="me-2" />
                Shipment Locations
              </h3>

              <p>
                Enter complete pickup and delivery addresses.
              </p>
            </div>
          </div>

          <div className="dashboard-form-grid">

            <div className="form-group">
              <label htmlFor="originAddress">
                <MapPin size={15} className="me-1" />
                Pickup Address *
              </label>

              <textarea
                id="originAddress"
                name="originAddress"
                className="form-control"
                rows="3"
                placeholder="Street, city, state, ZIP/postal code, country"
                value={form.originAddress}
                onChange={handleChange}
                required
                maxLength={1000}
              />
            </div>

            <div className="form-group">
              <label htmlFor="destinationAddress">
                <MapPin size={15} className="me-1" />
                Delivery Address *
              </label>

              <textarea
                id="destinationAddress"
                name="destinationAddress"
                className="form-control"
                rows="3"
                placeholder="Street, city, state, ZIP/postal code, country"
                value={form.destinationAddress}
                onChange={handleChange}
                required
                maxLength={1000}
              />
            </div>

          </div>
        </div>

        {/* Shipment Schedule */}
        <div className="dashboard-panel mb-4">

          <div className="dashboard-panel-header">
            <div>
              <h3>
                <CalendarDays size={19} className="me-2" />
                Shipment Schedule
              </h3>

              <p>
                Set the expected pickup and delivery dates.
              </p>
            </div>
          </div>

          <div className="dashboard-form-grid">

            <div className="form-group">
              <label htmlFor="pickupDate">
                <MapPin size={15} className="me-1" />
                Pickup Date *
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

            <div className="form-group">
              <label htmlFor="deliveryDate">
                <Truck size={15} className="me-1" />
                Delivery Date *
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

          </div>
        </div>

        {/* Special Instructions */}
        <div className="dashboard-panel mb-4">

          <div className="dashboard-panel-header">
            <div>
              <h3>Special Instructions</h3>

              <p>
                Include additional handling or delivery requirements.
              </p>
            </div>
          </div>

          <div className="form-group">
            <textarea
              name="specialInstructions"
              className="form-control"
              rows="4"
              placeholder="Enter special instructions..."
              value={form.specialInstructions}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* Form Actions */}
        <div className="d-flex justify-content-end gap-3">

          <Link
            to="/dashboard/orders"
            className="btn btn-outline-custom"
          >
            Cancel
          </Link>

          <button
            type="submit"
            className="btn btn-primary-custom"
            disabled={saving || customers.length === 0}
          >
            <Save size={17} />

            {saving
              ? "Creating Order..."
              : "Create Order"}
          </button>

        </div>

      </form>
    </div>
  );
}

import { useEffect, useState } from "react";
import {
  Plus,
  Search,
  Users,
  RefreshCw,
  X,
  Eye,
} from "lucide-react";
import customerApi from "../../api/customerApi";

const initialForm = {
  customerName: "",
  contactPerson: "",
  email: "",
  phone: "",
  address: "",
};

export default function CustomersPage() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(initialForm);

  const loadCustomers = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await customerApi.getAll();
      const data = response?.data ?? response;

      setCustomers(
        Array.isArray(data) ? data : data?.content ?? []
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load customers. Check the backend API."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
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

    try {
      setSaving(true);

      await customerApi.create(form);

      setForm(initialForm);
      setShowForm(false);
      await loadCustomers();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to create customer. Check the backend API fields."
      );
    } finally {
      setSaving(false);
    }
  };

  const filteredCustomers = customers.filter((customer) => {
    const query = search.toLowerCase();

    return [
      customer.customerName,
      customer.name,
      customer.contactPerson,
      customer.email,
      customer.phone,
    ].some((value) => String(value ?? "").toLowerCase().includes(query));
  });

  return (
    <div className="dashboard-page">
      <div className="dashboard-page-header">
        <div>
          <span className="page-eyebrow">CUSTOMER MANAGEMENT</span>
          <h1>Customers</h1>
          <p>Manage your customer directory and contact information.</p>
        </div>

        <button
          type="button"
          className="btn btn-primary-custom"
          onClick={() => setShowForm((previous) => !previous)}
        >
          {showForm ? <X size={18} /> : <Plus size={18} />}
          {showForm ? "Close Form" : "Add Customer"}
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
              <h3>Add New Customer</h3>
              <p>Enter customer contact details.</p>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="dashboard-form-grid">
              <div className="form-group">
                <label htmlFor="customerName">Customer Name *</label>
                <input
                  id="customerName"
                  name="customerName"
                  className="form-control"
                  value={form.customerName}
                  onChange={handleChange}
                  required
                  placeholder="Customer or company name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="contactPerson">Contact Person</label>
                <input
                  id="contactPerson"
                  name="contactPerson"
                  className="form-control"
                  value={form.contactPerson}
                  onChange={handleChange}
                  placeholder="Contact person"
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
                  placeholder="customer@example.com"
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  className="form-control"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Phone number"
                />
              </div>

              <div className="form-group form-group-full">
                <label htmlFor="address">Address</label>
                <textarea
                  id="address"
                  name="address"
                  className="form-control"
                  rows="3"
                  value={form.address}
                  onChange={handleChange}
                  placeholder="Customer address"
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
                {saving ? "Saving..." : "Save Customer"}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="dashboard-panel">
        <div className="dashboard-panel-header">
          <div>
            <h3>Customer Directory</h3>
            <p>{customers.length} customers</p>
          </div>

          <button
            type="button"
            className="btn btn-outline-custom"
            onClick={loadCustomers}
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
              placeholder="Search customers..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
        </div>

        <div className="table-responsive">
          <table className="table dashboard-table align-middle">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Contact Person</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Address</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6" className="text-center py-5">
                    Loading customers...
                  </td>
                </tr>
              ) : filteredCustomers.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-5">
                    <Users size={30} className="mb-2" />
                    <p className="mb-0">No customers found.</p>
                  </td>
                </tr>
              ) : (
                filteredCustomers.map((customer) => (
                  <tr key={customer.id}>
                    <td>
                      <strong>
                        {customer.customerName || customer.name || "—"}
                      </strong>
                    </td>
                    <td>{customer.contactPerson || "—"}</td>
                    <td>{customer.email || "—"}</td>
                    <td>{customer.phone || "—"}</td>
                    <td>{customer.address || "—"}</td>
                    <td>
                      <button
                        type="button"
                        className="btn btn-sm btn-light"
                        title="View customer"
                        onClick={() =>
                          window.alert(
                            `Customer: ${customer.customerName || customer.name || customer.id}`
                          )
                        }
                      >
                        <Eye size={16} />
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

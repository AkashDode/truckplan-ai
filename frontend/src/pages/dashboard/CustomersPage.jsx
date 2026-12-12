
import { useEffect, useState } from "react";
import {
  Plus,
  Search,
  Users,
  RefreshCw,
  Pencil,
} from "lucide-react";
import customerApi from "../../api/customerApi";
import Modal from "../../components/common/Modal";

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
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [modalError, setModalError] = useState("");
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingCustomerId, setEditingCustomerId] = useState(null);
  const [form, setForm] = useState({ ...initialForm });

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

  const openCreateModal = () => {
    setEditingCustomerId(null);
    setForm({ ...initialForm });
    setModalError("");
    setShowForm(true);
  };

  const closeForm = () => {
    if (saving) return;

    setShowForm(false);
    setEditingCustomerId(null);
    setForm({ ...initialForm });
    setModalError("");
  };

  const handleEdit = (customer) => {
    setEditingCustomerId(customer.id);

    setForm({
      customerName:
        customer.customerName || customer.name || "",
      contactPerson: customer.contactPerson || "",
      email: customer.email || "",
      phone: customer.phone || "",
      address: customer.address || "",
    });

    setModalError("");
    setShowForm(true);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setModalError("");

    try {
      setSaving(true);

      if (editingCustomerId !== null) {
        await customerApi.update(editingCustomerId, form);
      } else {
        await customerApi.create(form);
      }

      setShowForm(false);
      setEditingCustomerId(null);
      setForm({ ...initialForm });

      await loadCustomers();
    } catch (err) {
      setModalError(
        err.response?.data?.message ||
          "Unable to save customer. Check the customer API."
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
      customer.address,
    ].some((value) =>
      String(value ?? "").toLowerCase().includes(query)
    );
  });

  return (
    <div className="dashboard-page">
      {/* PAGE HEADER */}
      <div className="dashboard-page-header">
        <div>
          <span className="page-eyebrow">
            CUSTOMER MANAGEMENT
          </span>

          <h1>Customers</h1>

          <p>
            Manage your customer directory and contact information.
          </p>
        </div>

        <button
          type="button"
          className="btn btn-primary-custom"
          onClick={openCreateModal}
        >
          <Plus size={18} />
          Add Customer
        </button>
      </div>

      {/* PAGE ERROR */}
      {error && (
        <div className="alert alert-warning">
          {error}
        </div>
      )}

      {/* ADD / EDIT CUSTOMER POPUP */}
      {showForm && (
        <Modal
          title={
            editingCustomerId !== null
              ? "Edit Customer"
              : "Add New Customer"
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
                <label htmlFor="customerName">
                  Customer Name *
                </label>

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
                <label htmlFor="contactPerson">
                  Contact Person
                </label>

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
                <label htmlFor="customerEmail">
                  Email
                </label>

                <input
                  id="customerEmail"
                  name="email"
                  type="email"
                  className="form-control"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="customer@example.com"
                />
              </div>

              <div className="form-group">
                <label htmlFor="customerPhone">
                  Phone
                </label>

                <input
                  id="customerPhone"
                  name="phone"
                  type="tel"
                  className="form-control"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Phone number"
                />
              </div>

              <div className="form-group form-group-full">
                <label htmlFor="customerAddress">
                  Address
                </label>

                <textarea
                  id="customerAddress"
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
                  : editingCustomerId !== null
                    ? "Update Customer"
                    : "Save Customer"}
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* CUSTOMER TABLE */}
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

        {/* SEARCH */}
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

        {/* TABLE */}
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
                    <p className="mb-0">
                      No customers found.
                    </p>
                  </td>
                </tr>
              ) : (
                filteredCustomers.map((customer) => (
                  <tr key={customer.id}>
                    <td>
                      <strong>
                        {customer.customerName ||
                          customer.name ||
                          "—"}
                      </strong>
                    </td>

                    <td>
                      {customer.contactPerson || "—"}
                    </td>

                    <td>{customer.email || "—"}</td>

                    <td>{customer.phone || "—"}</td>

                    <td>{customer.address || "—"}</td>

                    <td>
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-custom"
                        title="Edit customer"
                        onClick={() => handleEdit(customer)}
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

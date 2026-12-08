import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Plus,
  Search,
  Filter,
  Eye,
  Pencil,
  Package,
  RefreshCw,
} from "lucide-react";
import orderApi from "../../api/orderApi";

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const loadOrders = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await orderApi.getAll();
      const data = response?.data ?? response;

      setOrders(Array.isArray(data) ? data : data?.content ?? []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load orders. Please check the API connection."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const filteredOrders = orders.filter((order) => {
    const query = search.toLowerCase();

    return [
      order.orderNumber,
      order.customerName,
      order.status,
      order.commodity,
    ].some((value) => String(value ?? "").toLowerCase().includes(query));
  });

  const getStatusClass = (status) => {
    const normalized = String(status ?? "").toLowerCase();

    if (normalized.includes("deliver") || normalized === "completed") {
      return "status-badge status-success";
    }

    if (normalized.includes("transit")) {
      return "status-badge status-info";
    }

    if (normalized.includes("cancel")) {
      return "status-badge status-danger";
    }

    return "status-badge status-warning";
  };

  return (
    <div className="dashboard-page">
      <div className="dashboard-page-header">
        <div>
          <span className="page-eyebrow">OPERATIONS</span>
          <h1>Orders</h1>
          <p>Manage and monitor your freight orders.</p>
        </div>

        <Link to="/dashboard/orders/create" className="btn btn-primary-custom">
          <Plus size={18} />
          Create Order
        </Link>
      </div>

      <div className="dashboard-panel">
        <div className="dashboard-panel-header">
          <div>
            <h3>All Orders</h3>
            <p>{orders.length} orders available</p>
          </div>

          <button
            type="button"
            className="btn btn-outline-custom"
            onClick={loadOrders}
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
              placeholder="Search orders..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <button type="button" className="btn btn-outline-custom" disabled>
            <Filter size={16} />
            Filters
          </button>
        </div>

        {error && (
          <div className="alert alert-warning mx-3">
            {error}
          </div>
        )}

        <div className="table-responsive">
          <table className="table dashboard-table align-middle">
            <thead>
              <tr>
                <th>Order Number</th>
                <th>Customer</th>
                <th>Commodity</th>
                <th>Pickup Date</th>
                <th>Delivery Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="7" className="text-center py-5">
                    Loading orders...
                  </td>
                </tr>
              ) : filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center py-5">
                    <Package size={30} className="mb-2" />
                    <p className="mb-0">
                      {search ? "No matching orders found." : "No orders found."}
                    </p>
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => (
                  <tr key={order.id}>
                    <td>
                      <strong>{order.orderNumber || `#${order.id}`}</strong>
                    </td>
                    <td>{order.customerName || order.customer?.name || "—"}</td>
                    <td>{order.commodity || "—"}</td>
                    <td>{order.pickupDate || "—"}</td>
                    <td>{order.deliveryDate || "—"}</td>
                    <td>
                      <span className={getStatusClass(order.status)}>
                        {order.status || "Pending"}
                      </span>
                    </td>
                    <td>
                      <div className="d-flex gap-2">
                        <button
                          type="button"
                          className="btn btn-sm btn-light"
                          title="View order"
                          onClick={() =>
                            window.alert(
                              `Order details for ${order.orderNumber || order.id}`
                            )
                          }
                        >
                          <Eye size={16} />
                        </button>

                        <button
                          type="button"
                          className="btn btn-sm btn-light"
                          title="Edit order"
                          disabled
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
    </div>
  );
}

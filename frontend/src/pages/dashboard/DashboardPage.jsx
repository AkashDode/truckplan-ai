
import { useCallback, useEffect, useState } from "react";
import {
  Package,
  Truck,
  Users,
  TrendingUp,
  ArrowUpRight,
  Clock,
  MapPin,
  Activity,
  CalendarDays,
  RefreshCw,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import orderApi from "../../api/orderApi";
import dispatchApi from "../../api/dispatchApi";
import driverApi from "../../api/driverApi";
import truckApi from "../../api/truckApi";

// Supports normal arrays and paginated API responses.
const extractRows = (response) => {
  if (Array.isArray(response)) return response;
  if (Array.isArray(response?.content)) return response.content;
  if (Array.isArray(response?.data)) return response.data;
  if (Array.isArray(response?.items)) return response.items;
  return [];
};

const formatStatus = (status) => {
  if (!status) return "N/A";

  return status
    .toString()
    .replaceAll("_", " ")
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase());
};

const formatDate = (date) => {
  if (!date) return "—";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "—";

  return parsedDate.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const getLatest = (items, dateFields) => {
  return [...items]
    .sort((a, b) => {
      const getTime = (item) => {
        for (const field of dateFields) {
          if (item[field]) {
            const time = new Date(item[field]).getTime();
            if (!Number.isNaN(time)) return time;
          }
        }

        return 0;
      };

      return getTime(b) - getTime(a);
    })
    .slice(0, 5);
};

export default function DashboardPage() {
  const navigate = useNavigate();

  const [dashboard, setDashboard] = useState({
    orders: [],
    dispatches: [],
    drivers: [],
    trucks: [],
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadDashboard = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const [
        ordersResponse,
        dispatchesResponse,
        driversResponse,
        trucksResponse,
      ] = await Promise.all([
        orderApi.getAll(),
        dispatchApi.getAll(),
        driverApi.getAll(),
        truckApi.getAll(),
      ]);

      setDashboard({
        orders: extractRows(ordersResponse),
        dispatches: extractRows(dispatchesResponse),
        drivers: extractRows(driversResponse),
        trucks: extractRows(trucksResponse),
      });
    } catch (err) {
      console.error("Dashboard loading failed:", err);

      setError(
        err.response?.data?.message ||
          "Unable to load dashboard information. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const { orders, dispatches, drivers, trucks } = dashboard;

  const activeDispatches = dispatches.filter((dispatch) =>
    ["PENDING", "ASSIGNED", "IN_TRANSIT"].includes(
      dispatch.status?.toUpperCase()
    )
  );

  const availableDrivers = drivers.filter(
    (driver) => driver.status?.toUpperCase() === "AVAILABLE"
  );

  const latestOrders = getLatest(orders, [
    "createdAt",
    "pickupDate",
    "id",
  ]);

  const latestDispatches = getLatest(dispatches, [
    "createdAt",
    "dispatchDate",
    "id",
  ]);

  const stats = [
    {
      title: "Total Orders",
      value: orders.length,
      change: "Registered customer orders",
      icon: Package,
      color: "blue",
      link: "/dashboard/orders",
    },
    {
      title: "Active Dispatches",
      value: activeDispatches.length,
      change: "Pending and in-progress assignments",
      icon: Truck,
      color: "teal",
      link: "/dashboard/dispatch",
    },
    {
      title: "Available Drivers",
      value: availableDrivers.length,
      change: "Ready for dispatch",
      icon: Users,
      color: "purple",
      link: "/dashboard/drivers",
    },
    {
      title: "Fleet Vehicles",
      value: trucks.length,
      change: "Registered trucks",
      icon: TrendingUp,
      color: "orange",
      link: "/dashboard/trucks",
    },
  ];

  const quickActions = [
    {
      title: "Create New Order",
      description: "Add a new customer shipment order.",
      icon: Package,
      link: "/dashboard/orders?modal=create",
    },
    {
      title: "Manage Dispatch",
      description: "Assign drivers and fleet vehicles.",
      icon: Truck,
      link: "/dashboard/dispatch",
    },
    {
      title: "Track Shipments",
      description: "Monitor shipment progress.",
      icon: MapPin,
      link: "/dashboard/tracking",
    },
    {
      title: "Manage Drivers",
      description: "View your driver directory.",
      icon: Users,
      link: "/dashboard/drivers",
    },
  ];

  const openCreateOrder = () => {
    navigate("/dashboard/orders?modal=create");
  };

  return (
    <div className="dashboard-page">
      {/* PAGE HEADER */}
      <div className="dashboard-page-header">
        <div>
          <span className="page-eyebrow">OVERVIEW</span>
          <h1>Dashboard</h1>
          <p>
            Welcome to TruckPlan AI. Here's your logistics
            operations overview.
          </p>
        </div>

        <div className="dashboard-header-date">
          <CalendarDays size={17} />

          {new Date().toLocaleDateString("en-US", {
            weekday: "short",
            month: "short",
            day: "numeric",
            year: "numeric",
          })}

          <button
            type="button"
            onClick={loadDashboard}
            disabled={loading}
            title="Refresh dashboard"
            className="dashboard-refresh-button"
          >
            <RefreshCw size={16} />
          </button>
        </div>
      </div>

      {/* ERROR MESSAGE */}
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}

          <button
            type="button"
            className="btn btn-sm btn-outline-danger ms-3"
            onClick={loadDashboard}
          >
            Retry
          </button>
        </div>
      )}

      {/* KPI CARDS */}
      <div className="dashboard-kpi-grid">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              to={item.link}
              className="dashboard-kpi-card dashboard-kpi-link"
              key={item.title}
            >
              <div className="dashboard-kpi-content">
                <span>{item.title}</span>

                <h2>
                  {loading ? "..." : item.value.toLocaleString()}
                </h2>

                <small>{item.change}</small>
              </div>

              <div className={`dashboard-kpi-icon ${item.color}`}>
                <Icon size={23} />
              </div>
            </Link>
          );
        })}
      </div>

      {/* MAIN CONTENT */}
      <div className="dashboard-content-grid">
        <div className="dashboard-panel dashboard-overview-panel">
          <div className="dashboard-panel-header">
            <div>
              <h3>Operations Overview</h3>
              <p>Your logistics activity at a glance.</p>
            </div>

            <Activity size={21} />
          </div>

          <div className="dashboard-empty-state">
            <div className="dashboard-empty-icon">
              <TrendingUp size={30} />
            </div>

            <h4>
              {loading
                ? "Loading your operations..."
                : error
                  ? "Operations data unavailable"
                  : "Your operations are active"}
            </h4>

            <p>
              {loading
                ? "Retrieving your latest orders, dispatches and fleet information."
                : error
                  ? "Please refresh the dashboard after checking your API connection."
                  : `You currently have ${orders.length} orders and ${activeDispatches.length} active dispatches.`}
            </p>

            {!loading && !error && (
              <button
                type="button"
                className="btn btn-primary-custom"
                onClick={openCreateOrder}
              >
                Create New Order
                <ArrowUpRight size={17} />
              </button>
            )}
          </div>
        </div>

        {/* QUICK ACTIONS */}
        <div className="dashboard-panel">
          <div className="dashboard-panel-header">
            <div>
              <h3>Quick Actions</h3>
              <p>Frequently used operations.</p>
            </div>
          </div>

          <div className="dashboard-quick-actions">
            {quickActions.map((action) => {
              const Icon = action.icon;

              return (
                <Link
                  to={action.link}
                  className="dashboard-quick-action"
                  key={action.title}
                >
                  <div className="quick-action-icon">
                    <Icon size={20} />
                  </div>

                  <div>
                    <strong>{action.title}</strong>
                    <p>{action.description}</p>
                  </div>

                  <ArrowUpRight size={17} />
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* BOTTOM SECTION */}
      <div className="dashboard-content-grid dashboard-bottom-grid">
        {/* RECENT ORDERS */}
        <div className="dashboard-panel">
          <div className="dashboard-panel-header">
            <div>
              <h3>Recent Orders</h3>
              <p>Your latest customer orders.</p>
            </div>

            <Link
              to="/dashboard/orders"
              className="dashboard-text-link"
            >
              View All
            </Link>
          </div>

          {loading ? (
            <div className="dashboard-empty-row">
              Loading orders...
            </div>
          ) : latestOrders.length === 0 ? (
            <div className="dashboard-empty-row">
              <Package size={24} />
              <span>No orders available yet.</span>
            </div>
          ) : (
            <div className="dashboard-recent-list">
              {latestOrders.map((order) => (
                <div
                  className="dashboard-empty-row"
                  key={order.id ?? order.orderNumber}
                >
                  <Package size={21} />

                  <div className="dashboard-recent-details">
                    <strong>
                      {order.orderNumber || `Order #${order.id}`}
                    </strong>

                    <small>
                      {order.commodity || "Freight order"} ·{" "}
                      {formatDate(order.pickupDate)}
                    </small>
                  </div>

                  <span className="dashboard-status-badge">
                    {formatStatus(order.status)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* DISPATCH ACTIVITY */}
        <div className="dashboard-panel">
          <div className="dashboard-panel-header">
            <div>
              <h3>Dispatch Activity</h3>
              <p>Latest fleet assignment activity.</p>
            </div>

            <Link
              to="/dashboard/dispatch"
              className="dashboard-text-link"
            >
              View Board
            </Link>
          </div>

          {loading ? (
            <div className="dashboard-empty-row">
              Loading dispatches...
            </div>
          ) : latestDispatches.length === 0 ? (
            <div className="dashboard-empty-row">
              <Clock size={24} />
              <span>No dispatch activity available.</span>
            </div>
          ) : (
            <div className="dashboard-recent-list">
              {latestDispatches.map((dispatch) => (
                <div
                  className="dashboard-empty-row"
                  key={dispatch.id}
                >
                  <Truck size={21} />

                  <div className="dashboard-recent-details">
                    <strong>
                      {dispatch.orderNumber ||
                        `Dispatch #${dispatch.id}`}
                    </strong>

                    <small>
                      {dispatch.truckNumber || "Truck unassigned"} ·{" "}
                      {dispatch.driverName || "Driver unassigned"} ·{" "}
                      {formatDate(dispatch.dispatchDate)}
                    </small>
                  </div>

                  <span className="dashboard-status-badge">
                    {formatStatus(dispatch.status)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

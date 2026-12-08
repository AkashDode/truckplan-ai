
import {
  Package,
  Truck,
  Users,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  MapPin,
  Activity,
  CalendarDays,
} from "lucide-react";
import { Link } from "react-router-dom";

const stats = [
  {
    title: "Total Orders",
    value: "0",
    change: "Order overview",
    icon: Package,
    color: "blue",
    link: "/dashboard/orders",
  },
  {
    title: "Active Dispatches",
    value: "0",
    change: "Currently assigned",
    icon: Truck,
    color: "teal",
    link: "/dashboard/dispatch",
  },
  {
    title: "Available Drivers",
    value: "0",
    change: "Ready for dispatch",
    icon: Users,
    color: "purple",
    link: "/dashboard/drivers",
  },
  {
    title: "Fleet Vehicles",
    value: "0",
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
    link: "/dashboard/orders/create",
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

export default function DashboardPage() {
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
        </div>
      </div>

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
                <h2>{item.value}</h2>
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

            <h4>Your operations will appear here</h4>

            <p>
              Once you start creating orders and dispatching
              shipments, your operational activity will be
              displayed here.
            </p>

            <Link
              to="/dashboard/orders/create"
              className="btn btn-primary-custom"
            >
              Create Your First Order
              <ArrowUpRight size={17} />
            </Link>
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
        <div className="dashboard-panel">
          <div className="dashboard-panel-header">
            <div>
              <h3>Recent Orders</h3>
              <p>Your latest customer orders.</p>
            </div>

            <Link to="/dashboard/orders" className="dashboard-text-link">
              View All
            </Link>
          </div>

          <div className="dashboard-empty-row">
            <Package size={24} />
            <span>No orders available yet.</span>
          </div>
        </div>

        <div className="dashboard-panel">
          <div className="dashboard-panel-header">
            <div>
              <h3>Dispatch Activity</h3>
              <p>Latest fleet assignment activity.</p>
            </div>

            <Link to="/dashboard/dispatch" className="dashboard-text-link">
              View Board
            </Link>
          </div>

          <div className="dashboard-empty-row">
            <Clock size={24} />
            <span>No dispatch activity available.</span>
          </div>
        </div>
      </div>
    </div>
  );
}

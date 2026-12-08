import { Link } from "react-router-dom";
import {
  ArrowRight,
  BarChart3,
  Truck,
  Package,
  MapPin,
  ShieldCheck,
  Clock,
  Users,
  CheckCircle2,
  Activity,
  Route,
  ClipboardList,
} from "lucide-react";

function HomePage() {
  const features = [
    {
      icon: Package,
      title: "Order Management",
      description:
        "Manage freight orders, customer details, pickup schedules and delivery information from one workspace.",
    },
    {
      icon: Truck,
      title: "Fleet Management",
      description:
        "Organize trucks, trailers, vehicle information and fleet availability.",
    },
    {
      icon: Users,
      title: "Driver Management",
      description:
        "Maintain driver profiles, license information and operational assignments.",
    },
    {
      icon: Route,
      title: "Dispatch Management",
      description:
        "Coordinate loads, drivers and equipment through a centralized dispatch workflow.",
    },
    {
      icon: MapPin,
      title: "Shipment Tracking",
      description:
        "Follow shipment progress and keep customers informed about delivery status.",
    },
    {
      icon: BarChart3,
      title: "Reports & Analytics",
      description:
        "Understand operational activity through organized reports and performance insights.",
    },
  ];

  const products = [
    {
      icon: ClipboardList,
      title: "Order Management",
      description: "Create, organize and manage freight orders.",
    },
    {
      icon: Truck,
      title: "Fleet Operations",
      description: "Manage trucks, trailers and driver assignments.",
    },
    {
      icon: Activity,
      title: "Real-time Visibility",
      description: "Monitor shipment progress and dispatch activity.",
    },
  ];

  return (
    <>
      <section className="hero-section">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <div className="hero-content">
                <span className="hero-label">
                  <span className="hero-label-dot" />
                  SMART LOGISTICS MANAGEMENT
                </span>

                <h1>
                  Move freight.
                  <br />
                  <span>Manage smarter.</span>
                  <br />
                  Deliver better.
                </h1>

                <p>
                  TruckPlan AI brings orders, fleet operations, drivers and
                  dispatch workflows together in one connected logistics
                  management platform.
                </p>

                <div className="hero-actions">
                  <Link to="/demo" className="btn btn-primary-custom">
                    Request a Demo <ArrowRight size={18} />
                  </Link>

                  <Link to="/products" className="btn btn-outline-custom">
                    Explore Platform
                  </Link>
                </div>

                <div className="hero-trust">
                  <span>
                    <CheckCircle2 size={16} /> Connected workflows
                  </span>
                  <span>
                    <CheckCircle2 size={16} /> Centralized operations
                  </span>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="hero-visual">
                <div className="hero-dashboard-card">
                  <div className="hero-dashboard-header">
                    <div>
                      <span>OPERATIONS OVERVIEW</span>
                      <h5>Fleet Dashboard</h5>
                    </div>
                    <span className="dashboard-status">
                      <span /> Overview
                    </span>
                  </div>

                  <div className="hero-dashboard-stats">
                    <div className="preview-stat">
                      <span>Total Orders</span>
                      <strong>248</strong>
                      <small>Illustrative data</small>
                    </div>
                    <div className="preview-stat">
                      <span>Active Trucks</span>
                      <strong>36</strong>
                      <small>Illustrative data</small>
                    </div>
                    <div className="preview-stat">
                      <span>In Transit</span>
                      <strong>52</strong>
                      <small>Illustrative data</small>
                    </div>
                  </div>

                  <div className="preview-chart-section">
                    <div className="preview-chart-heading">
                      <div>
                        <strong>Shipment Activity</strong>
                        <span>Sample weekly overview</span>
                      </div>
                      <BarChart3 size={20} />
                    </div>

                    <div className="preview-chart">
                      {[42, 65, 48, 82, 58, 92, 70].map((height, index) => (
                        <div className="preview-chart-column" key={index}>
                          <span style={{ height: `${height}%` }} />
                        </div>
                      ))}
                    </div>

                    <div className="preview-chart-labels">
                      {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
                        (day) => (
                          <span key={day}>{day}</span>
                        )
                      )}
                    </div>
                  </div>

                  <div className="preview-shipment">
                    <div className="preview-shipment-icon">
                      <Truck size={20} />
                    </div>
                    <div>
                      <strong>Shipment operations</strong>
                      <span>Centralized dispatch visibility</span>
                    </div>
                    <CheckCircle2 size={19} />
                  </div>
                </div>

                <div className="hero-floating-card">
                  <ShieldCheck size={22} />
                  <div>
                    <strong>One connected platform</strong>
                    <span>Orders to delivery</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="trust-section">
        <div className="container">
          <div className="trust-content">
            <span>BUILT AROUND YOUR OPERATIONS</span>
            <div className="trust-items">
              <span className="trust-item"><Truck size={18} /> Fleet</span>
              <span className="trust-item"><Package size={18} /> Orders</span>
              <span className="trust-item"><Users size={18} /> Drivers</span>
              <span className="trust-item"><Route size={18} /> Dispatch</span>
              <span className="trust-item"><MapPin size={18} /> Tracking</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="section-heading text-center">
            <span className="section-eyebrow">PLATFORM CAPABILITIES</span>
            <h2 className="section-title">
              Everything your logistics operation needs
            </h2>
            <p className="section-description">
              Bring essential transportation workflows into one organized
              workspace.
            </p>
          </div>

          <div className="row g-4 mt-3">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div className="col-md-6 col-lg-4" key={feature.title}>
                  <div className="feature-card h-100">
                    <div className="feature-icon">
                      <Icon size={25} />
                    </div>
                    <h5>{feature.title}</h5>
                    <p>{feature.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="operations-section section-padding">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <span className="section-eyebrow">CONNECTED OPERATIONS</span>
              <h2 className="section-title">
                From order creation to final delivery
              </h2>
              <p className="section-description">
                Coordinate the important steps of freight operations through
                a structured workflow that connects your team and resources.
              </p>

              <div className="benefits-list">
                {[
                  "Centralized freight order information",
                  "Organized fleet and driver records",
                  "Coordinated dispatch assignments",
                  "Shipment status visibility",
                ].map((item) => (
                  <div className="benefit-item" key={item}>
                    <CheckCircle2 size={19} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <Link to="/solutions" className="btn btn-primary-custom mt-3">
                Explore Solutions <ArrowRight size={18} />
              </Link>
            </div>

            <div className="col-lg-6">
              <div className="operations-visual">
                <div className="operations-main-card">
                  <span className="section-eyebrow">WORKFLOW OVERVIEW</span>
                  <h5>Freight Operations</h5>

                  {[
                    ["01", "Order Created", "Freight details recorded"],
                    ["02", "Dispatch Assigned", "Driver and vehicle coordinated"],
                    ["03", "Shipment In Transit", "Shipment progress monitored"],
                    ["04", "Delivery Completed", "Delivery status updated"],
                  ].map(([number, title, description]) => (
                    <div className="operations-route" key={number}>
                      <div className="route-point">{number}</div>
                      <div>
                        <strong>{title}</strong>
                        <span>{description}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="section-heading-row">
            <div>
              <span className="section-eyebrow">TRUCKPLAN AI PLATFORM</span>
              <h2 className="section-title">One workspace. Connected teams.</h2>
            </div>
            <Link to="/products" className="section-view-link">
              View all products <ArrowRight size={17} />
            </Link>
          </div>

          <div className="row g-4 mt-2">
            {products.map((product) => {
              const Icon = product.icon;

              return (
                <div className="col-md-4" key={product.title}>
                  <div className="product-card h-100">
                    <div className="product-icon">
                      <Icon size={25} />
                    </div>
                    <h5>{product.title}</h5>
                    <p>{product.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <span className="section-eyebrow">GET STARTED</span>
            <h2>Bring your logistics operations together.</h2>
            <p>
              Explore how TruckPlan AI can help organize your transportation
              workflows.
            </p>
            <div className="hero-actions justify-content-center">
              <Link to="/demo" className="btn btn-light-custom">
                Request a Demo <ArrowRight size={18} />
              </Link>
              <Link to="/contact" className="btn btn-outline-light-custom">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default HomePage;

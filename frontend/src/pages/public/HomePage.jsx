import { Link } from "react-router-dom";
import {
  ArrowRight,
  BarChart3,
  Truck,
  Package,
  MapPin,
  ShieldCheck,
  Users,
  CheckCircle2,
  Activity,
  Route,
  ClipboardList,
} from "lucide-react";
import "../../styles/home-workflow.css";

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

  const workflowSteps = [
    {
      number: "01",
      title: "Order Created",
      description: "Freight details and pickup information recorded",
      color: "#2879F6",
      icon: Package,
      label: "ORDER",
    },
    {
      number: "02",
      title: "Dispatch Assigned",
      description: "Driver, truck and trailer coordinated",
      color: "#8B5CF6",
      icon: ClipboardList,
      label: "DISPATCH",
    },
    {
      number: "03",
      title: "Shipment In Transit",
      description: "Shipment movement and progress monitored",
      color: "#06B6D4",
      icon: Truck,
      label: "IN TRANSIT",
    },
    {
      number: "04",
      title: "Delivery Completed",
      description: "Final delivery status successfully updated",
      color: "#16A34A",
      icon: CheckCircle2,
      label: "DELIVERED",
    },
  ];

  return (
    <>
      {/* HERO */}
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

      {/* TRUST STRIP */}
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

      {/* PLATFORM CAPABILITIES */}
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

      {/* ANIMATED FREIGHT OPERATIONS WORKFLOW */}
      <section className="operations-section section-padding home-workflow-section">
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
              <div className="home-workflow-visual">
                <div className="home-workflow-card">
                  <div className="home-workflow-heading">
                    <div>
                      <span className="home-workflow-eyebrow">
                        WORKFLOW OVERVIEW
                      </span>
                      <h3>Freight Operations</h3>
                      <p>Every shipment. Every stage. One connected journey.</p>
                    </div>

                    <span className="home-workflow-badge">
                      <span className="home-workflow-badge-dot" />
                      WORKFLOW PREVIEW
                    </span>
                  </div>

                  <div className="home-workflow-timeline">
                    <div className="home-workflow-track" aria-hidden="true">
                      <span className="home-workflow-track-progress" />
                    </div>

                    <div className="home-workflow-truck" aria-hidden="true">
                      <Truck size={19} />
                    </div>

                    {workflowSteps.map((step, index) => {
                      const Icon = step.icon;

                      return (
                        <div
                          className={`home-workflow-step home-workflow-step-${index + 1}`}
                          key={step.number}
                          style={{
                            "--stage-color": step.color,
                            "--stage-index": index,
                          }}
                        >
                          <div className="home-workflow-step-marker">
                            <Icon size={18} />
                          </div>

                          <div className="home-workflow-step-content">
                            <div className="home-workflow-step-meta">
                              <span className="home-workflow-step-number">
                                {step.number}
                              </span>
                              <span className="home-workflow-step-label">
                                {step.label}
                              </span>
                            </div>
                            <strong>{step.title}</strong>
                            <span className="home-workflow-step-description">
                              {step.description}
                            </span>
                          </div>

                          <CheckCircle2
                            className="home-workflow-step-check"
                            size={18}
                          />
                        </div>
                      );
                    })}
                  </div>

                  <div className="home-workflow-footer">
                    <span className="home-workflow-footer-icon">
                      <Route size={18} />
                    </span>
                    <span className="home-workflow-footer-copy">
                      <strong>One connected logistics journey</strong>
                      <span>From order booking to successful delivery</span>
                    </span>
                    <ArrowRight
                      className="home-workflow-footer-arrow"
                      size={19}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="section-padding">
        <div className="container">
          <div className="section-heading-row">
            <div>
              <span className="section-eyebrow">TRUCKPLAN AI PLATFORM</span>
              <h2 className="section-title">
                One workspace. Connected teams.
              </h2>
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

      {/* CALL TO ACTION */}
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

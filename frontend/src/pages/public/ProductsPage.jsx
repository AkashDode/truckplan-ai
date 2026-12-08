import { Link } from "react-router-dom";

import {
  ArrowRight,
  ArrowUpRight,
  ClipboardList,
  Truck,
  Users,
  Radio,
  MapPin,
  FileText,
  BarChart3,
  Package,
  CalendarDays,
  ShieldCheck,
  Workflow,
  CheckCircle2,
  Container,
  Route,
} from "lucide-react";

function ProductsPage() {
  const products = [
    {
      icon: ClipboardList,
      number: "01",
      title: "Order Management",
      description:
        "Manage customer orders and freight information from creation through delivery.",
      features: [
        "Create and manage customer orders",
        "Store pickup and delivery details",
        "Maintain freight and commodity information",
        "Track order status",
      ],
    },
    {
      icon: Truck,
      number: "02",
      title: "Fleet Management",
      description:
        "Maintain an organized record of trucks, trailers and fleet availability.",
      features: [
        "Manage truck information",
        "Maintain trailer records",
        "Monitor vehicle status",
        "Organize fleet resources",
      ],
    },
    {
      icon: Users,
      number: "03",
      title: "Driver Management",
      description:
        "Keep driver records and important qualification details accessible.",
      features: [
        "Maintain driver profiles",
        "Store license information",
        "Monitor driver availability",
        "Organize driver assignments",
      ],
    },
    {
      icon: Workflow,
      number: "04",
      title: "Dispatch Management",
      description:
        "Coordinate orders, drivers, trucks and trailers through structured dispatch workflows.",
      features: [
        "Create dispatch assignments",
        "Assign drivers and vehicles",
        "Maintain dispatch schedules",
        "Monitor dispatch status",
      ],
    },
    {
      icon: Radio,
      number: "05",
      title: "Shipment Tracking",
      description:
        "Organize shipment records and tracking events for better delivery visibility.",
      features: [
        "Maintain shipment information",
        "Record tracking events",
        "Monitor shipment status",
        "Provide tracking lookup",
      ],
    },
    {
      icon: BarChart3,
      number: "06",
      title: "Reports & Analytics",
      description:
        "Review operational information through organized reports and business insights.",
      features: [
        "Order reports",
        "Dispatch reports",
        "Fleet reports",
        "Driver reports",
      ],
    },
  ];

  const workflowSteps = [
    {
      icon: Package,
      title: "Create an Order",
      description:
        "Record customer, freight, pickup and delivery information.",
    },
    {
      icon: CalendarDays,
      title: "Plan a Dispatch",
      description:
        "Coordinate the order with available drivers and fleet resources.",
    },
    {
      icon: Route,
      title: "Manage the Shipment",
      description:
        "Maintain shipment progress and tracking information.",
    },
    {
      icon: BarChart3,
      title: "Review Operations",
      description:
        "Use organized reports to understand operational activity.",
    },
  ];

  return (
    <>
      {/* =================================
          PAGE HERO
      ================================= */}

      <section className="page-banner products-banner">
        <div className="container">
          <div className="page-banner-content">

            <span className="section-eyebrow">
              TRUCKPLAN AI PLATFORM
            </span>

            <h1>
              Powerful Tools for
              <span> Smarter Logistics Management.</span>
            </h1>

            <p>
              Explore connected transportation management
              modules designed to organize orders, fleet,
              drivers, dispatch operations and shipments.
            </p>

            <div className="page-banner-actions">
              <Link to="/register" className="btn btn-primary">
                Get Started
                <ArrowRight size={17} />
              </Link>

              <Link
                to="/demo"
                className="btn btn-outline-primary"
              >
                Request a Demo
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* =================================
          PRODUCT INTRODUCTION
      ================================= */}

      <section className="products-intro section-padding">
        <div className="container">

          <div className="text-center">
            <span className="section-eyebrow">
              ONE CONNECTED WORKSPACE
            </span>

            <h2 className="section-title">
              Manage Your Business from One Platform
            </h2>

            <p className="section-description mx-auto">
              TruckPlan AI brings essential transportation
              workflows together, helping your team manage
              operational information in a structured way.
            </p>
          </div>

          <div className="row g-4 mt-4">

            <div className="col-md-4">
              <div className="product-highlight-card">
                <div className="product-highlight-icon">
                  <Container size={27} />
                </div>

                <h5>Centralized Information</h5>

                <p>
                  Keep important customer, order, fleet and
                  shipment records in one workspace.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="product-highlight-card">
                <div className="product-highlight-icon">
                  <Workflow size={27} />
                </div>

                <h5>Connected Workflows</h5>

                <p>
                  Organize the relationship between orders,
                  dispatch assignments and shipments.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="product-highlight-card">
                <div className="product-highlight-icon">
                  <ShieldCheck size={27} />
                </div>

                <h5>Organized Access</h5>

                <p>
                  Support structured company workspaces and
                  authenticated platform access.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =================================
          PRODUCT MODULES
      ================================= */}

      <section className="product-modules-section section-padding">
        <div className="container">

          <div className="section-heading-row">
            <div>
              <span className="section-eyebrow">
                PLATFORM MODULES
              </span>

              <h2 className="section-title">
                Explore Our Products
              </h2>

              <p className="section-description">
                Each module focuses on an important part of
                transportation management.
              </p>
            </div>
          </div>

          <div className="row g-4 mt-3">

            {products.map((product) => {
              const Icon = product.icon;

              return (
                <div
                  className="col-md-6 col-lg-4"
                  key={product.number}
                >
                  <div className="product-module-card">

                    <div className="product-module-top">
                      <div className="product-module-icon">
                        <Icon size={26} />
                      </div>

                      <span className="product-module-number">
                        {product.number}
                      </span>
                    </div>

                    <h4>{product.title}</h4>

                    <p>{product.description}</p>

                    <div className="product-module-divider" />

                    <ul className="product-module-features">
                      {product.features.map((feature) => (
                        <li key={feature}>
                          <CheckCircle2 size={16} />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      to="/demo"
                      className="product-module-link"
                    >
                      Explore Module
                      <ArrowUpRight size={17} />
                    </Link>

                  </div>
                </div>
              );
            })}

          </div>
        </div>
      </section>

      {/* =================================
          HOW IT WORKS
      ================================= */}

      <section className="product-workflow-section section-padding">
        <div className="container">

          <div className="text-center">
            <span className="section-eyebrow">
              HOW IT WORKS
            </span>

            <h2 className="section-title">
              From Customer Order to Delivery
            </h2>

            <p className="section-description mx-auto">
              Follow a connected operational workflow
              through the TruckPlan AI platform.
            </p>
          </div>

          <div className="row g-4 mt-4">

            {workflowSteps.map((step, index) => {
              const Icon = step.icon;

              return (
                <div className="col-md-6 col-lg-3" key={index}>
                  <div className="workflow-step-card">

                    <div className="workflow-step-number">
                      STEP 0{index + 1}
                    </div>

                    <div className="workflow-step-icon">
                      <Icon size={27} />
                    </div>

                    <h5>{step.title}</h5>

                    <p>{step.description}</p>

                    {index !== workflowSteps.length - 1 && (
                      <div className="workflow-step-arrow">
                        <ArrowRight size={19} />
                      </div>
                    )}

                  </div>
                </div>
              );
            })}

          </div>
        </div>
      </section>

      {/* =================================
          PLATFORM BENEFITS
      ================================= */}

      <section className="product-benefits-section section-padding">
        <div className="container">

          <div className="row align-items-center g-5">

            <div className="col-lg-6">
              <div className="product-benefits-visual">

                <div className="benefit-dashboard-card">

                  <div className="benefit-dashboard-heading">
                    <div>
                      <span>WORKSPACE OVERVIEW</span>
                      <h5>Operations Center</h5>
                    </div>

                    <Truck size={24} />
                  </div>

                  <div className="benefit-dashboard-row">
                    <div className="benefit-dashboard-icon blue">
                      <ClipboardList size={19} />
                    </div>

                    <div>
                      <strong>Order Management</strong>
                      <span>Customer and freight records</span>
                    </div>

                    <CheckCircle2 size={18} />
                  </div>

                  <div className="benefit-dashboard-row">
                    <div className="benefit-dashboard-icon green">
                      <Truck size={19} />
                    </div>

                    <div>
                      <strong>Fleet Management</strong>
                      <span>Trucks and trailers</span>
                    </div>

                    <CheckCircle2 size={18} />
                  </div>

                  <div className="benefit-dashboard-row">
                    <div className="benefit-dashboard-icon purple">
                      <Users size={19} />
                    </div>

                    <div>
                      <strong>Driver Management</strong>
                      <span>Profiles and assignments</span>
                    </div>

                    <CheckCircle2 size={18} />
                  </div>

                  <div className="benefit-dashboard-row">
                    <div className="benefit-dashboard-icon orange">
                      <MapPin size={19} />
                    </div>

                    <div>
                      <strong>Shipment Tracking</strong>
                      <span>Shipment records and events</span>
                    </div>

                    <CheckCircle2 size={18} />
                  </div>

                  <div className="benefit-dashboard-footer">
                    <ShieldCheck size={17} />
                    Connected transportation workspace
                  </div>

                </div>

              </div>
            </div>

            <div className="col-lg-6">

              <span className="section-eyebrow">
                WHY TRUCKPLAN AI
              </span>

              <h2 className="section-title">
                Designed Around Real Transportation Workflows
              </h2>

              <p className="section-description">
                Transportation businesses manage multiple
                resources and activities every day. TruckPlan AI
                brings those areas into a consistent workspace.
              </p>

              <div className="product-benefit-list">

                <div>
                  <CheckCircle2 size={19} />
                  <span>
                    Reduce scattered operational information.
                  </span>
                </div>

                <div>
                  <CheckCircle2 size={19} />
                  <span>
                    Keep customer and freight records organized.
                  </span>
                </div>

                <div>
                  <CheckCircle2 size={19} />
                  <span>
                    Coordinate fleet and dispatch activities.
                  </span>
                </div>

                <div>
                  <CheckCircle2 size={19} />
                  <span>
                    Maintain shipment and tracking information.
                  </span>
                </div>

                <div>
                  <CheckCircle2 size={19} />
                  <span>
                    Review operational information through reports.
                  </span>
                </div>

              </div>

              <Link
                to="/solutions"
                className="btn btn-primary mt-4"
              >
                View Business Solutions
                <ArrowRight size={17} />
              </Link>

            </div>

          </div>
        </div>
      </section>

      {/* =================================
          CTA
      ================================= */}

      <section className="cta-section">
        <div className="container">

          <div className="cta-content">

            <div>
              <span className="cta-label">
                DISCOVER TRUCKPLAN AI
              </span>

              <h2>
                Bring Your Logistics Workflows Together.
              </h2>

              <p>
                Explore the platform and discover a more
                organized approach to transportation management.
              </p>
            </div>

            <div className="cta-actions">
              <Link
                to="/register"
                className="btn btn-light btn-lg"
              >
                Get Started
                <ArrowRight size={17} />
              </Link>

              <Link
                to="/contact"
                className="btn btn-outline-light btn-lg"
              >
                Talk to Us
              </Link>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}

export default ProductsPage;

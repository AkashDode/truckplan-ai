import { Link } from "react-router-dom";

import {
  ArrowRight,
  Truck,
  Target,
  Eye,
  ShieldCheck,
  Users,
  Workflow,
  TrendingUp,
  CheckCircle2,
  Package,
  MapPin,
  BarChart3,
} from "lucide-react";

function AboutPage() {
  const values = [
    {
      icon: Workflow,
      title: "Operational Simplicity",
      description:
        "We believe transportation operations should be organized, connected and easy to manage.",
    },
    {
      icon: ShieldCheck,
      title: "Reliable Management",
      description:
        "We focus on structured information, controlled access and dependable operational workflows.",
    },
    {
      icon: TrendingUp,
      title: "Continuous Improvement",
      description:
        "We aim to help transportation businesses improve visibility and make informed decisions.",
    },
  ];

  const capabilities = [
    "Customer and order management",
    "Truck and trailer management",
    "Driver information and availability",
    "Dispatch planning and coordination",
    "Shipment tracking and visibility",
    "Documents and operational reports",
  ];

  return (
    <>
      {/* =================================
          PAGE BANNER
      ================================= */}

      <section className="page-banner">
        <div className="container">
          <div className="page-banner-content">
            <span className="section-eyebrow">
              ABOUT TRUCKPLAN AI
            </span>

            <h1>
              Simplifying the Way
              <span> Logistics Works.</span>
            </h1>

            <p>
              A connected transportation management platform
              designed to bring orders, fleet operations,
              dispatches and shipment visibility together.
            </p>

            <div className="page-banner-actions">
              <Link to="/products" className="btn btn-primary">
                Explore Our Platform
                <ArrowRight size={17} />
              </Link>

              <Link
                to="/contact"
                className="btn btn-outline-primary"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =================================
          INTRODUCTION
      ================================= */}

      <section className="about-intro section-padding">
        <div className="container">
          <div className="row align-items-center g-5">

            <div className="col-lg-6">
              <div className="about-visual">
                <div className="about-visual-main">
                  <div className="about-visual-icon">
                    <Truck size={54} />
                  </div>

                  <h3>
                    One Platform.
                    <br />
                    Connected Operations.
                  </h3>

                  <p>
                    Bringing transportation information
                    into one organized workspace.
                  </p>

                  <div className="about-visual-features">
                    <span>
                      <CheckCircle2 size={16} />
                      Fleet Management
                    </span>

                    <span>
                      <CheckCircle2 size={16} />
                      Order Management
                    </span>

                    <span>
                      <CheckCircle2 size={16} />
                      Shipment Visibility
                    </span>
                  </div>
                </div>

                <div className="about-floating-card">
                  <div className="about-floating-icon">
                    <MapPin size={20} />
                  </div>

                  <div>
                    <strong>Connected Logistics</strong>
                    <span>Manage your operations</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="about-intro-content">

                <span className="section-eyebrow">
                  WHO WE ARE
                </span>

                <h2 className="section-title">
                  Making Transportation Management More Connected
                </h2>

                <p>
                  TruckPlan AI is a transportation management
                  platform concept focused on helping logistics
                  businesses organize their everyday operations.
                </p>

                <p>
                  Managing customer orders, vehicles, drivers,
                  dispatch assignments and shipment information
                  across disconnected systems can create
                  unnecessary complexity.
                </p>

                <p>
                  Our platform brings these operational areas
                  together in one workspace, giving teams a
                  clearer way to manage transportation activities.
                </p>

                <Link
                  to="/solutions"
                  className="about-text-link"
                >
                  Explore Our Solutions
                  <ArrowRight size={16} />
                </Link>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =================================
          MISSION AND VISION
      ================================= */}

      <section className="mission-section section-padding">
        <div className="container">

          <div className="text-center mb-5">
            <span className="section-eyebrow">
              OUR DIRECTION
            </span>

            <h2 className="section-title">
              Mission and Vision
            </h2>

            <p className="section-description mx-auto">
              Building a more organized and connected
              transportation management experience.
            </p>
          </div>

          <div className="row g-4">

            <div className="col-md-6">
              <div className="mission-card">
                <div className="mission-icon">
                  <Target size={28} />
                </div>

                <span>OUR MISSION</span>

                <h3>
                  Simplify Transportation Operations
                </h3>

                <p>
                  Our mission is to provide logistics teams
                  with a centralized platform to manage orders,
                  fleets, drivers, dispatches and shipments
                  with greater clarity and control.
                </p>
              </div>
            </div>

            <div className="col-md-6">
              <div className="mission-card vision-card">
                <div className="mission-icon">
                  <Eye size={28} />
                </div>

                <span>OUR VISION</span>

                <h3>
                  Create Connected Logistics Workflows
                </h3>

                <p>
                  Our vision is to make transportation
                  management more accessible, organized and
                  data-driven through connected digital tools
                  and intelligent workflows.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =================================
          CORE VALUES
      ================================= */}

      <section className="values-section section-padding">
        <div className="container">

          <div className="text-center">
            <span className="section-eyebrow">
              WHAT GUIDES US
            </span>

            <h2 className="section-title">
              Our Core Principles
            </h2>

            <p className="section-description mx-auto">
              The principles behind our approach to
              transportation management.
            </p>
          </div>

          <div className="row g-4 mt-3">

            {values.map((value, index) => {
              const Icon = value.icon;

              return (
                <div className="col-md-4" key={index}>
                  <div className="value-card">

                    <div className="value-icon">
                      <Icon size={25} />
                    </div>

                    <h5>{value.title}</h5>

                    <p>{value.description}</p>

                  </div>
                </div>
              );
            })}

          </div>
        </div>
      </section>

      {/* =================================
          PLATFORM CAPABILITIES
      ================================= */}

      <section className="about-capabilities section-padding">
        <div className="container">

          <div className="row align-items-center g-5">

            <div className="col-lg-6">

              <span className="section-eyebrow">
                OUR PLATFORM
              </span>

              <h2 className="section-title">
                Everything Connected in One Workspace
              </h2>

              <p className="section-description">
                TruckPlan AI brings essential transportation
                management capabilities together to help
                teams coordinate their operations.
              </p>

              <div className="capabilities-list">
                {capabilities.map((capability, index) => (
                  <div className="capability-item" key={index}>
                    <CheckCircle2 size={18} />
                    <span>{capability}</span>
                  </div>
                ))}
              </div>

              <Link
                to="/products"
                className="btn btn-primary mt-4"
              >
                Explore Platform
                <ArrowRight size={17} />
              </Link>

            </div>

            <div className="col-lg-6">

              <div className="capabilities-visual">

                <div className="capability-visual-card">
                  <div className="capability-visual-icon blue">
                    <Package size={23} />
                  </div>

                  <div>
                    <strong>Orders</strong>
                    <span>Customer and freight records</span>
                  </div>
                </div>

                <div className="capability-visual-card">
                  <div className="capability-visual-icon green">
                    <Truck size={23} />
                  </div>

                  <div>
                    <strong>Fleet</strong>
                    <span>Vehicles and trailers</span>
                  </div>
                </div>

                <div className="capability-visual-card">
                  <div className="capability-visual-icon purple">
                    <Users size={23} />
                  </div>

                  <div>
                    <strong>Drivers</strong>
                    <span>Driver records and assignments</span>
                  </div>
                </div>

                <div className="capability-visual-card">
                  <div className="capability-visual-icon orange">
                    <BarChart3 size={23} />
                  </div>

                  <div>
                    <strong>Analytics</strong>
                    <span>Operational insights and reports</span>
                  </div>
                </div>

              </div>

            </div>

          </div>
        </div>
      </section>

      {/* =================================
          CTA SECTION
      ================================= */}

      <section className="cta-section">
        <div className="container">

          <div className="cta-content">
            <div>
              <span className="cta-label">
                LET'S MOVE FORWARD
              </span>

              <h2>
                Ready to Bring Your Operations Together?
              </h2>

              <p>
                Discover the TruckPlan AI approach to
                transportation management.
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
                Contact Us
              </Link>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}

export default AboutPage;

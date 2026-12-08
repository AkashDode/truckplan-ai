import { Link } from "react-router-dom";

import {
  ArrowRight,
  ArrowUpRight,
  Truck,
  Building2,
  Users,
  ClipboardList,
  Route,
  Package,
  MapPin,
  BarChart3,
  CheckCircle2,
  Workflow,
  ShieldCheck,
  Container,
  CalendarDays,
} from "lucide-react";

function SolutionsPage() {
  const solutions = [
    {
      icon: Building2,
      title: "Trucking Companies",
      description:
        "Organize daily transportation activities, customer orders, fleet information and shipment records in one workspace.",
      features: [
        "Customer and order management",
        "Truck and trailer records",
        "Dispatch coordination",
        "Shipment visibility",
      ],
    },
    {
      icon: Truck,
      title: "Fleet Operators",
      description:
        "Maintain structured fleet information and coordinate vehicle availability with operational requirements.",
      features: [
        "Fleet inventory management",
        "Vehicle status tracking",
        "Driver information",
        "Fleet reports",
      ],
    },
    {
      icon: Users,
      title: "Dispatch Teams",
      description:
        "Bring dispatch planning, driver assignments and transportation order information together.",
      features: [
        "Dispatch assignment management",
        "Driver coordination",
        "Order status visibility",
        "Dispatch activity records",
      ],
    },
    {
      icon: Container,
      title: "Freight & Logistics Businesses",
      description:
        "Organize freight details, customer requirements, delivery schedules and shipment information.",
      features: [
        "Freight order records",
        "Pickup and delivery details",
        "Shipment tracking information",
        "Operational reporting",
      ],
    },
  ];

  const workflow = [
    {
      icon: ClipboardList,
      title: "Order",
      description:
        "Capture customer, freight and delivery requirements.",
    },
    {
      icon: CalendarDays,
      title: "Plan",
      description:
        "Organize dispatch schedules and available resources.",
    },
    {
      icon: Truck,
      title: "Dispatch",
      description:
        "Coordinate drivers, trucks and trailers.",
    },
    {
      icon: MapPin,
      title: "Track",
      description:
        "Maintain shipment progress and tracking events.",
    },
    {
      icon: BarChart3,
      title: "Analyze",
      description:
        "Review operational records and business reports.",
    },
  ];

  const advantages = [
    {
      icon: Workflow,
      title: "Connected Workflows",
      description:
        "Organize related transportation activities through a common platform.",
    },
    {
      icon: ShieldCheck,
      title: "Structured Information",
      description:
        "Maintain organized company, customer, fleet and shipment records.",
    },
    {
      icon: Route,
      title: "Operational Visibility",
      description:
        "Make important order, dispatch and shipment information easier to access.",
    },
  ];

  return (
    <>
      {/* =================================
          HERO SECTION
      ================================= */}

      <section className="page-banner solutions-banner">
        <div className="container">

          <div className="page-banner-content">

            <span className="section-eyebrow">
              SOLUTIONS FOR LOGISTICS
            </span>

            <h1>
              The Right Tools for
              <span> Your Transportation Business.</span>
            </h1>

            <p>
              Whether you manage a trucking company, fleet or
              dispatch operation, TruckPlan AI brings essential
              transportation workflows together.
            </p>

            <div className="page-banner-actions">
              <Link
                to="/register"
                className="btn btn-primary"
              >
                Get Started
                <ArrowRight size={17} />
              </Link>

              <Link
                to="/contact"
                className="btn btn-outline-primary"
              >
                Talk to Our Team
              </Link>
            </div>

          </div>

        </div>
      </section>

      {/* =================================
          INTRODUCTION
      ================================= */}

      <section className="solutions-intro section-padding">
        <div className="container">

          <div className="text-center">

            <span className="section-eyebrow">
              BUILT FOR YOUR OPERATIONS
            </span>

            <h2 className="section-title">
              Transportation Management for Different Teams
            </h2>

            <p className="section-description mx-auto">
              Different logistics businesses have different
              operational requirements. TruckPlan AI provides
              connected modules to help organize those activities.
            </p>

          </div>

          <div className="row g-4 mt-4">

            <div className="col-md-4">
              <div className="solution-intro-card">
                <div className="solution-intro-icon">
                  <Package size={27} />
                </div>

                <h5>Manage Orders</h5>

                <p>
                  Organize customer information, freight
                  requirements and delivery schedules.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="solution-intro-card">
                <div className="solution-intro-icon">
                  <Truck size={27} />
                </div>

                <h5>Coordinate Resources</h5>

                <p>
                  Manage drivers, trucks, trailers and
                  dispatch assignments.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="solution-intro-card">
                <div className="solution-intro-icon">
                  <Route size={27} />
                </div>

                <h5>Monitor Shipments</h5>

                <p>
                  Maintain shipment records and tracking
                  information throughout delivery.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =================================
          INDUSTRY SOLUTIONS
      ================================= */}

      <section className="industry-solutions-section section-padding">
        <div className="container">

          <div className="section-heading-row">

            <div>
              <span className="section-eyebrow">
                WHO WE SUPPORT
              </span>

              <h2 className="section-title">
                Solutions for Every Transportation Team
              </h2>

              <p className="section-description">
                Explore how different business teams can use
                the TruckPlan AI platform.
              </p>
            </div>

          </div>

          <div className="row g-4 mt-3">

            {solutions.map((solution, index) => {
              const Icon = solution.icon;

              return (
                <div className="col-md-6" key={index}>

                  <div className="industry-solution-card">

                    <div className="industry-solution-header">

                      <div className="industry-solution-icon">
                        <Icon size={27} />
                      </div>

                      <span>
                        SOLUTION 0{index + 1}
                      </span>

                    </div>

                    <h4>{solution.title}</h4>

                    <p>{solution.description}</p>

                    <div className="industry-solution-divider" />

                    <div className="industry-solution-features">

                      {solution.features.map((feature) => (
                        <div key={feature}>
                          <CheckCircle2 size={16} />
                          <span>{feature}</span>
                        </div>
                      ))}

                    </div>

                    <Link
                      to="/products"
                      className="industry-solution-link"
                    >
                      Explore Platform Features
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
          WORKFLOW
      ================================= */}

      <section className="solutions-workflow-section section-padding">
        <div className="container">

          <div className="text-center">

            <span className="section-eyebrow">
              CONNECTED OPERATIONS
            </span>

            <h2 className="section-title">
              One Connected Transportation Workflow
            </h2>

            <p className="section-description mx-auto">
              Organize your transportation activities
              through a structured operational process.
            </p>

          </div>

          <div className="solutions-workflow-grid">

            {workflow.map((step, index) => {
              const Icon = step.icon;

              return (
                <div className="solutions-workflow-item" key={index}>

                  <div className="solutions-workflow-number">
                    0{index + 1}
                  </div>

                  <div className="solutions-workflow-icon">
                    <Icon size={25} />
                  </div>

                  <h5>{step.title}</h5>

                  <p>{step.description}</p>

                  {index !== workflow.length - 1 && (
                    <div className="solutions-workflow-arrow">
                      <ArrowRight size={19} />
                    </div>
                  )}

                </div>
              );
            })}

          </div>

        </div>
      </section>

      {/* =================================
          BUSINESS ADVANTAGES
      ================================= */}

      <section className="solutions-advantages-section section-padding">
        <div className="container">

          <div className="row align-items-center g-5">

            <div className="col-lg-6">

              <span className="section-eyebrow">
                BUSINESS ADVANTAGES
              </span>

              <h2 className="section-title">
                Bring Clarity to Daily Transportation Operations
              </h2>

              <p className="section-description">
                A centralized transportation workspace can
                help teams organize information, coordinate
                activities and review operational performance.
              </p>

              <div className="solutions-advantages-list">

                {advantages.map((advantage, index) => {
                  const Icon = advantage.icon;

                  return (
                    <div
                      className="solutions-advantage-item"
                      key={index}
                    >

                      <div className="solutions-advantage-icon">
                        <Icon size={22} />
                      </div>

                      <div>
                        <h5>{advantage.title}</h5>
                        <p>{advantage.description}</p>
                      </div>

                    </div>
                  );
                })}

              </div>

              <Link
                to="/products"
                className="btn btn-primary mt-4"
              >
                Explore Products
                <ArrowRight size={17} />
              </Link>

            </div>

            <div className="col-lg-6">

              <div className="solutions-visual">

                <div className="solutions-visual-header">
                  <div>
                    <span>TRUCKPLAN AI</span>
                    <h5>Business Workspace</h5>
                  </div>

                  <ShieldCheck size={24} />
                </div>

                <div className="solutions-visual-grid">

                  <div className="solutions-visual-box">
                    <Package size={24} />
                    <strong>Orders</strong>
                    <span>Order records</span>
                  </div>

                  <div className="solutions-visual-box">
                    <Truck size={24} />
                    <strong>Fleet</strong>
                    <span>Vehicle records</span>
                  </div>

                  <div className="solutions-visual-box">
                    <Users size={24} />
                    <strong>Drivers</strong>
                    <span>Driver records</span>
                  </div>

                  <div className="solutions-visual-box">
                    <MapPin size={24} />
                    <strong>Tracking</strong>
                    <span>Shipment events</span>
                  </div>

                  <div className="solutions-visual-box">
                    <ClipboardList size={24} />
                    <strong>Dispatch</strong>
                    <span>Assignments</span>
                  </div>

                  <div className="solutions-visual-box">
                    <BarChart3 size={24} />
                    <strong>Reports</strong>
                    <span>Business insights</span>
                  </div>

                </div>

                <div className="solutions-visual-footer">
                  <CheckCircle2 size={18} />
                  One connected operational workspace
                </div>

              </div>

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
                YOUR OPERATIONS, CONNECTED
              </span>

              <h2>
                Find a Better Way to Manage Your Logistics Business.
              </h2>

              <p>
                Explore TruckPlan AI and bring your transportation
                workflows into one organized workspace.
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
                to="/demo"
                className="btn btn-outline-light btn-lg"
              >
                Request Demo
              </Link>

            </div>

          </div>

        </div>
      </section>
    </>
  );
}

export default SolutionsPage;


import { useEffect, useState } from "react";
import {
  Activity,
  BrainCircuit,
  FileBarChart,
  Microscope,
  ArrowRight,
  ShieldCheck,
  ClipboardList,
  Database,
  TrendingUp,
  HeartPulse,
  LogOut,
  Stethoscope
} from "lucide-react";

import { Link, useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user"));
    } catch {
      return null;
    }
  });

  const token = localStorage.getItem("token");

  // Protect Dashboard
  useEffect(() => {
    if (!token || !user) {
      navigate("/login", { replace: true });
    }
  }, [token, user, navigate]);

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.dispatchEvent(new Event("auth-changed"));
    setUser(null);
    navigate("/login", { replace: true });
  };

  const features = [
    {
      icon: BrainCircuit,
      title: "AI Prediction",
      description: "Explore the breast cell classification interface.",
      link: "/prediction",
      button: "Start Prediction"
    },
    {
      icon: FileBarChart,
      title: "Model Analytics",
      description: "Explore classification metrics and model performance.",
      link: "/analytics",
      button: "View Analytics"
    },
    {
      icon: Database,
      title: "Dataset Information",
      description: "Learn about the dataset used to train the model.",
      link: "/about",
      button: "Explore Dataset"
    },
    {
  icon: FileBarChart,
  title: "Medical Report Analysis",
  description: "Upload medical reports and explore important information.",
  link: "/report-analysis"
},
{
  icon: TrendingUp,
  title: "Trend Analysis",
  description: "Explore breast cancer trends and population statistics.",
  link: "/trend-analysis"
},
{
  icon: Stethoscope,
  title: "Specialist Finder",
  description: "Find breast health specialists and nearby hospitals.",
  link: "/specialist-finder"
}
  ];

  // Wait until authentication is checked
  if (!token || !user) {
    return null;
  }

  return (
    <div className="dashboard-page">

      {/* Welcome */}
      <section className="dashboard-welcome">
        <div>
          <span className="dashboard-label">
            <Activity size={16} /> USER DASHBOARD
          </span>

          <h1>Welcome, {user.name}!</h1>

          <p>
            Explore machine learning technology and breast cell
            classification through our educational platform.
          </p>

          <button
            className="dashboard-logout"
            onClick={handleLogout}
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>

        <div className="dashboard-welcome-icon">
          <HeartPulse size={65} />
        </div>
      </section>

      {/* Notice */}
      <div className="dashboard-notice">
        <ShieldCheck size={22} />
        <p>
          <strong>Educational platform:</strong> Model predictions
          are experimental outputs, not medical diagnoses.
        </p>
      </div>

      {/* Statistics */}
      <section className="dashboard-stats">
        <div className="dashboard-stat-card">
          <div className="stat-icon teal">
            <Database size={24} />
          </div>
          <div>
            <h2>569</h2>
            <p>Dataset Samples</p>
          </div>
        </div>

        <div className="dashboard-stat-card">
          <div className="stat-icon blue">
            <Microscope size={24} />
          </div>
          <div>
            <h2>30</h2>
            <p>Numerical Features</p>
          </div>
        </div>

        <div className="dashboard-stat-card">
          <div className="stat-icon purple">
            <BrainCircuit size={24} />
          </div>
          <div>
            <h2>2</h2>
            <p>Classification Classes</p>
          </div>
        </div>

        <div className="dashboard-stat-card">
          <div className="stat-icon orange">
            <TrendingUp size={24} />
          </div>
          <div>
            <h2>ML</h2>
            <p>Learning Technology</p>
          </div>
        </div>
      </section>

      {/* Main Features */}
      <section className="dashboard-section">
        <div className="dashboard-section-heading">
          <div>
            <span>QUICK ACCESS</span>
            <h2>Explore Your Workspace</h2>
          </div>
        </div>

        <div className="dashboard-feature-grid">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div className="dashboard-feature-card" key={index}>
                <div className="dashboard-feature-icon">
                  <Icon size={27} />
                </div>

                <h3>{feature.title}</h3>
                <p>{feature.description}</p>

                <Link to={feature.link}>
                  {feature.button}
                  <ArrowRight size={17} />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* Workflow */}
      <section className="dashboard-workflow">
        <div className="workflow-heading">
          <ClipboardList size={24} />
          <h2>How to Use BreastCare AI</h2>
        </div>

        <div className="workflow-steps">
          <div>
            <span>01</span>
            <h3>Explore the Dataset</h3>
            <p>Understand the numerical measurements.</p>
          </div>

          <div>
            <span>02</span>
            <h3>Enter Measurements</h3>
            <p>Provide the required numerical features.</p>
          </div>

          <div>
            <span>03</span>
            <h3>View Model Output</h3>
            <p>Explore the classification result.</p>
          </div>
        </div>
      </section>

      {/* Footer Note */}
      <div className="dashboard-bottom-note">
        <ShieldCheck size={20} />
        <p>
          This academic prototype is not clinically validated.
          Always consult qualified healthcare professionals
          regarding medical concerns.
        </p>
      </div>

    </div>
  );
}

export default Dashboard;

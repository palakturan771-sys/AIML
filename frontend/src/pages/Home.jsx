
import {
  ArrowRight,
  Activity,
  ShieldCheck,
  BrainCircuit,
  FileBarChart,
  Microscope,
  HeartPulse,
  ClipboardCheck
} from "lucide-react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  const features = [
    {
      icon: BrainCircuit,
      title: "AI-Powered Analysis",
      description:
        "Explore machine learning-based classification using numerical breast cell measurements."
    },
    {
      icon: ShieldCheck,
      title: "Responsible Technology",
      description:
        "Understand model outputs with clear explanations and educational limitations."
    },
    {
      icon: FileBarChart,
      title: "Model Analytics",
      description:
        "Explore performance metrics, confusion matrices and model evaluation results."
    },
    {
      icon: Microscope,
      title: "Data-Based Learning",
      description:
        "Learn how numerical features from breast cell samples are used in classification."
    }
  ];

  const steps = [
    {
      number: "01",
      title: "Enter Measurements",
      description: "Provide the required numerical cell measurements."
    },
    {
      number: "02",
      title: "AI Model Analysis",
      description: "The trained machine learning model processes the input."
    },
    {
      number: "03",
      title: "View Model Output",
      description: "Explore the predicted class and relevant model information."
    }
  ];

  return (
    <div className="home-page">

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-label">
            <Activity size={16} />
            AI-POWERED BREAST HEALTH EDUCATION
          </span>

          <h1>
            Understanding Breast Health,
            <span> Empowering Awareness.</span>
          </h1>

          <p>
            Explore how artificial intelligence and machine learning
            can support educational understanding of breast cell
            classification through numerical data.
          </p>

          <div className="hero-buttons">
            <Link to="/prediction" className="primary-btn">
              Explore AI Prediction <ArrowRight size={18} />
            </Link>

            <Link to="/about" className="secondary-btn">
              Learn More
            </Link>
          </div>

          <div className="hero-trust">
            <ShieldCheck size={18} />
            <span>Educational technology · Responsible AI</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-circle"></div>

          <div className="medical-card">
            <div className="medical-icon">
              <HeartPulse size={45} />
            </div>

            <h3>BreastCare AI</h3>
            <p>Machine Learning Classification</p>

            <div className="medical-stats">
              <div>
                <strong>30</strong>
                <span>Features</span>
              </div>
              <div>
                <strong>2</strong>
                <span>Classes</span>
              </div>
              <div>
                <strong>AI</strong>
                <span>Analysis</span>
              </div>
            </div>

            <div className="medical-status">
              <span className="status-dot"></span>
              Educational AI Platform
            </div>
          </div>

          <div className="floating-icon floating-one">
            <BrainCircuit size={25} />
          </div>

          <div className="floating-icon floating-two">
            <ClipboardCheck size={25} />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section" id="features">
        <div className="section-heading">
          <span>OUR FEATURES</span>
          <h2>Technology Designed for Awareness</h2>
          <p>
            Discover the educational tools available in BreastCare AI.
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div className="feature-card" key={index}>
                <div className="feature-icon">
                  <Icon size={28} />
                </div>

                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* How It Works */}
      <section className="steps-section">
        <div className="section-heading">
          <span>HOW IT WORKS</span>
          <h2>Three Simple Steps</h2>
          <p>Understand the educational classification workflow.</p>
        </div>

        <div className="steps-grid">
          {steps.map((step, index) => (
            <div className="step-card" key={index}>
              <span className="step-number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="home-cta">
        <div>
          <span>EXPLORE THE PROJECT</span>
          <h2>Discover the role of AI in breast cell classification.</h2>
          <p>
            Explore our educational prediction interface and
            machine learning workflow.
          </p>
        </div>

        <Link to="/prediction" className="cta-btn">
          Explore Prediction <ArrowRight size={18} />
        </Link>
      </section>

      <p className="home-disclaimer">
        BreastCare AI is an academic educational prototype, not a
        clinically validated diagnostic tool. Its outputs must not
        be used for medical decisions or replace professional advice.
      </p>

    </div>
  );
}

export default Home;


import {
  HeartPulse,
  BrainCircuit,
  Microscope,
  ShieldCheck,
  Target,
  Users,
  Database,
  Activity,
  BarChart3,
  ArrowRight
} from "lucide-react";

import { Link } from "react-router-dom";
import "./About.css";

function About() {
  const highlights = [
    {
      icon: Target,
      title: "Our Mission",
      description:
        "Make machine learning concepts in breast cell classification easier to understand through an interactive educational platform."
    },
    {
      icon: BrainCircuit,
      title: "Our Technology",
      description:
        "Explore classification algorithms, model evaluation techniques and explainable artificial intelligence."
    },
    {
      icon: ShieldCheck,
      title: "Responsible AI",
      description:
        "Present experimental model outputs transparently while clearly communicating their educational limitations."
    },
    {
      icon: Users,
      title: "Our Purpose",
      description:
        "Demonstrate a practical academic application of artificial intelligence in healthcare education."
    }
  ];

  const technologies = [
    "Python",
    "Machine Learning",
    "Scikit-learn",
    "React.js",
    "Flask",
    "SQLite"
  ];

  return (
    <div className="about-page">

      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-hero-content">
          <span className="about-eyebrow">
            <Activity size={17} />
            ABOUT BREASTCARE AI
          </span>

          <h1>
            Technology Meets
            <span> Breast Health Awareness</span>
          </h1>

          <p>
            An academic artificial intelligence and machine learning
            project exploring breast cell classification through
            numerical data and interactive technology.
          </p>

          <Link to="/prediction" className="about-hero-btn">
            Explore AI Prediction
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="about-hero-visual">
          <div className="about-visual-circle">
            <HeartPulse size={75} />
          </div>

          <div className="about-floating-card">
            <BrainCircuit size={22} />
            <div>
              <strong>AI Powered Learning</strong>
              <span>Machine Learning Project</span>
            </div>
          </div>
        </div>
      </section>

      {/* Project Introduction */}
      <section className="about-introduction">
        <div className="about-intro-text">
          <span className="about-section-label">OUR PROJECT</span>

          <h2>What is BreastCare AI?</h2>

          <p>
            BreastCare AI is an educational machine learning
            platform designed to demonstrate how classification
            algorithms can analyse numerical measurements of
            breast cell samples.
          </p>

          <p>
            The project uses the Wisconsin Diagnostic Breast Cancer
            dataset to explore how different machine learning
            algorithms classify samples into two categories:
            malignant and benign.
          </p>

          <p>
            It also introduces model evaluation techniques and
            explainable AI concepts to help users understand
            machine learning outputs.
          </p>
        </div>

        <div className="about-intro-visual">
          <div className="about-intro-icon">
            <Microscope size={65} />
          </div>

          <h3>AI for Awareness</h3>

          <p>
            Learning through data, research and technology.
          </p>

          <div className="about-visual-tags">
            <span>Artificial Intelligence</span>
            <span>Data Analysis</span>
          </div>
        </div>
      </section>

      {/* Dataset Statistics */}
      <section className="about-dataset">
        <div className="about-dataset-heading">
          <span className="about-section-label">
            DATASET OVERVIEW
          </span>

          <h2>Understanding the Dataset</h2>

          <p>
            The Wisconsin Diagnostic Breast Cancer dataset
            provides numerical measurements for machine learning
            classification experiments.
          </p>
        </div>

        <div className="about-stat-grid">
          <div className="about-stat-card">
            <Database size={27} />
            <h3>569</h3>
            <p>Total Samples</p>
          </div>

          <div className="about-stat-card">
            <BarChart3 size={27} />
            <h3>30</h3>
            <p>Numerical Features</p>
          </div>

          <div className="about-stat-card">
            <BrainCircuit size={27} />
            <h3>2</h3>
            <p>Classification Classes</p>
          </div>

          <div className="about-stat-card">
            <Activity size={27} />
            <h3>ML</h3>
            <p>Classification Analysis</p>
          </div>
        </div>

        <div className="about-dataset-note">
          <Microscope size={22} />
          <p>
            The dataset contains measurements derived from
            fine needle aspirate (FNA) samples of breast masses.
            It is numerical data, not a collection of images
            used as direct model input.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="about-mission-section">
        <div className="about-mission-heading">
          <span className="about-section-label">
            WHAT WE STAND FOR
          </span>

          <h2>Our Mission & Values</h2>

          <p>
            Building understanding of AI through responsible
            and accessible educational technology.
          </p>
        </div>

        <div className="about-mission-grid">
          {highlights.map((item, index) => {
            const Icon = item.icon;

            return (
              <div className="about-mission-card" key={index}>
                <div className="about-mission-icon">
                  <Icon size={28} />
                </div>

                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Technologies */}
      <section className="about-tech-section">
        <div className="about-tech-heading">
          <span className="about-section-label">
            PROJECT TECHNOLOGY
          </span>

          <h2>Technologies We Explore</h2>

          <p>
            A combination of machine learning and web development
            technologies powers this academic project.
          </p>
        </div>

        <div className="about-tech-list">
          {technologies.map((technology) => (
            <span key={technology}>
              {technology}
            </span>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="about-cta">
        <div>
          <h2>Explore the World of AI Classification</h2>

          <p>
            Discover how numerical data and machine learning
            algorithms work together in this educational project.
          </p>
        </div>

        <Link to="/prediction">
          Explore Prediction
          <ArrowRight size={18} />
        </Link>
      </section>

      {/* Disclaimer */}
      <section className="about-disclaimer">
        <ShieldCheck size={24} />

        <p>
          <strong>Important Disclaimer:</strong> BreastCare AI
          is an academic educational prototype and is not
          clinically validated. It cannot diagnose cancer,
          estimate an individual's medical risk or replace
          professional medical advice.
        </p>
      </section>

    </div>
  );
}

export default About;

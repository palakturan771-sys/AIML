
import { useState } from "react";
import {
  Stethoscope,
  MapPin,
  Search,
  HeartPulse,
  Microscope,
  ShieldCheck
} from "lucide-react";
import "./SpecialistFinder.css";

function SpecialistFinder() {
  const [location, setLocation] = useState("");

  const specialists = [
    {
      icon: Stethoscope,
      title: "Breast Surgeon",
      description: "Evaluates breast lumps and other breast conditions and discusses surgical options when appropriate."
    },
    {
      icon: HeartPulse,
      title: "Medical Oncologist",
      description: "Evaluates cancer diagnoses and discusses treatments such as chemotherapy and targeted therapy."
    },
    {
      icon: Microscope,
      title: "Radiologist",
      description: "Interprets breast imaging such as mammograms, ultrasounds and MRI scans."
    },
    {
      icon: ShieldCheck,
      title: "Breast Specialist",
      description: "Provides comprehensive evaluation and follow-up care for breast health concerns."
    }
  ];

  const searchHospital = () => {
    if (!location.trim()) {
      alert("Please enter your city or location.");
      return;
    }

    const query = encodeURIComponent(
      "Breast cancer specialist hospital near " + location
    );

    window.open(
      `https://www.google.com/maps/search/${query}`,
      "_blank"
    );
  };

  return (
    <div className="specialist-page">

      <section className="specialist-hero">
        <div>
          <span className="specialist-tag">
            BREAST HEALTH SUPPORT
          </span>

          <h1>Find the Right Medical Specialist</h1>

          <p>
            Explore specialist types and locate hospitals
            for professional breast health evaluation.
          </p>
        </div>

        <div className="specialist-hero-icon">
          <Stethoscope size={50} />
        </div>
      </section>

      <section className="specialist-grid">
        {specialists.map((item, index) => {
          const Icon = item.icon;

          return (
            <div className="specialist-card" key={index}>
              <div className="specialist-icon">
                <Icon size={28} />
              </div>

              <h3>{item.title}</h3>

              <p>{item.description}</p>
            </div>
          );
        })}
      </section>

      <section className="hospital-search-card">
        <div className="hospital-search-icon">
          <MapPin size={30} />
        </div>

        <h2>Find Hospitals Near You</h2>

        <p>
          Enter your city, area or PIN code to explore
          hospitals and breast cancer specialists.
        </p>

        <div className="hospital-search-box">
          <input
            type="text"
            placeholder="Enter city or location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />

          <button onClick={searchHospital}>
            <Search size={18} />
            Search Hospitals
          </button>
        </div>
      </section>

      <section className="specialist-warning">
        <h3>Medical Guidance</h3>
        <p>
          AI predictions and report analysis are educational
          tools and are not medical diagnoses. Consult a
          qualified healthcare professional for clinical
          evaluation and treatment decisions.
        </p>
      </section>

    </div>
  );
}

export default SpecialistFinder;

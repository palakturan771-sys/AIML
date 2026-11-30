
import { useState } from "react";
import axios from "axios";
import {
  BrainCircuit,
  Activity,
  AlertCircle,
  CheckCircle,
  RotateCcw,
  ShieldCheck,
  FlaskConical
} from "lucide-react";
import "./Prediction.css";

const API_URL = "https://aiml-r73q.onrender.com";

const featureGroups = [
  {
    title: "Mean Features",
    description: "Average measurements of cell characteristics.",
    fields: [
      ["mean radius", "Mean Radius"],
      ["mean texture", "Mean Texture"],
      ["mean perimeter", "Mean Perimeter"],
      ["mean area", "Mean Area"],
      ["mean smoothness", "Mean Smoothness"],
      ["mean compactness", "Mean Compactness"],
      ["mean concavity", "Mean Concavity"],
      ["mean concave points", "Mean Concave Points"],
      ["mean symmetry", "Mean Symmetry"],
      ["mean fractal dimension", "Mean Fractal Dimension"]
    ]
  },
  {
    title: "Standard Error Features",
    description: "Measurement variation and standard error values.",
    fields: [
      ["radius error", "Radius Error"],
      ["texture error", "Texture Error"],
      ["perimeter error", "Perimeter Error"],
      ["area error", "Area Error"],
      ["smoothness error", "Smoothness Error"],
      ["compactness error", "Compactness Error"],
      ["concavity error", "Concavity Error"],
      ["concave points error", "Concave Points Error"],
      ["symmetry error", "Symmetry Error"],
      ["fractal dimension error", "Fractal Dimension Error"]
    ]
  },
  {
    title: "Worst Features",
    description: "Largest or worst-value measurements of cell characteristics.",
    fields: [
      ["worst radius", "Worst Radius"],
      ["worst texture", "Worst Texture"],
      ["worst perimeter", "Worst Perimeter"],
      ["worst area", "Worst Area"],
      ["worst smoothness", "Worst Smoothness"],
      ["worst compactness", "Worst Compactness"],
      ["worst concavity", "Worst Concavity"],
      ["worst concave points", "Worst Concave Points"],
      ["worst symmetry", "Worst Symmetry"],
      ["worst fractal dimension", "Worst Fractal Dimension"]
    ]
  }
];

const initialValues = Object.fromEntries(
  featureGroups.flatMap(group =>
    group.fields.map(([key]) => [key, ""])
  )
);

function Prediction() {
  const [formData, setFormData] = useState(initialValues);
  const [loading, setLoading] = useState(false);
  const [sampleLoading, setSampleLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  const completedCount = Object.values(formData).filter(
    value => value.trim() !== ""
  ).length;

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData(previous => ({
      ...previous,
      [name]: value
    }));

    setError("");
    setResult(null);
  };

  const handleReset = () => {
    setFormData(initialValues);
    setError("");
    setResult(null);
  };

  const handleSamplePrediction = async () => {
    try {
      setSampleLoading(true);
      setError("");
      setResult(null);

      const sampleResponse = await axios.get(
        `${API_URL}/api/sample`
      );

      const sampleFeatures = sampleResponse.data.features;

      setFormData(
        Object.fromEntries(
          Object.entries(sampleFeatures).map(
            ([key, value]) => [key, String(value)]
          )
        )
      );

      const predictionResponse = await axios.post(
        `${API_URL}/api/predict`,
        { features: sampleFeatures }
      );

      setResult({
        ...predictionResponse.data,
        sampleId: sampleResponse.data.sample_id,
        actualClass: sampleResponse.data.actual_class
      });

    } catch (err) {
      setError(
        err.response?.data?.error ||
        "Unable to load sample data. Please check the Flask backend."
      );
    } finally {
      setSampleLoading(false);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setResult(null);

    const missingFields = Object.entries(formData).filter(
      ([, value]) => value.trim() === ""
    );

    if (missingFields.length > 0) {
      setError(
        `Please complete all 30 measurements. ${missingFields.length} field(s) are missing.`
      );
      return;
    }

    const invalidField = Object.entries(formData).find(
      ([, value]) =>
        !Number.isFinite(Number(value)) || Number(value) < 0
    );

    if (invalidField) {
      setError(
        "Please enter valid non-negative numerical values in all fields."
      );
      return;
    }

    try {
      setLoading(true);

      const features = Object.fromEntries(
        Object.entries(formData).map(([key, value]) => [
          key,
          Number(value)
        ])
      );

      const response = await axios.post(
        `${API_URL}/api/predict`,
        { features }
      );

      setResult(response.data);

    } catch (err) {
      setError(
        err.response?.data?.error ||
        "Unable to get a prediction. Please check that the Flask backend and trained model are running."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="prediction-page">

      <section className="prediction-header">
        <div>
          <span className="prediction-eyebrow">
            <BrainCircuit size={17} />
            MACHINE LEARNING ANALYSIS
          </span>

          <h1>AI Breast Cell Classification</h1>

          <p>
            Enter the 30 numerical measurements to explore the
            classification output generated by the trained model.
          </p>
        </div>

        <div className="prediction-header-icon">
          <Activity size={55} />
        </div>
      </section>

      <div className="prediction-info">
        <ShieldCheck size={21} />
        <p>
          <strong>Educational use only:</strong> This experimental
          classification is not a medical diagnosis or an assessment
          of an individual's cancer risk.
        </p>
      </div>

      <div className="prediction-progress">
        <div>
          <span>Measurement completion</span>
          <strong>{completedCount}/30</strong>
        </div>

        <div className="progress-track">
          <div
            className="progress-fill"
            style={{
              width: `${(completedCount / 30) * 100}%`
            }}
          />
        </div>
      </div>

      <form className="prediction-form" onSubmit={handleSubmit}>

        {featureGroups.map((group, groupIndex) => (
          <section className="feature-section" key={group.title}>

            <div className="feature-section-heading">
              <span className="feature-number">
                0{groupIndex + 1}
              </span>

              <div>
                <h2>{group.title}</h2>
                <p>{group.description}</p>
              </div>
            </div>

            <div className="feature-grid">
              {group.fields.map(([key, label]) => (
                <div className="feature-field" key={key}>
                  <label htmlFor={key}>{label}</label>

                  <input
                    id={key}
                    name={key}
                    type="number"
                    step="any"
                    min="0"
                    placeholder="Enter value"
                    value={formData[key]}
                    onChange={handleChange}
                    required
                  />
                </div>
              ))}
            </div>

          </section>
        ))}

        {error && (
          <div className="prediction-error">
            <AlertCircle size={20} />
            <p>{error}</p>
          </div>
        )}

        <div className="prediction-actions">

          <button
            type="button"
            className="prediction-reset"
            onClick={handleReset}
            disabled={loading || sampleLoading}
          >
            <RotateCcw size={18} />
            Reset Form
          </button>

          <button
            type="button"
            className="prediction-reset"
            onClick={handleSamplePrediction}
            disabled={loading || sampleLoading}
          >
            <FlaskConical size={18} />
            {sampleLoading ? "Loading Sample..." : "Try Sample Prediction"}
          </button>

          <button
            type="submit"
            className="prediction-submit"
            disabled={loading || sampleLoading}
          >
            <BrainCircuit size={19} />
            {loading ? "Analyzing..." : "Run AI Classification"}
          </button>

        </div>
      </form>

      {result && (
        <section className="prediction-result">

          <div className="result-heading">
            <CheckCircle size={25} />
            <h2>Model Output Received</h2>
          </div>

          {result.sampleId !== undefined && (
            <p>
              Dataset sample ID: <strong>{result.sampleId}</strong>
            </p>
          )}

          {result.actualClass && (
            <p>
              Actual dataset class: <strong>{result.actualClass}</strong>
            </p>
          )}

          <h3>
            Classification: {result.prediction}
          </h3>

          <p>
            Model confidence: <strong>{result.confidence}%</strong>
          </p>

          <div className="probability-details">
            <p>
              Malignant class probability:{" "}
              <strong>{result.probabilities?.malignant}%</strong>
            </p>

            <p>
              Benign class probability:{" "}
              <strong>{result.probabilities?.benign}%</strong>
            </p>
          </div>

          {result.actualClass && (
            <p>
              Dataset comparison:{" "}
              <strong>
                {result.prediction === result.actualClass
                  ? "Prediction matches the dataset label"
                  : "Prediction differs from the dataset label"}
              </strong>
            </p>
          )}

          <p className="result-disclaimer">
            {result.disclaimer ||
              "Educational prototype only. This result is not a medical diagnosis."}
          </p>

        </section>
      )}

    </div>
  );
}

export default Prediction;

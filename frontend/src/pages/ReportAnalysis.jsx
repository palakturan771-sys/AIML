
import { useState } from "react";
import {
  FileText,
  UploadCloud,
  ShieldCheck,
  X,
  AlertCircle,
  FileCheck,
  LoaderCircle,
  Activity
} from "lucide-react";
import "./ReportAnalysis.css";

function ReportAnalysis() {
  const [file, setFile] = useState(null);
  const [reportSummary, setReportSummary] = useState("");
  const [markers, setMarkers] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [extractedText, setExtractedText] = useState("");
  const [message, setMessage] = useState("");

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];

    setError("");
    setMessage("");
    setExtractedText("");

    if (!selectedFile) return;

    const allowedTypes = [
      "application/pdf",
      "image/jpeg",
      "image/png"
    ];

    if (!allowedTypes.includes(selectedFile.type)) {
      setError("Please upload a PDF, JPG or PNG file.");
      event.target.value = "";
      setFile(null);
      return;
    }

    if (selectedFile.size > 10 * 1024 * 1024) {
      setError("File size must be less than 10 MB.");
      event.target.value = "";
      setFile(null);
      return;
    }

    setFile(selectedFile);
  };

  const handleRemove = () => {
    setFile(null);
    setError("");
    setMessage("");
    setExtractedText("");

    const input = document.getElementById("report-upload");
    if (input) input.value = "";
  };

  const handleAnalyze = async () => {
    if (!file) {
      setError("Please upload a medical report first.");
      return;
    }
    setLoading(true);
    setError("");
    setMessage("");
    setExtractedText("");
    setMarkers([]);
    setReportSummary("");
    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch(
        "https://aiml-r73q.onrender.com/api/report/analyze",
        {
          method: "POST",
          body: formData
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Text extraction failed."
        );
      }
      const text = data.extracted_text;
    setExtractedText(text);
       const structuredResponse = await fetch(
      "https://aiml-r73q.onrender.com/api/report/structured-analysis",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          extracted_text: text
        })
      }
    );

       const structuredData = await structuredResponse.json();
    if (!structuredResponse.ok) {
      throw new Error(
        structuredData.error || "Structured analysis failed."
      );
    }

    setMarkers(structuredData.markers || []);
    setReportSummary(structuredData.summary || "");
    setMessage(
      `Report processed successfully. ${structuredData.markers_detected} marker(s) detected.`
    );
    } catch (err) {
      setError(
        err.message || "Server connection failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="report-page">

      <section className="report-header">
        <div>
          <span className="report-eyebrow">
            <FileCheck size={17} />
            MEDICAL REPORT ANALYSIS
          </span>

          <h1>Understand Your Medical Reports</h1>

          <p>
            Upload a medical report to extract its text
            and understand important medical information.
          </p>
        </div>

        <div className="report-header-icon">
          <FileText size={55} />
        </div>
      </section>

      <div className="report-info">
        <ShieldCheck size={22} />
        <p>
          <strong>Privacy & Safety:</strong> Upload only
          reports you are authorized to share. This tool
          extracts report text and does not provide a
          medical diagnosis.
        </p>
      </div>

      <section className="report-upload-section">

        <div className="report-section-heading">
          <h2>Upload Medical Report</h2>
          <p>
            Supported formats: PDF, JPG and PNG
            (Maximum size: 10 MB)
          </p>
        </div>

        <label
          htmlFor="report-upload"
          className="report-upload-box"
        >
          <UploadCloud size={48} />

          <h3>Choose Your Report</h3>

          <p>
            Click here to select a file from your device
          </p>

          <span>Browse Files</span>

          <input
            id="report-upload"
            type="file"
            accept=".pdf,.jpg,.jpeg,.png"
            onChange={handleFileChange}
            hidden
          />
        </label>

        {file && (
          <div className="report-selected-file">
            <FileText size={25} />

            <div>
              <strong>{file.name}</strong>
              <p>
                {(file.size / (1024 * 1024)).toFixed(2)} MB
              </p>
            </div>

            <button
              type="button"
              onClick={handleRemove}
              aria-label="Remove report"
            >
              <X size={20} />
            </button>
          </div>
        )}

        {error && (
          <div className="report-message error">
            <AlertCircle size={19} />
            {error}
          </div>
        )}

        {message && (
          <div className="report-message success">
            <ShieldCheck size={19} />
            {message}
          </div>
        )}

        <button
          type="button"
          className="report-analyze-btn"
          onClick={handleAnalyze}
          disabled={!file || loading}
        >
          {loading ? (
            <>
              <LoaderCircle className="report-loader" size={19} />
              Extracting Text...
            </>
          ) : (
            <>
              <FileCheck size={19} />
              Analyze Medical Report
            </>
          )}
        </button>

      </section>
      {reportSummary && (
  <section className="report-summary-card">

    <div className="report-summary-title">
      <ShieldCheck size={24} />
      <h2>Report Summary</h2>
    </div>

    <p>{reportSummary}</p>

    <div className="report-summary-note">
      <AlertCircle size={18} />
      <span>
        This summary only describes detected report information.
        It does not assess cancer risk or diagnose a disease.
      </span>
    </div>

  </section>
)}
      {markers.length > 0 && (
  <section className="marker-results-section">

    <div className="marker-results-heading">
      <div>
        <span className="report-eyebrow">
          <ShieldCheck size={17} />
          STRUCTURED RESULTS
        </span>
        <h2>Detected Medical Markers</h2>
        <p>
          Information organized from your uploaded report.
        </p>
      </div>
    </div>

    <div className="marker-cards-grid">

      {markers.map((marker, index) => (
        <div className="marker-card" key={index}>

          <div className="marker-card-top">
            <div className="marker-icon">
              <Activity size={24} />
            </div>

            <span className="marker-label">
              Report Marker
            </span>
          </div>

          <h3>{marker.name}</h3>

          <div className="marker-value">
            {marker.value !== null &&
            marker.value !== undefined
              ? marker.value
              : "Not available"}
          </div>

          {marker.unit && (
            <span className="marker-unit">
              {marker.unit}
            </span>
          )}

          <div className="marker-detail">
            <span>Reference Range</span>
            <strong>
              {marker.reference_range || "Not available"}
              {marker.unit ? ` ${marker.unit}` : ""}
            </strong>
          </div>

          <div className="marker-comparison">
            {marker.comparison}
          </div>

          <div className="marker-explanation">
            <h4>About this marker</h4>
            <p>{marker.explanation}</p>
          </div>

        </div>
      ))}

    </div>

    <div className="marker-safety-note">
      <AlertCircle size={20} />

      <p>
        These results are organized from extracted report
        text. Reference-range comparisons are not a cancer
        diagnosis or a measure of cancer risk. Consult a
        qualified healthcare professional for interpretation.
      </p>
    </div>

  </section>
)}
      {extractedText && (
        <section className="report-result-section">

          <div className="report-result-heading">
            <div>
              <h2>Extracted Report Text</h2>
              <p>Review the information extracted from your file.</p>
            </div>

            <FileCheck size={30} />
          </div>

          <pre className="report-extracted-text">
            {extractedText}
          </pre>

          <p className="report-disclaimer">
            This is automatically extracted text. OCR can make
            mistakes, so verify all values against the original
            report. This is not a medical diagnosis.
          </p>

        </section>
      )}

      <section className="report-steps">
        <h2>How Report Analysis Works</h2>

        <div className="report-steps-grid">
          <div>
            <span>01</span>
            <h3>Upload Report</h3>
            <p>Select a PDF or image of your medical report.</p>
          </div>

          <div>
            <span>02</span>
            <h3>Extract Information</h3>
            <p>Extract readable text using OCR technology.</p>
          </div>

          <div>
            <span>03</span>
            <h3>Review Results</h3>
            <p>View the extracted report information.</p>
          </div>
        </div>
      </section>

    </div>
  );
}

export default ReportAnalysis;

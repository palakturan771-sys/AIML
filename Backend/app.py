
from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import numpy as np
import pandas as pd
import os
from pymongo import MongoClient
from dotenv import load_dotenv
from sklearn.model_selection import train_test_split
import bcrypt
from datetime import datetime, timezone
import jwt
from datetime import datetime, timezone, timedelta
import pytesseract
import io
import fitz
import pytesseract
from PIL import Image
from flask import Flask, request, jsonify

if os.name=="nt":
    pytesseract.pytesseract.tesseract_cmd = (
    r"C:\Program Files\Tesseract-OCR\tesseract.exe"
    )
app = Flask(__name__)
CORS(app)
app.config["MAX_CONTENT_LENGTH"] = 10 * 1024 * 1024

pytesseract.pytesseract.tesseract_cmd = (
    r"C:\Program Files\Tesseract-OCR\tesseract.exe"
)

# fILE PATHS
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(
    BASE_DIR, "models", "breast_cancer_model.pkl"
)

DATASET_PATH = os.path.join(
    BASE_DIR, "dataset", "breast_cancer_dataset.csv"
)
# Load environment variables
load_dotenv()

# Connect MongoDB
mongo_uri = os.getenv("MONGO_URI")
client = MongoClient(mongo_uri)

db = client["BreastCareAI"]
users_collection = db["users"]
# Verify MongoDB connection
try:
    client.admin.command("ping")
    print("MongoDB connected successfully with Flask!")
except Exception as error:
    print("MongoDB connection failed:", error)
# LOAD TRAINED MODEL
model_package = joblib.load(MODEL_PATH)
model = model_package["model"]
feature_names = model_package["feature_names"]
class_names = model_package["class_names"]

# LOAD TEST DATASET SAMPLES
def get_test_samples():

    df = pd.read_csv(DATASET_PATH)

    if "target" not in df.columns:
        raise ValueError("Dataset must contain a target column.")

    missing = [
        name for name in feature_names
        if name not in df.columns
    ]

    if missing:
        raise ValueError(f"Dataset is missing features: {missing}")

    X = df[feature_names]
    y = df["target"]

    # Reproduce the original training split
    _, X_test, _, y_test = train_test_split(
        X,
        y,
        test_size=0.20,
        random_state=42,
        stratify=y
    )

    return X_test.reset_index(drop=True), y_test.reset_index(drop=True)


# -------------------------------
# HOME ROUTE
# -------------------------------

@app.route("/", methods=["GET"])
def home():

    return jsonify({
        "message": "BreastCare AI Backend is running!",
        "status": "success"
    })
# -------------------------------
# HEALTH CHECK
# -------------------------------
@app.route("/api/health", methods=["GET"])
def health():

    return jsonify({
        "status": "healthy",
        "model_loaded": True
    })
# -------------------------------
# SAMPLE PREDICTION DATA
# -------------------------------
@app.route("/api/sample", methods=["GET"])
def sample():

    try:
        X_test, y_test = get_test_samples()

        sample_id = request.args.get("sample_id", default=0, type=int)

        if sample_id is None or sample_id < 0 or sample_id >= len(X_test):
            return jsonify({
                "error": "Invalid sample ID.",
                "available_samples": len(X_test)
            }), 400

        sample_features = X_test.iloc[sample_id].to_dict()

        actual_class = int(y_test.iloc[sample_id])

        return jsonify({
            "success": True,
            "sample_id": sample_id,
            "features": {
                key: float(value)
                for key, value in sample_features.items()
            },
            "actual_class": class_names[actual_class],
            "note": "This is a genuine dataset test record for educational demonstration."
        })

    except Exception as error:

        return jsonify({
            "error": "Could not load sample data.",
            "details": str(error)
        }), 500


# -------------------------------
# PREDICTION ROUTE
# -------------------------------
@app.route("/api/predict", methods=["POST"])
def predict():

    try:
        data = request.get_json()

        if not data or "features" not in data:
            return jsonify({
                "error": "Feature data is required."
            }), 400

        features = data["features"]

        if not isinstance(features, dict):
            return jsonify({
                "error": "Features must be provided as an object."
            }), 400

        missing_features = [
            name for name in feature_names
            if name not in features
        ]

        if missing_features:
            return jsonify({
                "error": "Some features are missing.",
                "missing_features": missing_features
            }), 400

        try:
            input_values = [
                float(features[name])
                for name in feature_names
            ]
        except (ValueError, TypeError):
            return jsonify({
                "error": "All feature values must be numeric."
            }), 400

        input_array = np.array(input_values).reshape(1, -1)

        if not np.isfinite(input_array).all():
            return jsonify({
                "error": "Feature values must be finite numbers."
            }), 400

        if np.any(input_array < 0):
            return jsonify({
                "error": "Feature values cannot be negative."
            }), 400

        predicted_class = int(model.predict(input_array)[0])

        probabilities = model.predict_proba(input_array)[0]

        classes = list(model.classes_)

        class_index = classes.index(predicted_class)

        confidence = float(probabilities[class_index]) * 100

        malignant_probability = float(
            probabilities[classes.index(0)]
        ) * 100

        benign_probability = float(
            probabilities[classes.index(1)]
        ) * 100

        prediction_label = class_names[predicted_class]

        return jsonify({
            "success": True,
            "prediction": prediction_label,
            "prediction_code": predicted_class,
            "confidence": round(confidence, 2),
            "probabilities": {
                "malignant": round(malignant_probability, 2),
                "benign": round(benign_probability, 2)
            },
            "disclaimer": (
                "Educational prototype only. "
                "This result is not a medical diagnosis."
            )
        })

    except Exception as error:

        return jsonify({
            "error": "Prediction could not be completed.",
            "details": str(error)
        }), 500

# Signup API
@app.route("/api/auth/signup", methods=["POST"])
def signup():
    try:
        data = request.get_json()

        if not data:
            return jsonify({"success": False, "message": "Invalid data."}), 400

        name = data.get("name", "").strip()
        email = data.get("email", "").strip().lower()
        password = data.get("password", "")

        # Validate fields
        if not name or not email or not password:
            return jsonify({
                "success": False,
                "message": "All fields are required."
            }), 400

        if len(password) < 8:
            return jsonify({
                "success": False,
                "message": "Password must contain at least 8 characters."
            }), 400

        # Check existing user
        if users_collection.find_one({"email": email}):
            return jsonify({
                "success": False,
                "message": "Email already registered."
            }), 409

        # Hash password
        hashed_password = bcrypt.hashpw(
            password.encode("utf-8"),
            bcrypt.gensalt()
        )

        # Save user
        user = {
            "name": name,
            "email": email,
            "password": hashed_password.decode("utf-8"),
            "created_at": datetime.now(timezone.utc)
        }

        users_collection.insert_one(user)

        return jsonify({
            "success": True,
            "message": "Account created successfully!"
        }), 201

    except Exception as error:
        print("Signup Error:", error)
        return jsonify({
            "success": False,
            "message": "Signup failed. Please try again."
        }), 500


# Login API
@app.route("/api/auth/login", methods=["POST"])
def login():
    try:
        data = request.get_json()

        if not data:
            return jsonify({
                "success": False,
                "message": "Invalid data."
            }), 400

        email = data.get("email", "").strip().lower()
        password = data.get("password", "")

        if not email or not password:
            return jsonify({
                "success": False,
                "message": "Email and password are required."
            }), 400

        # Find user in MongoDB
        user = users_collection.find_one({"email": email})

        if not user:
            return jsonify({
                "success": False,
                "message": "Invalid email or password."
            }), 401

        # Verify password
        password_valid = bcrypt.checkpw(
            password.encode("utf-8"),
            user["password"].encode("utf-8")
        )

        if not password_valid:
            return jsonify({
                "success": False,
                "message": "Invalid email or password."
            }), 401

        # Generate JWT token
        token = jwt.encode({
            "user_id": str(user["_id"]),
            "email": user["email"],
            "exp": datetime.now(timezone.utc) + timedelta(days=7)
        }, os.getenv("JWT_SECRET"), algorithm="HS256")

        return jsonify({
            "success": True,
            "message": "Login successful!",
            "token": token,
            "user": {
                "id": str(user["_id"]),
                "name": user["name"],
                "email": user["email"]
            }
        }), 200

    except Exception as error:
        print("Login Error:", error)
        return jsonify({
            "success": False,
            "message": "Login failed. Please try again."
        }), 500

import re

def extract_markers(report_text):

    markers = []

    # CA 15-3 marker
    ca153_pattern = re.compile(
        r"CA\s*15[\.\-\s]*3.*?"
        r"(\d+\.?\d*)\s*U/mL.*?"
        r"(<?\s*\d+\.?\d*)",
        re.IGNORECASE | re.DOTALL
    )

    match = ca153_pattern.search(report_text)

    if match:
        result = float(match.group(1))
        reference = match.group(2).strip()

        markers.append({
            "name": "CA 15-3",
            "value": result,
            "unit": "U/mL",
            "reference_range": reference,
            "comparison": (
                "Within the stated reference range"
                if result < float(reference.replace("<", "").strip())
                else "Outside the stated reference range"
            ),
            "explanation": (
                "CA 15-3 is a biomarker used in certain "
                "breast cancer monitoring situations. It is "
                "not recommended as a standalone screening "
                "or diagnostic test."
            )
        })

    # CA 27.29 marker
    if re.search(r"CA\s*27[\.\-\s]*29", report_text, re.IGNORECASE):

        markers.append({
            "name": "CA 27.29",
            "value": None,
            "unit": None,
            "reference_range": None,
            "comparison": "Result not detected in extracted text",
            "explanation": (
                "CA 27.29 is a biomarker that may be used "
                "in certain breast cancer monitoring "
                "situations. Check the original report "
                "for the actual result."
            )
        })

    return markers

@app.route("/api/report/structured-analysis", methods=["POST"])
def structured_report_analysis():

    data = request.get_json()

    if not data or not data.get("extracted_text"):
        return jsonify({
            "error": "Extracted report text is required."
        }), 400

    report_text = data["extracted_text"]

    markers = extract_markers(report_text)

    # Create a simple report summary
    if markers:
        marker_names = [
            marker["name"] for marker in markers
        ]

        summary = (
            f"The report text contains {len(markers)} "
            f"recognized marker(s): "
            f"{', '.join(marker_names)}. "
            "Review the extracted values and reference "
            "ranges against the original report. "
            "This summary is not a diagnosis."
        )
    else:
        summary = (
            "No supported markers were recognized "
            "in the extracted text. This does not mean "
            "the report is normal. Please verify the "
            "original report."
        )

    return jsonify({
        "message": "Structured analysis completed.",
        "markers_detected": len(markers),
        "summary": summary,
        "markers": markers
    }), 200

@app.route("/api/report/analyze", methods=["POST"])
def analyze_report():
    try:
        # Check whether a file was uploaded
        if "file" not in request.files:
            return jsonify({
                "error": "Please upload a medical report."
            }), 400

        file = request.files["file"]

        if file.filename == "":
            return jsonify({
                "error": "No file selected."
            }), 400

        # Check file extension
        filename = file.filename.lower()

        if not filename.endswith((".pdf", ".jpg", ".jpeg", ".png")):
            return jsonify({
                "error": "Only PDF, JPG and PNG files are supported."
            }), 400

        # Read file into memory (not permanently saved)
        file_bytes = file.read()

        if not file_bytes:
            return jsonify({
                "error": "The uploaded file is empty."
            }), 400

        extracted_text = ""
        pages_processed = 0

        # PDF processing
        if filename.endswith(".pdf"):

            if not file_bytes.startswith(b"%PDF"):
                return jsonify({
                    "error": "Invalid PDF file."
                }), 400

            pdf = fitz.open(
                stream=file_bytes,
                filetype="pdf"
            )

            try:
                if pdf.page_count > 10:
                    return jsonify({
                        "error": "Please upload a PDF with at most 10 pages."
                    }), 400

                for page in pdf:
                    # First try extracting selectable PDF text
                    page_text = page.get_text("text").strip()

                    # If PDF is scanned, use OCR
                    if not page_text:
                        pix = page.get_pixmap(
                            matrix=fitz.Matrix(2, 2),
                            alpha=False
                        )

                        image = Image.open(
                            io.BytesIO(pix.tobytes("png"))
                        )

                        page_text = pytesseract.image_to_string(
                            image
                        ).strip()

                    extracted_text += page_text + "\n\n"
                    pages_processed += 1

            finally:
                pdf.close()

        # Image processing
        else:
            image = Image.open(io.BytesIO(file_bytes))
            image.verify()

            image = Image.open(io.BytesIO(file_bytes))
            image = image.convert("RGB")

            extracted_text = pytesseract.image_to_string(
                image
            ).strip()

            pages_processed = 1

        if not extracted_text.strip():
            return jsonify({
                "error": "No readable text found in this report."
            }), 422

        return jsonify({
            "message": "Report text extracted successfully.",
            "filename": file.filename,
            "pages_processed": pages_processed,
            "extracted_text": extracted_text
        }), 200

    except Exception as error:
        print("Report analysis error:", error)

        return jsonify({
            "error": "Unable to process this report. Please try another file."
        }), 500

# -------------------------------
# RUN APPLICATION
# -------------------------------
if __name__ == "__main__":
    port=int(os.environ.get("PORT",10000))
    app.run(
        host="0.0.0.0",
        port=port
    )

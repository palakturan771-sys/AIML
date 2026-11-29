# BreastCare AI 🩺

### AI-Powered Breast Cancer Classification & Breast Health Analysis Platform

BreastCare AI is a full-stack web application designed to explore breast health through machine learning-based classification, medical report text extraction, trend visualization, and specialist/hospital search.

The project combines Artificial Intelligence, Machine Learning, OCR and web technologies to provide an interactive educational platform for breast health information and analysis.

---

## 🚀 Features

- **User Authentication:** User registration and login system.
- **AI Prediction:** Machine learning-based classification using the Wisconsin Diagnostic Breast Cancer dataset.
- **Report Analysis:** Upload medical reports in PDF or image format and extract text using OCR.
- **Marker Extraction:** Extract selected breast-related tumor marker values from report text when detected.
- **Trend Analysis:** Interactive visualizations for illustrative yearly and age-group data.
- **Specialist Finder:** Explore different types of breast health specialists.
- **Hospital Finder:** Search for hospitals and specialists through Google Maps.
- **Protected Routes:** Restrict access to selected application pages unless logged in.

---

## 🛠 Technologies Used

### Frontend
- React.js
- JavaScript
- CSS
- React Router
- Lucide React

### Backend
- Python
- Flask
- Flask-CORS
- Scikit-learn
- PyJWT
- Pytesseract
- PyMuPDF

### Database
- MongoDB Atlas

### Machine Learning
- Logistic Regression
- Wisconsin Diagnostic Breast Cancer Dataset
- Scikit-learn

---

## 🧠 Machine Learning Model

The project uses the **Wisconsin Diagnostic Breast Cancer (WDBC) dataset**.

- Dataset samples: 569
- Features: 30 numerical features
- Classification: Benign and Malignant
- Model: Logistic Regression
- Data preprocessing and evaluation performed using Scikit-learn.

The model analyzes numerical features extracted from cell nuclei measurements to classify samples into the dataset's two categories.

---

## 📊 Report Analysis

The report analysis module allows users to:

- Upload PDF and image-based medical reports.
- Extract text using OCR.
- Identify selected marker values through text processing.
- Display extracted text and detected values.

OCR and marker extraction may produce incomplete or incorrect results depending on the report format.

---

## 📈 Trend Analysis

The Trend Analysis module presents graphical comparisons of illustrative yearly and age-group values.

<sub>The current charts use demonstration data and do not represent verified epidemiological statistics.</sub>

---

## 🏥 Specialist Finder

The specialist finder provides information about:

- Breast surgeons
- Medical oncologists
- Radiologists
- Breast health specialists

Users can enter a location and search for nearby hospitals and specialists using Google Maps.

---

## 📂 Project Structure

```text
BreastCancer/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Signup.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Prediction.jsx
│   │   │   ├── ReportAnalysis.jsx
│   │   │   ├── TrendAnalysis.jsx
│   │   │   └── SpecialistFinder.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   └── package.json
│
├── Backend/
│   ├── models/
│   │   └── breast_cancer_model.pkl
│   ├── dataset/
│   │   └── breast_cancer_dataset.csv
│   ├── app.py
│   ├── requirements.txt
│   └── .env
│
└── README.md
```

---

## ⚙ Installation & Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd BreastCancer
```

### 2. Setup Backend

```bash
cd Backend
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Configure the `.env` file with the required environment variables, including MongoDB connection details and JWT secret.

Start the backend:

```bash
python app.py
```

The backend will generally be available at:

`http://127.0.0.1:5000`

### 3. Setup Frontend

Open a separate terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the frontend:

```bash
npm run dev
```

Open the Vite URL shown in your terminal, usually:

`http://localhost:5173`

---

## 🔗 Backend API Modules

| API | Purpose |
|---|---|
| `/` | Backend welcome/status |
| `/api/health` | Backend health check |
| `/api/sample` | Sample data |
| `/api/predict` | ML prediction |
| `/api/auth/signup` | User registration |
| `/api/auth/login` | User authentication |
| `/api/report/analyze` | Report text extraction |
| `/api/report/structured-analysis` | Report text analysis |

---

## 🔐 Security

- User authentication using JWT.
- Frontend protected routes.
- MongoDB Atlas database connectivity.
- Environment variables for sensitive configuration.

---

## 🎯 Project Objectives

- Apply Machine Learning in a healthcare-related educational application.
- Develop a full-stack web application using React and Flask.
- Integrate OCR for medical report text extraction.
- Connect a web application to a cloud database.
- Provide visual data exploration and specialist search functionality.

---

## 👩‍💻 Project

**Project Name:** BreastCare AI  
**Domain:** Artificial Intelligence & Healthcare  
**Development Stack:** MERN-style frontend/database integration with a Python Flask ML backend (React + MongoDB + Flask + Python)

---

*This project is an educational demonstration. Its machine learning model and report analysis are not clinically validated.*

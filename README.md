BreastCare AI

BreastCare AI is a web-based project that combines machine learning and web technologies to explore breast cancer classification and simplify the analysis of uploaded medical reports.

I developed this project to understand how AI/ML models can be integrated into a full-stack web application and how such technology can help users explore health-related information through an interactive interface.

About the Project

BreastCare AI uses a machine learning model trained on the Wisconsin Diagnostic Breast Cancer dataset. Users can explore the prediction feature by entering cell measurement values, upload medical reports for text extraction and structured analysis, and view trend-related visualizations.

The application also includes a specialist finder to help users locate medical specialists and hospitals using Google Maps.

Features

- User Authentication: Register and log in to access the application.
- AI Breast Cancer Prediction: Predict the classification of breast cell measurements using a trained machine learning model.
- Medical Report Analysis: Upload PDF or image reports to extract text and identify selected medical markers.
- Trend Analysis: View charts and visualizations related to breast health data.
- Specialist Finder: Search for specialists and hospitals based on location.

Technologies Used

Frontend

- React.js
- Vite
- CSS
- React Router
- Lucide React

Backend

- Python
- Flask
- REST APIs

Machine Learning

- Scikit-learn
- Pandas
- NumPy

Database

- MongoDB Atlas

Other Tools

- Tesseract OCR
- PyMuPDF
- JWT Authentication
- Git and GitHub

Machine Learning Model

The prediction feature is based on the Wisconsin Diagnostic Breast Cancer (WDBC) dataset. The dataset contains numerical measurements of cell nuclei extracted from breast mass images.

The model uses these measurements to classify samples into two categories:

- Benign
- Malignant

A Logistic Regression model was trained using the dataset and integrated into the backend for prediction.

Report Analysis

The report analysis feature allows users to upload PDF or image files of medical reports. OCR is used to extract text from the uploaded documents, followed by basic processing to identify selected markers and their values.

Trend Analysis

The trend analysis section provides graphical representations of health-related data to make the information easier to explore and understand.

Specialist Finder

Users can enter a location to search for relevant medical specialists or hospitals through Google Maps.

Project Structure

BreastCare AI
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── Backend/
│  ├── app.py
│  ├── models/
│  ├── dataset/
│  └── requirements.txt
│
└── README.md

Running the Project Locally

Frontend

#cd frontend
npm install
npm run dev

Backend

#cd Backend
pip install -r requirements.txt
python app.py

Configure the required environment variables before running the backend.

Project Objective

The main objective of BreastCare AI is to build a practical full-stack application that demonstrates the integration of machine learning, web development, database management and OCR-based document processing.

Important Note

This project is developed for educational and demonstration purposes. Machine learning predictions and report analysis results are not a substitute for professional medical diagnosis or advice.
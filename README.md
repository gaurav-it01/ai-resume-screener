# AI Resume Screening System

A full-stack, production-ready application that utilizes Natural Language Processing (NLP) to intelligently rank candidate resumes against a provided Job Description.

## Features
- Smart AI Matching using TF-IDF and keyword extraction
- Modern React dashboard UI
- Automated candidate ranking
- PDF report generation

## Tech Stack
- Frontend: React + Vite
- Backend: Flask (Python)
- NLP: Scikit-learn
- PDF Parsing: pdfplumber

## Setup

### Backend
cd backend  
python -m venv venv  
venv\Scripts\activate  
pip install -r requirements.txt  
python app.py  

### Frontend
cd frontend  
npm install  
npm run dev  
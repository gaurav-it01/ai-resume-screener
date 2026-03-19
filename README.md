# AI Resume Screening System

A full-stack, production-ready application that utilizes Natural Language Processing (NLP) to intelligently rank candidate resumes against a provided Job Description.

## Features
- **Smart AI Matching:** Uses TF-IDF (Term Frequency-Inverse Document Frequency) Cosine Similarity alongside Keyword Extraction to deeply understand candidate context.
- **Modern Dashboard UI:** Beautiful, responsive React frontend with glassmorphic cards and animated progress bars.
- **PDF Export:** One-click download of the complete candidate screening report.
- **Automated Ranking:** Candidates are instantly ranked and sorted by their algorithmic fit score.

## Architecture
- **Frontend:** React + Vite
- **Backend:** Python + Flask
- **NLP Engine:** Scikit-Learn
- **PDF Processing:** PyMuPDF / pdfplumber

## Setup & Installation

### 1. Backend Setup
1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Create and activate a Virtual Environment:
   ```bash
   python -m venv venv
   # Windows:
   .\venv\Scripts\Activate.ps1
   # Mac/Linux:
   source venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Run the Flask Server:
   ```bash
   python app.py
   ```
   *The backend will run on http://127.0.0.1:5000*

### 2. Frontend Setup
1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install npm dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   *The frontend will run on http://localhost:5173*

## Usage
1. Open the frontend in your browser.
2. Paste the specific Job Description requirements into the textarea.
3. Upload one or multiple Candidate Resumes (PDF files only).
4. Click **Screen Candidates**.
5. Once complete, view the interactive dashboard or click **Download PDF Report** to save your rankings offline.

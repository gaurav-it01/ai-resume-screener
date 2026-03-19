from flask import Flask, request, jsonify
from flask_cors import CORS
from werkzeug.utils import secure_filename
import os

from utils.pdf_parser import extract_text_from_pdf
from utils.ai_matcher import extract_skills, calculate_match_score, get_recommendation

app = Flask(__name__)
# Enable CORS so our React frontend can communicate with this API
CORS(app)

# Configure upload folder for temporarily saving PDFs
UPLOAD_FOLDER = 'uploads'
os.makedirs(UPLOAD_FOLDER, exist_ok=True)
app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER

@app.route('/api/score', methods=['POST'])
def score_resumes():
    # 1. Validate the Request
    if 'job_description' not in request.form:
        return jsonify({"error": "Job description is required"}), 400
    
    if 'resumes' not in request.files:
        return jsonify({"error": "No resumes uploaded"}), 400
        
    job_description = request.form['job_description']
    resumes = request.files.getlist('resumes')
    
    # 2. Extract Skills from Job Description
    jd_skills = extract_skills(job_description)
    if not jd_skills:
        return jsonify({"error": "No recognizable skills found in the Job Description."}), 400

    results = []
    
    # 3. Process each uploaded resume
    for resume_file in resumes:
        if resume_file and resume_file.filename.endswith('.pdf'):
            # Secure the filename and save locally
            filename = secure_filename(resume_file.filename)
            filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
            resume_file.save(filepath)
            
            # Extract text from the saved PDF
            resume_text = extract_text_from_pdf(filepath)
            
            # Clean up: delete the file after processing
            if os.path.exists(filepath):
                os.remove(filepath)
                
            # Extract skills from the resume text
            resume_skills = extract_skills(resume_text)
            
            # Calculate metrics using NLP + Skills
            score, strengths, gaps = calculate_match_score(job_description, resume_text, jd_skills, resume_skills)
            recommendation = get_recommendation(score)
            
            # Format name (e.g., "John_Doe_Resume.pdf" -> "John Doe Resume")
            name = filename.rsplit('.', 1)[0].replace('_', ' ').replace('-', ' ')
            
            # Append result
            results.append({
                "name": name,
                "score": score,
                "strengths": strengths,
                "gaps": gaps,
                "recommendation": recommendation
            })
            
    # Sort the results by score in descending order (highest first)
    results.sort(key=lambda x: x['score'], reverse=True)
    
    return jsonify({"results": results}), 200

if __name__ == '__main__':
    # Run the Flask API server
    print("Starting Flask API server...")
    app.run(debug=True, port=5000)

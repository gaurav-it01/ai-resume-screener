import re
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

# A simple predefined list of skills relevant to tech and general jobs
PREDEFINED_SKILLS = [
    "python", "java", "sql", "react", "ml", "machine learning", "ai", "javascript", 
    "node.js", "c++", "aws", "docker", "kubernetes", "html", "css", "flask", "django",
    "git", "linux", "agile", "scrum", "data analysis", "communication", "leadership",
    "api", "rest", "graphql", "mongodb", "postgresql", "mysql", "vite", "express"
]

def extract_skills(text):
    """
    Extracts skills from text based on a predefined list.
    Uses word boundaries to avoid partial matches (e.g., 'ai' in 'maintain').
    """
    if not text:
        return set()
        
    text_lower = text.lower()
    skills_found = set()
    for skill in PREDEFINED_SKILLS:
        # Regex \b ensures we match whole words only
        pattern = r'\b' + re.escape(skill) + r'\b'
        if re.search(pattern, text_lower):
            skills_found.add(skill)
    return skills_found

def calculate_match_score(jd_text, resume_text, jd_skills, resume_skills):
    """
    Calculates the match score using a combination of TF-IDF NLP similarity 
    and direct keyword matching.
    """
    if not jd_skills:
        return 0, [], []

    # 1. Calculate Keyword Skill Match (50% weight)
    strengths = list(jd_skills.intersection(resume_skills))
    gaps = list(jd_skills.difference(resume_skills))
    
    skill_score = 0
    if len(jd_skills) > 0:
        skill_score = (len(strengths) / len(jd_skills))
        
    # 2. Calculate TF-IDF Cosine Similarity (50% weight)
    # This captures contextual keywords and general textual alignment beyond our hardcoded skills
    try:
        if jd_text and resume_text:
            vectorizer = TfidfVectorizer(stop_words='english')
            tfidf_matrix = vectorizer.fit_transform([jd_text, resume_text])
            
            # The similarity between the first document (JD) and second (Resume)
            similarity_matrix = cosine_similarity(tfidf_matrix[0:1], tfidf_matrix[1:2])
            nlp_score = similarity_matrix[0][0]
        else:
            nlp_score = 0
    except Exception as e:
        print(f"NLP similarity calculation error: {e}")
        nlp_score = 0

    # 3. Combine Scores (0 to 1 scale converted to percentage)
    # Weigh skill match 50% and overall NLP text similarity 50%
    combined_score = (skill_score * 0.5) + (nlp_score * 0.5)
    
    # Scale to 100
    final_score = round(combined_score * 100)
    
    # Cap at 100 just in case
    final_score = min(100, final_score)
    final_score = max(0, final_score)
    
    return final_score, strengths, gaps

def get_recommendation(score):
    """
    Returns a recommendation based on the score.
    Adjusted thresholds slightly since combined similarity tends to be lower natively.
    """
    if score >= 70:    # Lowered from 80 because strict NLP similarity averages 30-60%
        return "Highly Recommended"
    elif score >= 50:
        return "Recommend"
    elif score >= 35:
        return "Consider"
    else:
        return "Not Recommended"

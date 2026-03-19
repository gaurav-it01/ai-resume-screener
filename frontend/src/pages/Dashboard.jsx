import { useState } from 'react';
import { 
  Upload, Download, Star, AlertCircle, 
  CheckCircle, Target, TrendingUp, Users, 
  Award, FileText 
} from 'lucide-react';

function Dashboard() {
  const [jobDescription, setJobDescription] = useState('');
  const [resumes, setResumes] = useState([]);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const validateFiles = (files) => {
    const validFiles = files.filter(file => file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf'));
    if (validFiles.length !== files.length) {
      setError('Only PDF files are allowed. Invalid files were excluded.');
    } else {
      setError('');
    }
    return validFiles;
  };

  const handleFileChange = (e) => {
    const validFiles = validateFiles(Array.from(e.target.files));
    setResumes(validFiles);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files) {
      const validFiles = validateFiles(Array.from(e.dataTransfer.files));
      setResumes(validFiles);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!jobDescription.trim()) {
      setError('Job description cannot be empty. Please provide the job details to match against.');
      return;
    }
    
    if (resumes.length === 0) {
      setError('Please upload at least one PDF resume to begin the screening process.');
      return;
    }
    
    setError('');
    setSuccessMsg('');
    setLoading(true);
    setResults([]);

    const formData = new FormData();
    formData.append('job_description', jobDescription);
    resumes.forEach(file => {
      formData.append('resumes', file);
    });

    try {
      const response = await fetch('http://127.0.0.1:5000/api/score', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error || 'Server error occurred while scoring the resumes.');
      }

      const data = await response.json();
      
      const sortedResults = data.results.sort((a, b) => b.score - a.score);
      setResults(sortedResults);
      setSuccessMsg(`Analysis Complete! Ranked ${sortedResults.length} candidate resumes.`);
    } catch (err) {
      setError(err.message === 'Failed to fetch' ? 'Unable to connect to the backend API server. Is it running?' : err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadPDF = () => {
    window.print();
  };

  const getRecClass = (rec) => {
    if (rec === 'Highly Recommended') return 'badge badge-success';
    if (rec === 'Recommend') return 'badge badge-primary';
    if (rec === 'Consider') return 'badge badge-warning';
    return 'badge badge-danger';
  };

  const averageScore = results.length > 0 
    ? Math.round(results.reduce((acc, curr) => acc + curr.score, 0) / results.length) 
    : 0;
  const topCandidate = results.length > 0 ? results[0].name : '-';
  const highlyRecommendedCount = results.filter(r => r.recommendation === 'Highly Recommended').length;

  return (
    <main className="main-content">
      <header className="page-header fade-in no-print">
        <h1>Intelligent <span className="text-gradient">Screening Hub</span></h1>
        <p>Instantly analyze and rank candidate resumes using our NLP engine with glassmorphic flair.</p>
      </header>

      <section className="input-card glass-card fade-in no-print" style={{ animationDelay: '0.05s' }}>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="jd">Target Job Description</label>
            <div className="textarea-wrapper">
              <FileText className="input-icon" size={20} />
              <textarea 
                id="jd" 
                className="saas-textarea glass-input"
                placeholder="Paste the target job requirements, roles, and technical skills here..."
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
              />
            </div>
          </div>
          
          <div className="form-group">
            <label>Candidate Resumes</label>
            <div 
              className={`saas-drop-zone glass-drop ${resumes.length > 0 ? 'active' : ''} ${isDragging ? 'dragging' : ''}`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
            >
              <input 
                type="file" 
                id="resume-upload" 
                multiple 
                accept=".pdf,application/pdf"
                onChange={handleFileChange}
                className="file-input-hidden"
              />
              <label className="upload-label" htmlFor="resume-upload">
                <div className="upload-icon-wrapper pulse-hover">
                  <Upload size={24} className="upload-icon" />
                </div>
                <span className="upload-title">Click to upload or drag and drop</span>
                <span className="upload-subtitle">PDF files only (max 10MB each)</span>
                
                {resumes.length > 0 && (
                  <div className="upload-success-badge slide-up">
                    <CheckCircle size={16} />
                    {resumes.length} file{resumes.length === 1 ? '' : 's'} ready
                  </div>
                )}
              </label>
            </div>
          </div>

          {error && (
            <div className="saas-error glass-error shake">
              <AlertCircle size={20} />
              <span>{error}</span>
            </div>
          )}
          
          <div className="form-actions">
            <button className="saas-btn btn-gradient shine-effect" type="submit" disabled={loading}>
              {loading ? (
                <span className="btn-content-loading">
                  <span className="spinner"></span>
                  Running NLP Analysis...
                </span>
              ) : (
                <>
                  <Target size={18} />
                  Generate Match Report
                </>
              )}
            </button>
          </div>
        </form>
      </section>

      {successMsg && (
        <div className="saas-success-alert glass-success slide-down no-print">
          <CheckCircle size={24} strokeWidth={2.5} />
          <span>{successMsg}</span>
        </div>
      )}

      {results.length > 0 && (
        <div className="dashboard-results fade-in">
          {/* Print Header */}
          <div className="print-header print-only">
            <h1>Official Candidate Report</h1>
            <p>Powered by AI Resume Screener Pro</p>
          </div>

          {/* Metrics Row */}
          <section className="saas-metrics-grid">
            <div className="saas-metric-card glass-card hover-lift">
              <div className="metric-icon-box bg-blue-subtle">
                <Users size={24} className="text-blue" />
              </div>
              <div className="metric-text-box">
                <div className="metric-header">Total Candidates</div>
                <div className="metric-value">{results.length}</div>
              </div>
            </div>
            
            <div className="saas-metric-card glass-card hover-lift">
              <div className="metric-icon-box bg-green-subtle">
                <Award size={24} className="text-green" />
              </div>
              <div className="metric-text-box">
                <div className="metric-header">Top Match</div>
                <div className="metric-value text-ellipsis" title={topCandidate}>{topCandidate}</div>
              </div>
            </div>
            
            <div className="saas-metric-card glass-card hover-lift">
              <div className="metric-icon-box bg-purple-subtle">
                <TrendingUp size={24} className="text-purple" />
              </div>
              <div className="metric-text-box">
                <div className="metric-header">Avg Alignment</div>
                <div className="metric-value">{averageScore}%</div>
              </div>
            </div>
            
            <div className="saas-metric-card glass-card hover-lift">
              <div className="metric-icon-box bg-orange-subtle">
                <Target size={24} className="text-orange" />
              </div>
              <div className="metric-text-box">
                <div className="metric-header">Highly Recommended</div>
                <div className="metric-value">{highlyRecommendedCount}</div>
              </div>
            </div>
          </section>

          <section className="results-wrapper">
            <div className="results-header-row">
              <h2>Analysis Results</h2>
              <button className="saas-btn btn-glass no-print transition-all" onClick={handleDownloadPDF}>
                <Download size={18} />
                Export PDF
              </button>
            </div>
            
            <div className="saas-candidate-grid">
              {results.map((result, index) => {
                const isTop = index === 0 && result.score > 0;
                return (
                  <div key={index} className={`saas-candidate-card glass-card hover-lift-lg ${isTop ? 'highlight-card' : ''}`} style={{ animationDelay: `${index * 0.05}s` }}>
                    {isTop && (
                      <div className="highest-match-badge gradient-badge">
                        <Star size={14} fill="currentColor" />
                        Top Candidate
                      </div>
                    )}
                    
                    <div className="candidate-card-top">
                      <div className="candidate-identity">
                        <h3 className="candidate-name">{result.name}</h3>
                        <span className={getRecClass(result.recommendation)}>
                          {result.recommendation}
                        </span>
                      </div>
                      <div className="candidate-rank glass-rank">#{index + 1}</div>
                    </div>
                    
                    <div className="saas-progress-block">
                      <div className="progress-labels">
                        <span className="progress-title">Overall Alignment</span>
                        <span className="progress-percentage">{result.score}%</span>
                      </div>
                      <div className="saas-progress-track print-border inset-shadow">
                        <div 
                          className="saas-progress-fill print-exact gradient-progress"
                          style={{ width: `${result.score}%` }}
                        ></div>
                      </div>
                    </div>

                    <div className="candidate-card-body">
                      <div className="skills-container">
                        <h4 className="skills-heading">
                          <span className="dot dot-green"></span>
                          Key Strengths
                        </h4>
                        <div className="skills-list">
                          {result.strengths.length > 0 ? (
                            result.strengths.map(skill => (
                              <span key={skill} className="saas-tag tag-green glass-tag print-exact">{skill}</span>
                            ))
                          ) : (
                            <span className="saas-text-muted">No specific strengths found.</span>
                          )}
                        </div>
                      </div>
                      
                      <div className="skills-container">
                        <h4 className="skills-heading">
                          <span className="dot dot-red"></span>
                          Missing Elements
                        </h4>
                        <div className="skills-list">
                          {result.gaps.length > 0 ? (
                            result.gaps.map(skill => (
                              <span key={skill} className="saas-tag tag-red glass-tag print-exact">{skill}</span>
                            ))
                          ) : (
                            <span className="saas-text-muted">Perfect match!</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}
    </main>
  );
}

export default Dashboard;

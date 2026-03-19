import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import { useState } from 'react';
import { Cpu, Menu, X } from 'lucide-react';
import Dashboard from './pages/Dashboard';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import './App.css';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <Router>
      <div className="app-container">
        <nav className="navbar no-print glass-nav">
          <div className="nav-container">
            <div className="nav-logo">
              <div className="logo-mark gradient-bg">
                <Cpu size={20} color="white" strokeWidth={2.5} />
              </div>
              <span className="logo-text">AI Resume Screener <span className="text-gradient">Pro</span></span>
            </div>
            
            <button 
              className="mobile-menu-btn no-print" 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle Menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            <div className={`nav-links ${isMenuOpen ? 'mobile-open' : ''}`}>
              <NavLink 
                to="/" 
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} 
                onClick={() => setIsMenuOpen(false)} 
                end
              >
                Dashboard
              </NavLink>
              <NavLink 
                to="/reports" 
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} 
                onClick={() => setIsMenuOpen(false)}
              >
                Reports
              </NavLink>
              <NavLink 
                to="/settings" 
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} 
                onClick={() => setIsMenuOpen(false)}
              >
                Settings
              </NavLink>
            </div>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>

      </div>
    </Router>
  );
}

export default App;

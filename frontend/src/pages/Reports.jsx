import React from 'react';
import { FileText } from 'lucide-react';

function Reports() {
  return (
    <main className="main-content">
      <header className="page-header fade-in no-print">
        <h1>Historical <span className="text-gradient">Reports</span></h1>
        <p>View your past candidate screening data and download detailed AI analysis reports.</p>
      </header>

      <section className="input-card glass-card fade-in no-print text-center" style={{ animationDelay: '0.05s', padding: '5rem 2rem' }}>
        <FileText size={64} className="text-muted" style={{ margin: '0 auto 1.5rem', opacity: 0.4 }} />
        <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--saas-text-primary)' }}>No Reports Generated</h3>
        <p className="saas-text-muted" style={{ maxWidth: '400px', margin: '0 auto' }}>
          Once you process candidate batches in the Dashboard, their historical scoring metrics will automatically appear here.
        </p>
      </section>
    </main>
  );
}

export default Reports;

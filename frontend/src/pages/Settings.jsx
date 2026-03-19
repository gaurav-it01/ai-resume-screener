import React from 'react';
import { Settings as SettingsIcon } from 'lucide-react';

function Settings() {
  return (
    <main className="main-content">
      <header className="page-header fade-in no-print">
        <h1>Platform <span className="text-gradient">Settings</span></h1>
        <p>Configure your semantic matching thresholds, NLP algorithms, and workspace preferences.</p>
      </header>

      <section className="input-card glass-card fade-in no-print text-center" style={{ animationDelay: '0.05s', padding: '5rem 2rem' }}>
        <SettingsIcon size={64} className="text-muted" style={{ margin: '0 auto 1.5rem', opacity: 0.4 }} />
        <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--saas-text-primary)' }}>Configuration Locked</h3>
        <p className="saas-text-muted" style={{ maxWidth: '400px', margin: '0 auto' }}>
          Advanced algorithm settings and API management are currently restricted to Administrator accounts.
        </p>
      </section>
    </main>
  );
}

export default Settings;

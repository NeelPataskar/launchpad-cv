import React, { useState, useEffect } from 'react';
import { Sparkles, ShieldCheck, RefreshCw, Layers, Lock, Trash2, FolderOpen, Save, Plus } from 'lucide-react';
import FormWizard from './components/FormWizard';
import ResumePreview from './components/ResumePreview';

// Initial structure for new CV
const emptyCVData = {
  targetField: 'Software Engineering',
  personal: {
    fullName: '',
    title: '',
    email: '',
    phone: '',
    location: '',
    linkedin: '',
    github: ''
  },
  summary: {
    text: ''
  },
  education: [
    { school: '', degree: '', dates: '', gpa: '' }
  ],
  experience: [
    { role: '', company: '', dates: '', location: '', description: '' }
  ],
  projects: [
    { title: '', technologies: '', description: '' }
  ],
  skills: {
    technical: '',
    soft: '',
    certifications: ''
  }
};

const sampleCVData = {
  targetField: 'Software Engineering',
  personal: {
    fullName: 'Alex Mercer',
    title: 'Computer Science Undergraduate',
    email: 'alex.mercer@university.edu',
    phone: '+1 (555) 019-2834',
    location: 'Boston, MA',
    linkedin: 'linkedin.com/in/alex-mercer',
    github: 'github.com/alexmercer'
  },
  summary: {
    text: 'Ambitious third-year Computer Science student with a strong foundation in full-stack development and algorithms. Passionate about building robust, high-performance web applications and working on cloud architecture.'
  },
  education: [
    { 
      school: 'Boston Tech University', 
      degree: 'B.S. in Computer Science (GPA: 3.9/4.0)', 
      dates: 'Sept 2023 - May 2027', 
      gpa: "Dean's List (All semesters)" 
    }
  ],
  experience: [
    { 
      role: 'Junior Web Intern', 
      company: 'AppScale Solutions', 
      dates: 'June 2025 - Aug 2025', 
      location: 'Remote', 
      description: '• Developed responsive UI modules using React and state management libraries.\n• Optimized SQL database queries, improving dashboard load times by 25%.\n• Implemented unit tests covering 90% of business logic.' 
    }
  ],
  projects: [
    { 
      title: 'DevSpace - Project Management Hub', 
      technologies: 'React, Node.js, Express, MongoDB, Socket.io', 
      description: '• Engineered a real-time collaborative workspace supporting up to 50 concurrent users.\n• Configured secure user sessions using JSON Web Tokens (JWT) and cookies.\n• Set up automatic Docker deployments via GitHub Actions.' 
    }
  ],
  skills: {
    technical: 'JavaScript, React, Node.js, Python, PostgreSQL, Git, Docker, AWS',
    soft: 'Team Leadership, Agile Methodologies, Technical Communication',
    certifications: 'AWS Certified Cloud Practitioner (2025)'
  }
};

const RocketLogo = ({ style, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ 
      width: '24px', 
      height: '24px', 
      color: '#60a5fa', 
      filter: 'drop-shadow(0 0 6px rgba(96, 165, 250, 0.4))',
      ...style
    }}
    {...props}
  >
    <path d="M4.5 16.5c-1.5 1.26-2 3.5-2 3.5s2.24-.5 3.5-2" />
    <path d="M12 12c2.9-2.9 4.3-6.6 4.7-8.3.1-.6-.3-1.1-.9-1-1.7.4-5.4 1.8-8.3 4.7-2.9 2.9-4.3 6.6-4.7 8.3-.1.6.3 1.1.9 1 1.7-.4 5.4-1.8 8.3-4.7z" />
    <path d="M9 15l3-3" />
    <path d="M17 17s.28-1.56.78-2.68c.24-.54.68-.82.68-.82s-.28.44-.82.68c-1.12.5-2.68.78-2.68.78l2.04 2.04z" />
  </svg>
);

export default function App() {
  // Navigation View State ('landing' or 'workspace')
  const [view, setView] = useState('landing');

  // Security settings
  const [securitySettings, setSecuritySettings] = useState(() => {
    const saved = localStorage.getItem('launchpad_security');
    return saved ? JSON.parse(saved) : {
      saveDraft: true,
      useCustomKey: false,
      apiKey: ''
    };
  });

  // Resume Form Data
  const [formData, setFormData] = useState(() => {
    // If draft saving is enabled, load it
    const localSecurity = localStorage.getItem('launchpad_security');
    const parseSecurity = localSecurity ? JSON.parse(localSecurity) : { saveDraft: true };
    
    if (parseSecurity.saveDraft) {
      const saved = localStorage.getItem('launchpad_cv_draft');
      return saved ? JSON.parse(saved) : emptyCVData;
    }
    return emptyCVData;
  });

  const [activeStep, setActiveStep] = useState(1);
  const [template, setTemplate] = useState('tech'); // 'tech' or 'elegant'
  const [workspaceTheme, setWorkspaceTheme] = useState('midnight'); // 'midnight', 'green', 'cyan'

  // Saved Resume Projects State
  const [savedResumes, setSavedResumes] = useState(() => {
    const saved = localStorage.getItem('launchpad_saved_resumes');
    return saved ? JSON.parse(saved) : [];
  });

  // Sync security settings to localStorage
  useEffect(() => {
    localStorage.setItem('launchpad_security', JSON.stringify(securitySettings));
    
    // If saving was disabled, clear existing draft storage
    if (!securitySettings.saveDraft) {
      localStorage.removeItem('launchpad_cv_draft');
    }
  }, [securitySettings]);

  // Sync form data to localStorage if saveDraft is enabled
  useEffect(() => {
    if (securitySettings.saveDraft) {
      localStorage.setItem('launchpad_cv_draft', JSON.stringify(formData));
    }
  }, [formData, securitySettings.saveDraft]);

  // Sync saved resumes list to localStorage
  useEffect(() => {
    localStorage.setItem('launchpad_saved_resumes', JSON.stringify(savedResumes));
  }, [savedResumes]);

  const handleResetForm = () => {
    if (window.confirm("Are you sure you want to completely reset the form? All details will be deleted from memory/local storage.")) {
      setFormData(emptyCVData);
      if (securitySettings.saveDraft) {
        localStorage.removeItem('launchpad_cv_draft');
      }
      setActiveStep(1);
    }
  };

  const handleLoadSample = () => {
    if (window.confirm("Load sample tech resume details? This will overwrite your current inputs.")) {
      setFormData(sampleCVData);
      setActiveStep(1);
    }
  };

  // Save current resume project to local list
  const handleSaveResume = () => {
    const defaultName = formData.personal.fullName 
      ? `${formData.personal.fullName}'s Resume (${formData.targetField})`
      : `Resume - ${formData.targetField} - ${new Date().toLocaleDateString()}`;

    const resumeName = window.prompt("Enter a name for this saved resume project:", defaultName);
    
    if (resumeName === null) return; // User cancelled

    const cleanName = resumeName.trim() || defaultName;
    const newResume = {
      id: Date.now().toString(),
      name: cleanName,
      lastModified: new Date().toLocaleString(),
      data: formData
    };

    setSavedResumes(prev => [newResume, ...prev]);
    alert(`"${cleanName}" has been successfully saved inside your local workspace!`);
  };

  // Delete resume project from browser list
  const handleDeleteResume = (id, event) => {
    event.stopPropagation(); // Stop click card trigger
    if (window.confirm("Are you sure you want to delete this saved resume from your browser? This action cannot be undone.")) {
      setSavedResumes(prev => prev.filter(r => r.id !== id));
    }
  };

  // Load resume project into workspace editor
  const handleLoadResume = (resume) => {
    setFormData(resume.data);
    setView('workspace');
  };

  // Create fresh new resume session
  const handleCreateNewResume = () => {
    setFormData(emptyCVData);
    setActiveStep(1);
    setView('workspace');
  };

  // LANDING COVER PAGE VIEW
  if (view === 'landing') {
    return (
      <div className={`app-container theme-${workspaceTheme}`} style={{ minHeight: '100vh', overflowY: 'auto', display: 'flex', flexDirection: 'column', position: 'relative' }}>
        {/* Glow Element */}
        <div style={{
          position: 'absolute',
          width: '500px',
          height: '500px',
          background: 'var(--gradient-glow)',
          filter: 'blur(120px)',
          borderRadius: '50%',
          top: '10%',
          left: '50%',
          transform: 'translateX(-50%)',
          pointerEvents: 'none',
          zIndex: 1
        }}></div>

        {/* Landing Page Header */}
        <header className="app-header" style={{ position: 'relative', zIndex: 10 }}>
          <div className="brand-section">
            <div className="brand-logo">
              <RocketLogo />
              LAUNCHPAD
            </div>
            <span className="brand-badge">Student AI Resume Core</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            {/* Theme Selector */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Workspace Theme:</span>
              <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
                <button
                  title="Midnight Dark"
                  style={{
                    width: '16px',
                    height: '16px',
                    borderRadius: '50%',
                    backgroundColor: '#0b0f19',
                    border: workspaceTheme === 'midnight' ? '2px solid #ffffff' : '1px solid rgba(255,255,255,0.3)',
                    cursor: 'pointer',
                    padding: 0,
                    boxShadow: workspaceTheme === 'midnight' ? '0 0 6px rgba(255,255,255,0.5)' : 'none'
                  }}
                  onClick={() => setWorkspaceTheme('midnight')}
                />
                <button
                  title="Forest Green"
                  style={{
                    width: '16px',
                    height: '16px',
                    borderRadius: '50%',
                    backgroundColor: '#10b981',
                    border: workspaceTheme === 'green' ? '2px solid #ffffff' : '1px solid rgba(255,255,255,0.3)',
                    cursor: 'pointer',
                    padding: 0,
                    boxShadow: workspaceTheme === 'green' ? '0 0 6px rgba(16, 185, 129, 0.5)' : 'none'
                  }}
                  onClick={() => setWorkspaceTheme('green')}
                />
                <button
                  title="Business Cyan"
                  style={{
                    width: '16px',
                    height: '16px',
                    borderRadius: '50%',
                    backgroundColor: '#06b6d4',
                    border: workspaceTheme === 'cyan' ? '2px solid #ffffff' : '1px solid rgba(255,255,255,0.3)',
                    cursor: 'pointer',
                    padding: 0,
                    boxShadow: workspaceTheme === 'cyan' ? '0 0 6px rgba(6, 182, 212, 0.5)' : 'none'
                  }}
                  onClick={() => setWorkspaceTheme('cyan')}
                />
              </div>
            </div>

            <button 
              className="btn btn-primary"
              style={{ padding: '0.4rem 0.9rem', fontSize: '0.8rem' }}
              onClick={() => setView('workspace')}
            >
              Open Workspace
            </button>
          </div>
        </header>

        {/* Landing Page Content */}
        <main style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '4rem 2rem', gap: '3.5rem', maxWidth: '1200px', margin: '0 auto', width: '100%', position: 'relative', zIndex: 10 }}>
          
          {/* HERO SECTION */}
          <section style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '1.5rem', padding: '1rem 0' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '72px',
              height: '72px',
              borderRadius: '20px',
              background: 'var(--gradient-main)',
              boxShadow: '0 10px 30px var(--gradient-glow)',
              marginBottom: '0.5rem'
            }}>
              <RocketLogo style={{ width: '36px', height: '36px', color: '#ffffff', filter: 'none' }} />
            </div>

            <h1 style={{
              fontFamily: 'var(--font-heading)',
              fontWeight: 800,
              fontSize: '3.25rem',
              letterSpacing: '-1.5px',
              margin: '0',
              lineHeight: '1.15',
              background: 'var(--gradient-main)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              maxWidth: '800px'
            }}>
              Launch Your Career with an AI-Powered Resume
            </h1>

            <p style={{
              fontSize: '1.1rem',
              lineHeight: '1.6',
              color: 'var(--text-secondary)',
              maxWidth: '650px',
              margin: '0'
            }}>
              Draft, enhance, and download high-quality, ATS-optimized, and print-ready resumes locally. 100% secure, database-free, and powered by Gemini Flash AI.
            </p>

            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem', width: '100%', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button
                className="btn btn-primary"
                style={{
                  padding: '1rem 2rem',
                  fontSize: '1.05rem',
                  borderRadius: '10px',
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 700,
                  minWidth: '220px',
                  background: 'var(--gradient-main)',
                  boxShadow: '0 6px 24px var(--gradient-glow)'
                }}
                onClick={handleCreateNewResume}
              >
                <Plus size={18} /> Create New Resume
              </button>
              
              {formData.personal.fullName && (
                <button
                  className="btn btn-secondary"
                  style={{
                    padding: '1rem 2rem',
                    fontSize: '1.05rem',
                    borderRadius: '10px',
                    fontFamily: 'var(--font-heading)',
                    fontWeight: 700,
                    minWidth: '220px'
                  }}
                  onClick={() => setView('workspace')}
                >
                  <FolderOpen size={18} /> Resume Editor Draft
                </button>
              )}
            </div>
          </section>

          {/* SAVED RESUMES LIST SECTION */}
          {savedResumes.length > 0 && (
            <section style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', alignItems: 'center', width: '100%', borderTop: '1px solid var(--border-color)', paddingTop: '2.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', alignSelf: 'flex-start' }}>
                <FolderOpen size={20} style={{ color: 'var(--accent-primary)' }} />
                <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.5rem', color: 'var(--text-primary)', margin: 0 }}>
                  Your Saved Resume Projects
                </h2>
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem', width: '100%' }}>
                {savedResumes.map(resume => (
                  <div 
                    key={resume.id} 
                    className="glass-panel" 
                    style={{ 
                      padding: '1.25rem', 
                      display: 'flex', 
                      justifyContent: 'space-between', 
                      alignItems: 'center', 
                      cursor: 'pointer',
                      textAlign: 'left'
                    }}
                    onClick={() => handleLoadResume(resume)}
                  >
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem', overflow: 'hidden' }}>
                      <strong style={{ color: 'var(--text-primary)', fontSize: '0.95rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {resume.name}
                      </strong>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                        Field: {resume.data.targetField}
                      </span>
                      <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                        Saved: {resume.lastModified}
                      </span>
                    </div>

                    <button 
                      className="btn" 
                      style={{ 
                        padding: '0.4rem', 
                        background: 'rgba(239, 68, 68, 0.1)', 
                        color: '#ef4444', 
                        borderRadius: '6px',
                        border: '1px solid rgba(239, 68, 68, 0.2)' 
                      }}
                      onClick={(e) => handleDeleteResume(resume.id, e)}
                      title="Delete Resume"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* FEATURES GRID SECTION */}
          <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', borderTop: '1px solid var(--border-color)', paddingTop: '2.5rem' }}>
            
            {/* Feature 1: Privacy */}
            <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', textAlign: 'left' }}>
              <div style={{ color: 'var(--accent-primary)', fontWeight: 'bold', fontSize: '1.25rem', fontFamily: 'var(--font-heading)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                🛡️ 100% Secured & Local
              </div>
              <p style={{ fontSize: '0.9rem', lineHeight: '1.6', color: 'var(--text-secondary)', margin: 0 }}>
                Your data is strictly stored in your browser's local memory. We run zero server-side databases, meaning no trackers, no cookies, and absolutely no personal data leakage.
              </p>
            </div>

            {/* Feature 2: Gemini Optimizer */}
            <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', textAlign: 'left' }}>
              <div style={{ color: 'var(--accent-primary)', fontWeight: 'bold', fontSize: '1.25rem', fontFamily: 'var(--font-heading)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                ⚡ Gemini Flash AI Optimizer
              </div>
              <p style={{ fontSize: '0.9rem', lineHeight: '1.6', color: 'var(--text-secondary)', margin: 0 }}>
                Rewrite raw bullet points and summaries into professional, action-oriented, and metric-quantified ATS descriptions tailored specifically to your chosen industry.
              </p>
            </div>

            {/* Feature 3: ATS Templates */}
            <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', textAlign: 'left' }}>
              <div style={{ color: 'var(--accent-primary)', fontWeight: 'bold', fontSize: '1.25rem', fontFamily: 'var(--font-heading)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                📄 Print-Ready ATS Layouts
              </div>
              <p style={{ fontSize: '0.9rem', lineHeight: '1.6', color: 'var(--text-secondary)', margin: 0 }}>
                Switch between modern Technical or academic templates. Re-render instantly in high-contrast black-and-white to export clean, vector-based, print-perfect PDFs.
              </p>
            </div>

          </section>
        </main>
      </div>
    );
  }

  // WORKSPACE WORK DESK VIEW
  return (
    <div className={`app-container theme-${workspaceTheme}`}>
      {/* Sleek Workspace Header */}
      <header className="app-header">
        <div className="brand-section" style={{ cursor: 'pointer' }} onClick={() => setView('landing')}>
          <div className="brand-logo">
            <RocketLogo />
            LAUNCHPAD
          </div>
          <span className="brand-badge">Student AI Resume Core</span>
        </div>

        {/* Top Control Bar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          
          {/* Back to Home landing */}
          <button 
            className="btn btn-secondary" 
            style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}
            onClick={() => setView('landing')}
          >
            ← Back to Home
          </button>

          {/* Workspace Theme Selector */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', borderRight: '1px solid rgba(255,255,255,0.1)', paddingRight: '1rem' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Workspace Theme:</span>
            <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
              <button
                title="Midnight Dark"
                style={{
                  width: '16px',
                  height: '16px',
                  borderRadius: '50%',
                  backgroundColor: '#0b0f19',
                  border: workspaceTheme === 'midnight' ? '2px solid #ffffff' : '1px solid rgba(255,255,255,0.3)',
                  cursor: 'pointer',
                  padding: 0,
                  boxShadow: workspaceTheme === 'midnight' ? '0 0 6px rgba(255,255,255,0.5)' : 'none'
                }}
                onClick={() => setWorkspaceTheme('midnight')}
              />
              <button
                title="Forest Green"
                style={{
                  width: '16px',
                  height: '16px',
                  borderRadius: '50%',
                  backgroundColor: '#10b981',
                  border: workspaceTheme === 'green' ? '2px solid #ffffff' : '1px solid rgba(255,255,255,0.3)',
                  cursor: 'pointer',
                  padding: 0,
                  boxShadow: workspaceTheme === 'green' ? '0 0 6px rgba(16, 185, 129, 0.5)' : 'none'
                }}
                onClick={() => setWorkspaceTheme('green')}
              />
              <button
                title="Business Cyan"
                style={{
                  width: '16px',
                  height: '16px',
                  borderRadius: '50%',
                  backgroundColor: '#06b6d4',
                  border: workspaceTheme === 'cyan' ? '2px solid #ffffff' : '1px solid rgba(255,255,255,0.3)',
                  cursor: 'pointer',
                  padding: 0,
                  boxShadow: workspaceTheme === 'cyan' ? '0 0 6px rgba(6, 182, 212, 0.5)' : 'none'
                }}
                onClick={() => setWorkspaceTheme('cyan')}
              />
            </div>
          </div>

          {/* Save Current Resume */}
          <button 
            className="btn btn-secondary" 
            style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.3rem', color: '#10b981', borderColor: 'rgba(16, 185, 129, 0.3)' }}
            onClick={handleSaveResume}
          >
            <Save size={14} /> Save Resume
          </button>

          <button 
            className="btn btn-secondary" 
            style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}
            onClick={handleLoadSample}
          >
            <Layers size={14} /> Load Tech Sample
          </button>
          
          <button 
            className="btn btn-secondary" 
            style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem', color: '#ef4444', borderColor: 'rgba(239, 68, 68, 0.2)' }}
            onClick={handleResetForm}
          >
            <RefreshCw size={14} /> Reset Workspace
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--accent-success)', fontSize: '0.85rem', fontWeight: 600 }}>
            <ShieldCheck size={16} /> Secured Local Workspace
          </div>
        </div>
      </header>

      {/* Main Workspace Layout */}
      <div className="workspace-layout">
        
        {/* Left Side: Dynamic Wizard Form */}
        <div className="workspace-left">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h1 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-heading)', margin: 0, fontWeight: 700 }}>
                Build Your Resume
              </h1>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                Fill out details & optimize bullet points in real-time
              </p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', padding: '0.25rem 0.5rem', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-color)', borderRadius: '6px', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
              <Lock size={12} /> Privacy Guaranteed
            </div>
          </div>

          <FormWizard 
            formData={formData}
            setFormData={setFormData}
            securitySettings={securitySettings}
            setSecuritySettings={setSecuritySettings}
            activeStep={activeStep}
            setActiveStep={setActiveStep}
          />
        </div>

        {/* Right Side: A4 PDF Real-time Preview */}
        <div className="workspace-right">
          <ResumePreview 
            formData={formData}
            template={template}
            setTemplate={setTemplate}
          />
        </div>

      </div>
    </div>
  );
}

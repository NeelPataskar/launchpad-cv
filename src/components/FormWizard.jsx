import React, { useState } from 'react';
import { 
  Sparkles, Plus, Trash2, Shield, Eye, HelpCircle, 
  User, Briefcase, GraduationCap, FolderGit2, BadgeCheck, FileCheck, Key 
} from 'lucide-react';
import { optimizeContent } from '../services/ai';

export default function FormWizard({ 
  formData, 
  setFormData, 
  securitySettings, 
  setSecuritySettings,
  activeStep,
  setActiveStep
}) {
  const [loadingSection, setLoadingSection] = useState(null);
  const [aiContexts, setAiContexts] = useState({});

  const fieldsOfStudy = [
    { value: 'Software Engineering', label: 'Software Engineering' },
    { value: 'Data Science / AI', label: 'Data Science / Artificial Intelligence' },
    { value: 'Cybersecurity', label: 'Cybersecurity / Network Security' },
    { value: 'Finance & Economics', label: 'Finance & Economics' },
    { value: 'Marketing & Growth', label: 'Marketing & Digital Growth' },
    { value: 'Product Management', label: 'Product Management' },
    { value: 'General Student CV', label: 'General / Academic' }
  ];

  const steps = [
    { id: 1, label: 'Profile & Security', icon: User },
    { id: 2, label: 'Summary', icon: FileCheck },
    { id: 3, label: 'Education', icon: GraduationCap },
    { id: 4, label: 'Experience', icon: Briefcase },
    { id: 5, label: 'Projects', icon: FolderGit2 },
    { id: 6, label: 'Skills', icon: BadgeCheck }
  ];

  // Helper to handle form field changes
  const handleChange = (section, field, value, index = null) => {
    if (index !== null) {
      const updatedList = [...formData[section]];
      updatedList[index][field] = value;
      setFormData({ ...formData, [section]: updatedList });
    } else if (section) {
      setFormData({
        ...formData,
        [section]: {
          ...formData[section],
          [field]: value
        }
      });
    } else {
      setFormData({ ...formData, [field]: value });
    }
  };

  // Add new item to dynamic arrays
  const handleAddItem = (section, template) => {
    setFormData({
      ...formData,
      [section]: [...formData[section], { ...template }]
    });
  };

  // Remove item from dynamic arrays
  const handleRemoveItem = (section, index) => {
    const updatedList = formData[section].filter((_, i) => i !== index);
    setFormData({ ...formData, [section]: updatedList });
  };

  // AI Optimization trigger
  const handleAIOptimize = async (section, index = null, fieldName = null) => {
    const loaderId = index !== null ? `${section}-${index}` : section;
    setLoadingSection(loaderId);

    try {
      let rawContent = '';
      let context = aiContexts[loaderId] || '';

      if (section === 'summary') {
        rawContent = formData.summary.text;
      } else if (section === 'experience') {
        rawContent = formData.experience[index].description;
      } else if (section === 'project' || section === 'projects') {
        rawContent = formData.projects[index].description;
      }

      if (!rawContent || !rawContent.trim()) {
        alert('Please enter some raw details or text first so the AI can optimize it!');
        setLoadingSection(null);
        return;
      }

      const optimized = await optimizeContent({
        field: formData.targetField,
        section: section === 'projects' ? 'project' : section,
        content: rawContent,
        context: context,
        apiKey: securitySettings.useCustomKey ? securitySettings.apiKey : ''
      });

      if (section === 'summary') {
        handleChange('summary', 'text', optimized);
      } else if (section === 'experience') {
        handleChange('experience', 'description', optimized, index);
      } else if (section === 'projects') {
        handleChange('projects', 'description', optimized, index);
      }

      // Clear the custom context after optimization
      setAiContexts({ ...aiContexts, [loaderId]: '' });
    } catch (err) {
      console.error(err);
      alert(`Optimization failed: ${err.message}. Make sure your proxy backend is running or your API Key is correct.`);
    } finally {
      setLoadingSection(null);
    }
  };

  return (
    <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* Security & System Info Toggles */}
      <div className="settings-panel">
        <h3 style={{ margin: '0 0 0.5rem 0', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.95rem', color: 'var(--accent-primary)' }}>
          <Shield size={16} /> Security & AI Engine Settings
        </h3>
        
        <div className="settings-toggle">
          <label htmlFor="save-draft-toggle" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '0.1rem' }}>
            <span>Auto-Save Draft locally</span>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Saves text to local browser memory only.</span>
          </label>
          <label className="switch">
            <input 
              id="save-draft-toggle"
              type="checkbox" 
              checked={securitySettings.saveDraft}
              onChange={(e) => setSecuritySettings({ ...securitySettings, saveDraft: e.target.checked })}
            />
            <span className="slider"></span>
          </label>
        </div>

        <div className="settings-toggle" style={{ marginTop: '0.5rem' }}>
          <label htmlFor="custom-key-toggle" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '0.1rem' }}>
            <span>Direct Client Mode (Gemini API Key)</span>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Bypasses server; key is kept in your browser.</span>
          </label>
          <label className="switch">
            <input 
              id="custom-key-toggle"
              type="checkbox" 
              checked={securitySettings.useCustomKey}
              onChange={(e) => setSecuritySettings({ ...securitySettings, useCustomKey: e.target.checked })}
            />
            <span className="slider"></span>
          </label>
        </div>

        {securitySettings.useCustomKey && (
          <div className="form-group" style={{ marginTop: '0.5rem' }}>
            <label htmlFor="api-key-input" style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><Key size={14} /> Paste Gemini API Key</label>
            <input 
              id="api-key-input"
              type="password" 
              placeholder="AIzaSy..." 
              value={securitySettings.apiKey}
              onChange={(e) => setSecuritySettings({ ...securitySettings, apiKey: e.target.value })}
              style={{ padding: '0.5rem 0.75rem', fontSize: '0.85rem' }}
            />
          </div>
        )}
      </div>

      {/* Steps Navigation Header */}
      <div className="wizard-steps">
        {steps.map((step) => {
          const StepIcon = step.icon;
          const isActive = activeStep === step.id;
          const isCompleted = activeStep > step.id;
          return (
            <button
              key={step.id}
              className={`wizard-step-node ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}
              onClick={() => setActiveStep(step.id)}
              title={step.label}
            >
              {step.id}
            </button>
          );
        })}
      </div>

      {/* Step Header */}
      <div>
        <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: '1.25rem', margin: '0 0 0.25rem 0' }}>
          {React.createElement(steps[activeStep - 1].icon, { size: 20, className: 'pulse', style: { color: 'var(--accent-primary)' } })}
          {steps[activeStep - 1].label}
        </h2>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
          {activeStep === 1 && "Select your target career domain and supply basic profile info."}
          {activeStep === 2 && "Draft a summary. The AI will refine it for impact."}
          {activeStep === 3 && "Add your university, degrees, and academic accolades."}
          {activeStep === 4 && "Document your jobs/internships. Use AI to craft high-impact ATS bullet points."}
          {activeStep === 5 && "Add key software or analytical projects. Optimize descriptions with AI."}
          {activeStep === 6 && "Categorize and list your technical and soft skills."}
        </p>
      </div>

      <hr style={{ border: 'none', height: '1px', background: 'var(--border-color)', margin: '0.5rem 0' }} />

      {/* Step Contents */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', textAlign: 'left' }}>
        
        {/* STEP 1: Profile & Target Field */}
        {activeStep === 1 && (
          <>
            <div className="form-group">
              <label htmlFor="target-field-select">Target Industry/Domain</label>
              <select 
                id="target-field-select"
                value={formData.targetField} 
                onChange={(e) => setFormData({ ...formData, targetField: e.target.value })}
              >
                {fieldsOfStudy.map(f => (
                  <option key={f.value} value={f.value}>{f.label}</option>
                ))}
              </select>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="fullname-input">Full Name</label>
                <input 
                  id="fullname-input"
                  type="text" 
                  value={formData.personal.fullName} 
                  onChange={(e) => handleChange('personal', 'fullName', e.target.value)}
                  placeholder="John Doe"
                />
              </div>
              <div className="form-group">
                <label htmlFor="subtitle-input">Professional Subtitle</label>
                <input 
                  id="subtitle-input"
                  type="text" 
                  value={formData.personal.title} 
                  onChange={(e) => handleChange('personal', 'title', e.target.value)}
                  placeholder="e.g. Computer Science Student"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="email-input">Email Address</label>
                <input 
                  id="email-input"
                  type="email" 
                  value={formData.personal.email} 
                  onChange={(e) => handleChange('personal', 'email', e.target.value)}
                  placeholder="john.doe@university.edu"
                />
              </div>
              <div className="form-group">
                <label htmlFor="phone-input">Phone Number</label>
                <input 
                  id="phone-input"
                  type="tel" 
                  value={formData.personal.phone} 
                  onChange={(e) => handleChange('personal', 'phone', e.target.value)}
                  placeholder="+1 (555) 019-2834"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="linkedin-input">LinkedIn Profile URL</label>
                <input 
                  id="linkedin-input"
                  type="url" 
                  value={formData.personal.linkedin} 
                  onChange={(e) => handleChange('personal', 'linkedin', e.target.value)}
                  placeholder="linkedin.com/in/johndoe"
                />
              </div>
              <div className="form-group">
                <label htmlFor="github-input">GitHub / Portfolio URL</label>
                <input 
                  id="github-input"
                  type="url" 
                  value={formData.personal.github} 
                  onChange={(e) => handleChange('personal', 'github', e.target.value)}
                  placeholder="github.com/johndoe"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="location-input">Location</label>
              <input 
                id="location-input"
                type="text" 
                value={formData.personal.location} 
                onChange={(e) => handleChange('personal', 'location', e.target.value)}
                placeholder="New York, NY"
              />
            </div>
          </>
        )}

        {/* STEP 2: Summary */}
        {activeStep === 2 && (
          <div className="form-group">
            <label htmlFor="summary-textarea">Professional Summary / Objective</label>
            <textarea 
              id="summary-textarea"
              rows={6}
              value={formData.summary.text}
              onChange={(e) => handleChange('summary', 'text', e.target.value)}
              placeholder="Provide a brief outline of your academic status, target goals, and key capabilities..."
            />
            
            <div className="ai-helper-box">
              <div className="ai-helper-header">
                <span>AI SUITE ENGINE</span>
                <Sparkles size={14} />
              </div>
              <p style={{ fontStyle: 'italic', fontSize: '0.75rem', color: 'var(--text-secondary)', margin: 0 }}>
                Enter your draft summary above. The AI will enhance it to align with <strong>{formData.targetField}</strong>.
              </p>
              <button 
                className="btn btn-ai"
                onClick={() => handleAIOptimize('summary')}
                disabled={loadingSection === 'summary' || !formData.summary.text}
              >
                {loadingSection === 'summary' ? 'Refining Summary...' : 'Auto-Optimize Summary with AI'}
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Education */}
        {activeStep === 3 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {formData.education.map((edu, index) => (
              <div key={index} className="glass-panel" style={{ padding: '1rem', borderStyle: 'dashed' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                  <h4 style={{ margin: 0, fontSize: '0.9rem', color: 'var(--accent-primary)' }}>Education Institution #{index + 1}</h4>
                  <button 
                    className="btn" 
                    style={{ padding: '0.25rem 0.5rem', background: 'transparent', color: '#ef4444' }}
                    onClick={() => handleRemoveItem('education', index)}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor={`school-${index}`}>School / University</label>
                    <input 
                      id={`school-${index}`}
                      type="text" 
                      value={edu.school} 
                      onChange={(e) => handleChange('education', 'school', e.target.value, index)}
                      placeholder="e.g. Boston University"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor={`degree-${index}`}>Degree / Major</label>
                    <input 
                      id={`degree-${index}`}
                      type="text" 
                      value={edu.degree} 
                      onChange={(e) => handleChange('education', 'degree', e.target.value, index)}
                      placeholder="e.g. B.S. Computer Science"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor={`dates-${index}`}>Date Range / Graduation</label>
                    <input 
                      id={`dates-${index}`}
                      type="text" 
                      value={edu.dates} 
                      onChange={(e) => handleChange('education', 'dates', e.target.value, index)}
                      placeholder="e.g. Sept 2023 - May 2027"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor={`gpa-${index}`}>GPA / Honors</label>
                    <input 
                      id={`gpa-${index}`}
                      type="text" 
                      value={edu.gpa} 
                      onChange={(e) => handleChange('education', 'gpa', e.target.value, index)}
                      placeholder="e.g. 3.8 / 4.0 or Dean's List"
                    />
                  </div>
                </div>
              </div>
            ))}

            <button 
              className="btn btn-secondary"
              onClick={() => handleAddItem('education', { school: '', degree: '', dates: '', gpa: '' })}
            >
              <Plus size={16} /> Add Education
            </button>
          </div>
        )}

        {/* STEP 4: Experience */}
        {activeStep === 4 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {formData.experience.map((exp, index) => (
              <div key={index} className="glass-panel" style={{ padding: '1rem', borderStyle: 'dashed' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                  <h4 style={{ margin: 0, fontSize: '0.9rem', color: 'var(--accent-primary)' }}>Work Experience #{index + 1}</h4>
                  <button 
                    className="btn" 
                    style={{ padding: '0.25rem 0.5rem', background: 'transparent', color: '#ef4444' }}
                    onClick={() => handleRemoveItem('experience', index)}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor={`job-role-${index}`}>Role / Job Title</label>
                    <input 
                      id={`job-role-${index}`}
                      type="text" 
                      value={exp.role} 
                      onChange={(e) => handleChange('experience', 'role', e.target.value, index)}
                      placeholder="e.g. Software Engineering Intern"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor={`company-${index}`}>Company / Employer</label>
                    <input 
                      id={`company-${index}`}
                      type="text" 
                      value={exp.company} 
                      onChange={(e) => handleChange('experience', 'company', e.target.value, index)}
                      placeholder="e.g. Acme Corporation"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor={`exp-dates-${index}`}>Date Range</label>
                    <input 
                      id={`exp-dates-${index}`}
                      type="text" 
                      value={exp.dates} 
                      onChange={(e) => handleChange('experience', 'dates', e.target.value, index)}
                      placeholder="e.g. June 2025 - August 2025"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor={`exp-location-${index}`}>Location</label>
                    <input 
                      id={`exp-location-${index}`}
                      type="text" 
                      value={exp.location} 
                      onChange={(e) => handleChange('experience', 'location', e.target.value, index)}
                      placeholder="e.g. San Francisco, CA (or Remote)"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor={`exp-desc-${index}`}>Responsibilities / Bullet Points</label>
                  <textarea 
                    id={`exp-desc-${index}`}
                    rows={4} 
                    value={exp.description} 
                    onChange={(e) => handleChange('experience', 'description', e.target.value, index)}
                    placeholder="Enter raw points (e.g. I helped build the login screen. It used react and node. It made things 20% faster.)"
                  />
                  
                  {/* AI optimization block */}
                  <div className="ai-helper-box">
                    <div className="ai-helper-header">
                      <span>AI ASSISTANT</span>
                      <Sparkles size={14} />
                    </div>
                    <div className="form-group" style={{ margin: 0 }}>
                      <label htmlFor={`exp-context-${index}`} style={{ fontSize: '0.75rem' }}>Core Technologies / Impact Metrics to Highlight</label>
                      <input 
                        id={`exp-context-${index}`}
                        type="text"
                        placeholder="e.g. React, TypeScript, JWT, OAuth, improved speed"
                        value={aiContexts[`experience-${index}`] || ''}
                        onChange={(e) => setAiContexts({ ...aiContexts, [`experience-${index}`]: e.target.value })}
                        style={{ padding: '0.4rem', fontSize: '0.8rem' }}
                      />
                    </div>
                    <button 
                      className="btn btn-ai"
                      onClick={() => handleAIOptimize('experience', index)}
                      disabled={loadingSection === `experience-${index}` || !exp.description}
                    >
                      {loadingSection === `experience-${index}` ? 'Optimizing Bullets...' : 'Enhance with Action Verbs & Metrics'}
                    </button>
                  </div>
                </div>
              </div>
            ))}

            <button 
              className="btn btn-secondary"
              onClick={() => handleAddItem('experience', { role: '', company: '', dates: '', location: '', description: '' })}
            >
              <Plus size={16} /> Add Work Experience
            </button>
          </div>
        )}

        {/* STEP 5: Projects */}
        {activeStep === 5 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {formData.projects.map((proj, index) => (
              <div key={index} className="glass-panel" style={{ padding: '1rem', borderStyle: 'dashed' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                  <h4 style={{ margin: 0, fontSize: '0.9rem', color: 'var(--accent-primary)' }}>Project #{index + 1}</h4>
                  <button 
                    className="btn" 
                    style={{ padding: '0.25rem 0.5rem', background: 'transparent', color: '#ef4444' }}
                    onClick={() => handleRemoveItem('projects', index)}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor={`proj-title-${index}`}>Project Name</label>
                    <input 
                      id={`proj-title-${index}`}
                      type="text" 
                      value={proj.title} 
                      onChange={(e) => handleChange('projects', 'title', e.target.value, index)}
                      placeholder="e.g. Chat App or Stock Analyzer"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor={`proj-stack-${index}`}>Tech Stack / Skills Used</label>
                    <input 
                      id={`proj-stack-${index}`}
                      type="text" 
                      value={proj.technologies} 
                      onChange={(e) => handleChange('projects', 'technologies', e.target.value, index)}
                      placeholder="e.g. Python, PyTorch, React, WebSockets"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor={`proj-desc-${index}`}>Project Details / Achievements</label>
                  <textarea 
                    id={`proj-desc-${index}`}
                    rows={4} 
                    value={proj.description} 
                    onChange={(e) => handleChange('projects', 'description', e.target.value, index)}
                    placeholder="Enter what you built, how you built it, and the results..."
                  />

                  {/* AI optimization block */}
                  <div className="ai-helper-box">
                    <div className="ai-helper-header">
                      <span>AI ASSISTANT</span>
                      <Sparkles size={14} />
                    </div>
                    <button 
                      className="btn btn-ai"
                      onClick={() => handleAIOptimize('projects', index)}
                      disabled={loadingSection === `projects-${index}` || !proj.description}
                    >
                      {loadingSection === `projects-${index}` ? 'Optimizing Project...' : 'Enhance Project Description'}
                    </button>
                  </div>
                </div>
              </div>
            ))}

            <button 
              className="btn btn-secondary"
              onClick={() => handleAddItem('projects', { title: '', technologies: '', description: '' })}
            >
              <Plus size={16} /> Add Project
            </button>
          </div>
        )}

        {/* STEP 6: Skills */}
        {activeStep === 6 && (
          <>
            <div className="form-group">
              <label htmlFor={`skills-tech`}>Technical / Professional Skills</label>
              <input 
                id={`skills-tech`}
                type="text" 
                value={formData.skills.technical} 
                onChange={(e) => handleChange('skills', 'technical', e.target.value)}
                placeholder="e.g. JavaScript, React, Python, SQL, Git, AWS (comma separated)"
              />
            </div>

            <div className="form-group">
              <label htmlFor={`skills-soft`}>Soft Skills / Domain Strengths</label>
              <input 
                id={`skills-soft`}
                type="text" 
                value={formData.skills.soft} 
                onChange={(e) => handleChange('skills', 'soft', e.target.value)}
                placeholder="e.g. Agile Methodologies, Public Speaking, Technical Writing (comma separated)"
              />
            </div>

            <div className="form-group">
              <label htmlFor={`skills-cert`}>Certifications & Awards</label>
              <input 
                id={`skills-cert`}
                type="text" 
                value={formData.skills.certifications} 
                onChange={(e) => handleChange('skills', 'certifications', e.target.value)}
                placeholder="e.g. AWS Cloud Practitioner, Dean's List (comma separated)"
              />
            </div>
          </>
        )}

      </div>

      <hr style={{ border: 'none', height: '1px', background: 'var(--border-color)', margin: '0.5rem 0' }} />

      {/* Control Buttons */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 'auto' }}>
        <button 
          className="btn btn-secondary" 
          onClick={() => setActiveStep(Math.max(1, activeStep - 1))}
          disabled={activeStep === 1}
        >
          Previous
        </button>

        {activeStep < 6 ? (
          <button 
            className="btn btn-primary" 
            onClick={() => setActiveStep(Math.min(6, activeStep + 1))}
          >
            Next Step
          </button>
        ) : (
          <button 
            className="btn btn-primary" 
            style={{ background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)', boxShadow: '0 4px 14px rgba(16, 185, 129, 0.4)' }}
            onClick={() => window.print()}
          >
            Download PDF / Print
          </button>
        )}
      </div>

    </div>
  );
}

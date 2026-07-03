import React from 'react';
import { Mail, Phone, Globe, MapPin, Printer } from 'lucide-react';

const LinkedInIcon = ({ size = 12, style, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={style}
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const GitHubIcon = ({ size = 12, style, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={style}
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export default function ResumePreview({ formData, template, setTemplate }) {
  const { personal, targetField, summary, education, experience, projects, skills } = formData;

  // Helper to split text into list items (handling hyphens, bullets, newlines)
  const renderBullets = (text) => {
    if (!text) return [];
    return text
      .split('\n')
      .map(line => line.trim())
      .filter(line => line.length > 0)
      .map(line => {
        // Remove leading bullet characters or hyphens
        return line.replace(/^[\s•\-\*]+/, '');
      });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', width: '100%', alignItems: 'center' }}>
      
      {/* Template Selector & Print Button Header */}
      <div className="glass-panel no-print" style={{ width: '100%', maxW: '210mm', padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Template:</span>
            <button 
              className={`btn ${template === 'tech' ? 'btn-primary' : 'btn-secondary'}`}
              style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}
              onClick={() => setTemplate('tech')}
            >
              ATS Tech Modern
            </button>
            <button 
              className={`btn ${template === 'elegant' ? 'btn-primary' : 'btn-secondary'}`}
              style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}
              onClick={() => setTemplate('elegant')}
            >
              Academic Elegant
            </button>
          </div>
        </div>

        <button 
          className="btn btn-primary"
          style={{ padding: '0.4rem 0.9rem', fontSize: '0.8rem', background: 'var(--gradient-main)' }}
          onClick={() => window.print()}
        >
          <Printer size={14} /> Print / Export PDF
        </button>
      </div>

      {/* Realistic Print Notification Banner */}
      <div className="no-print" style={{ width: '100%', maxW: '210mm', padding: '0.75rem 1rem', background: 'rgba(59, 130, 246, 0.1)', border: '1px solid rgba(59, 130, 246, 0.2)', borderRadius: '8px', fontSize: '0.8rem', color: '#60a5fa', textAlign: 'left' }}>
        <strong>💡 Pro Tip:</strong> To save as a PDF, click "Print / Export PDF" above or press <strong>Ctrl + P</strong>. In the print dialog, select <strong>Save as PDF</strong>, enable <strong>Background graphics</strong>, and set margins to <strong>Default</strong> or <strong>None</strong> for a perfect output.
      </div>

      {/* A4 CV Canvas Sheet (Strictly Professional Black Accent) */}
      <div id="cv-print-area" className={`cv-paper template-${template}`}>
        
        {/* CV HEADER */}
        <div className="cv-header">
          <h1 className="cv-name">{personal.fullName || 'YOUR NAME'}</h1>
          <div className="cv-title">{personal.title || 'YOUR CAREER TITLE / FIELD'}</div>
          
          <div className="cv-contacts">
            {personal.email && (
              <span className="cv-contact-item">
                <Mail size={11} /> {personal.email}
              </span>
            )}
            {personal.phone && (
              <>
                <span className="cv-contact-dot">•</span>
                <span className="cv-contact-item">
                  <Phone size={11} /> {personal.phone}
                </span>
              </>
            )}
            {personal.location && (
              <>
                <span className="cv-contact-dot">•</span>
                <span className="cv-contact-item">
                  <MapPin size={11} /> {personal.location}
                </span>
              </>
            )}
            {personal.linkedin && (
              <>
                <span className="cv-contact-dot">•</span>
                <span className="cv-contact-item">
                  <LinkedInIcon size={11} /> {personal.linkedin}
                </span>
              </>
            )}
            {personal.github && (
              <>
                <span className="cv-contact-dot">•</span>
                <span className="cv-contact-item">
                  <GitHubIcon size={11} /> {personal.github}
                </span>
              </>
            )}
          </div>
        </div>

        {/* SUMMARY SECTION */}
        {summary.text && (
          <div className="cv-section">
            <h2 className="cv-section-title">Professional Summary</h2>
            <p style={{ margin: 0, color: '#334155', fontSize: '9pt', lineHeight: 1.4 }}>{summary.text}</p>
          </div>
        )}

        {/* EDUCATION SECTION */}
        {education && education.length > 0 && education.some(edu => edu.school || edu.degree) && (
          <div className="cv-section">
            <h2 className="cv-section-title">Education</h2>
            {education.map((edu, index) => {
              if (!edu.school && !edu.degree) return null;
              return (
                <div key={index} className="cv-experience-item" style={{ marginBottom: index === education.length - 1 ? 0 : '0.4rem' }}>
                  <div className="cv-item-header">
                    <span style={{ fontWeight: 700 }}>{edu.school || 'University Name'}</span>
                    <span style={{ fontWeight: 500 }}>{edu.dates || 'Graduation Date'}</span>
                  </div>
                  <div className="cv-item-subheader">
                    <span>{edu.degree || 'Degree & Major'}</span>
                    <span>{edu.gpa ? `GPA: ${edu.gpa}` : ''}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* EXPERIENCE SECTION */}
        {experience && experience.length > 0 && experience.some(exp => exp.role || exp.company) && (
          <div className="cv-section">
            <h2 className="cv-section-title">Professional Experience</h2>
            {experience.map((exp, index) => {
              if (!exp.role && !exp.company) return null;
              const bullets = renderBullets(exp.description);
              return (
                <div key={index} className="cv-experience-item" style={{ marginBottom: index === experience.length - 1 ? 0 : '0.5rem' }}>
                  <div className="cv-item-header">
                    <span style={{ fontWeight: 700 }}>{exp.role || 'Job Title'}</span>
                    <span style={{ fontWeight: 500 }}>{exp.dates || 'Dates of Employment'}</span>
                  </div>
                  <div className="cv-item-subheader">
                    <span>{exp.company || 'Company Name'}{exp.location ? `, ${exp.location}` : ''}</span>
                  </div>
                  {bullets.length > 0 && (
                    <ul className="cv-bullets" style={{ marginTop: '0.15rem' }}>
                      {bullets.map((bullet, bIdx) => (
                        <li key={bIdx} style={{ fontSize: '9pt', lineHeight: 1.35 }}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* PROJECTS SECTION */}
        {projects && projects.length > 0 && projects.some(proj => proj.title) && (
          <div className="cv-section">
            <h2 className="cv-section-title">Academic & Personal Projects</h2>
            {projects.map((proj, index) => {
              if (!proj.title) return null;
              const bullets = renderBullets(proj.description);
              return (
                <div key={index} className="cv-project-item" style={{ marginBottom: index === projects.length - 1 ? 0 : '0.5rem' }}>
                  <div className="cv-item-header">
                    <span>
                      <span style={{ fontWeight: 700 }}>{proj.title}</span>
                      {proj.technologies && (
                        <span style={{ fontStyle: 'italic', fontWeight: 400, color: '#475569', fontSize: '8.5pt' }}>
                          {' '}— {proj.technologies}
                        </span>
                      )}
                    </span>
                  </div>
                  {bullets.length > 0 && (
                    <ul className="cv-bullets" style={{ marginTop: '0.15rem' }}>
                      {bullets.map((bullet, bIdx) => (
                        <li key={bIdx} style={{ fontSize: '9pt', lineHeight: 1.35 }}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* SKILLS SECTION */}
        {((skills && (skills.technical || skills.soft || skills.certifications))) && (
          <div className="cv-section">
            <h2 className="cv-section-title">Skills & Certifications</h2>
            
            {skills.technical && (
              <div style={{ marginBottom: '0.25rem', display: 'flex', gap: '0.5rem', alignItems: 'baseline' }}>
                <span style={{ fontSize: '9pt', fontWeight: 700, color: '#0f172a', minWidth: '110px', display: 'inline-block' }}>Technical Skills:</span>
                <span style={{ fontSize: '9pt', color: '#334155', lineHeight: 1.35 }}>
                  {skills.technical.split(',').map(s => s.trim()).filter(Boolean).join(', ')}
                </span>
              </div>
            )}

            {skills.soft && (
              <div style={{ marginBottom: '0.25rem', display: 'flex', gap: '0.5rem', alignItems: 'baseline' }}>
                <span style={{ fontSize: '9pt', fontWeight: 700, color: '#0f172a', minWidth: '110px', display: 'inline-block' }}>Soft Skills:</span>
                <span style={{ fontSize: '9pt', color: '#334155', lineHeight: 1.35 }}>
                  {skills.soft.split(',').map(s => s.trim()).filter(Boolean).join(', ')}
                </span>
              </div>
            )}

            {skills.certifications && (
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'baseline' }}>
                <span style={{ fontSize: '9pt', fontWeight: 700, color: '#0f172a', minWidth: '110px', display: 'inline-block' }}>Certifications:</span>
                <span style={{ fontSize: '9pt', color: '#334155', lineHeight: 1.35 }}>
                  {skills.certifications.split(',').map(s => s.trim()).filter(Boolean).join(', ')}
                </span>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}

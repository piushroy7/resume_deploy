import { Mail, Phone, MapPin, Link, Code2, Globe } from 'lucide-react';
import './ResumePaper.css';

function ContactItem({ icon: Icon, value, href }) {
  if (!value) return null;
  const content = (
    <>
      <Icon size={11.5} strokeWidth={2} />
      <span>{value}</span>
    </>
  );
  return (
    <span className="rp-contact-item">
      {href ? (
        <a href={href} target="_blank" rel="noreferrer">{content}</a>
      ) : (
        content
      )}
    </span>
  );
}

export default function ResumePaper({ resume }) {
  const { contact, summary, skillGroups, experience, projects, education, certifications } = resume;

  const hasExperience = experience?.some((e) => e.company || e.role || e.bullets?.some(Boolean));
  const hasProjects = projects?.some((p) => p.name || p.bullets?.some(Boolean));
  const hasEducation = education?.some((e) => e.school || e.degree);
  const hasSkills = skillGroups?.some((g) => g.items?.length);
  const hasCerts = certifications?.length > 0;

  return (
    <div className="rp" id="resume-print-area">
      <header className="rp-header">
        <h1 className="rp-name">{contact.fullName || 'Your Name'}</h1>
        {contact.title && <p className="rp-title">{contact.title}</p>}
        <div className="rp-contact-row">
          <ContactItem icon={Mail} value={contact.email} href={contact.email ? `mailto:${contact.email}` : undefined} />
          <ContactItem icon={Phone} value={contact.phone} />
          <ContactItem icon={MapPin} value={contact.location} />
          <ContactItem icon={Link} value={contact.linkedin} href={contact.linkedin ? `https://${contact.linkedin.replace(/^https?:\/\//, '')}` : undefined} />
          <ContactItem icon={Code2} value={contact.github} href={contact.github ? `https://${contact.github.replace(/^https?:\/\//, '')}` : undefined} />
          <ContactItem icon={Globe} value={contact.website} href={contact.website ? `https://${contact.website.replace(/^https?:\/\//, '')}` : undefined} />
        </div>
      </header>

      {summary && (
        <section className="rp-section">
          <h2 className="rp-section-title">Summary</h2>
          <p className="rp-summary">{summary}</p>
        </section>
      )}

      {hasSkills && (
        <section className="rp-section">
          <h2 className="rp-section-title">Skills</h2>
          <div className="rp-skills">
            {skillGroups.filter((g) => g.items?.length).map((g) => (
              <div key={g.id} className="rp-skill-row">
                <span className="rp-skill-name">{g.name}:</span>
                <span className="rp-skill-items">{g.items.join(', ')}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {hasExperience && (
        <section className="rp-section">
          <h2 className="rp-section-title">Experience</h2>
          {experience.filter((e) => e.company || e.role || e.bullets?.some(Boolean)).map((exp) => (
            <div key={exp.id} className="rp-entry">
              <div className="rp-entry-head">
                <div className="rp-entry-head-left">
                  <span className="rp-entry-title">{exp.role || 'Role title'}</span>
                  {exp.company && <span className="rp-entry-org"> · {exp.company}</span>}
                </div>
                <span className="rp-entry-date">
                  {exp.startDate}{(exp.startDate || exp.endDate) && ' — '}{exp.current ? 'Present' : exp.endDate}
                </span>
              </div>
              {exp.location && <div className="rp-entry-location">{exp.location}</div>}
              {exp.bullets?.some(Boolean) && (
                <ul className="rp-bullets">
                  {exp.bullets.filter(Boolean).map((b, i) => <li key={i}>{b}</li>)}
                </ul>
              )}
            </div>
          ))}
        </section>
      )}

      {hasProjects && (
        <section className="rp-section">
          <h2 className="rp-section-title">Projects</h2>
          {projects.filter((p) => p.name || p.bullets?.some(Boolean)).map((proj) => (
            <div key={proj.id} className="rp-entry">
              <div className="rp-entry-head">
                <div className="rp-entry-head-left">
                  <span className="rp-entry-title">{proj.name || 'Project name'}</span>
                  {proj.stack && <span className="rp-entry-org"> · {proj.stack}</span>}
                </div>
                {proj.link && <span className="rp-entry-date">{proj.link}</span>}
              </div>
              {proj.bullets?.some(Boolean) && (
                <ul className="rp-bullets">
                  {proj.bullets.filter(Boolean).map((b, i) => <li key={i}>{b}</li>)}
                </ul>
              )}
            </div>
          ))}
        </section>
      )}

      {hasEducation && (
        <section className="rp-section">
          <h2 className="rp-section-title">Education</h2>
          {education.filter((e) => e.school || e.degree).map((edu) => (
            <div key={edu.id} className="rp-entry rp-entry--compact">
              <div className="rp-entry-head">
                <div className="rp-entry-head-left">
                  <span className="rp-entry-title">{edu.degree || 'Degree'}</span>
                  {edu.school && <span className="rp-entry-org"> · {edu.school}</span>}
                </div>
                <span className="rp-entry-date">
                  {edu.startDate}{(edu.startDate || edu.endDate) && ' — '}{edu.endDate}
                </span>
              </div>
              {edu.location && <div className="rp-entry-location">{edu.location}</div>}
            </div>
          ))}
        </section>
      )}

      {hasCerts && (
        <section className="rp-section">
          <h2 className="rp-section-title">Certifications</h2>
          <ul className="rp-cert-list">
            {certifications.map((c) => (
              <li key={c.id}>
                <span className="rp-entry-title">{c.name}</span>
                {c.issuer && <span className="rp-entry-org"> · {c.issuer}</span>}
                {c.date && <span className="rp-entry-date rp-cert-date">{c.date}</span>}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

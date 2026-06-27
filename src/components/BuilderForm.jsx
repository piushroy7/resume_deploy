import { User, FileText, Wrench, Briefcase, FolderGit2, GraduationCap, Award } from 'lucide-react';
import { Field, TextInput, TextArea, Checkbox } from './fields';
import { PanelSection, EntryCard, AddButton, Row } from './editorShell';
import SkillsEditor from './SkillsEditor';
import BulletEditor from './BulletEditor';
import { uid } from '../data/resumeModel';

export default function BuilderForm({ resume, setResume }) {
  function patch(field, value) {
    setResume((prev) => ({ ...prev, [field]: value }));
  }

  function patchContact(field, value) {
    setResume((prev) => ({ ...prev, contact: { ...prev.contact, [field]: value } }));
  }

  // --- Experience ---
  function updateExperience(idx, updated) {
    const next = [...resume.experience];
    next[idx] = updated;
    patch('experience', next);
  }
  function addExperience() {
    patch('experience', [
      ...resume.experience,
      { id: uid('exp'), company: '', role: '', location: '', startDate: '', endDate: '', current: false, bullets: [''] },
    ]);
  }
  function removeExperience(idx) {
    patch('experience', resume.experience.filter((_, i) => i !== idx));
  }

  // --- Projects ---
  function updateProject(idx, updated) {
    const next = [...resume.projects];
    next[idx] = updated;
    patch('projects', next);
  }
  function addProject() {
    patch('projects', [...resume.projects, { id: uid('proj'), name: '', link: '', stack: '', bullets: [''] }]);
  }
  function removeProject(idx) {
    patch('projects', resume.projects.filter((_, i) => i !== idx));
  }

  // --- Education ---
  function updateEducation(idx, updated) {
    const next = [...resume.education];
    next[idx] = updated;
    patch('education', next);
  }
  function addEducation() {
    patch('education', [...resume.education, { id: uid('edu'), school: '', degree: '', location: '', startDate: '', endDate: '' }]);
  }
  function removeEducation(idx) {
    patch('education', resume.education.filter((_, i) => i !== idx));
  }

  // --- Certifications ---
  function updateCert(idx, updated) {
    const next = [...resume.certifications];
    next[idx] = updated;
    patch('certifications', next);
  }
  function addCert() {
    patch('certifications', [...resume.certifications, { id: uid('cert'), name: '', issuer: '', date: '' }]);
  }
  function removeCert(idx) {
    patch('certifications', resume.certifications.filter((_, i) => i !== idx));
  }

  return (
    <div className="builder-form">
      <PanelSection icon={User} title="Contact" description="How employers reach you. Keep it accurate — this is parsed first by ATS systems.">
        <Row cols={2}>
          <Field label="Full name">
            <TextInput value={resume.contact.fullName} onChange={(v) => patchContact('fullName', v)} placeholder="Jordan Patel" />
          </Field>
          <Field label="Target title">
            <TextInput value={resume.contact.title} onChange={(v) => patchContact('title', v)} placeholder="Frontend Developer" />
          </Field>
        </Row>
        <Row cols={2}>
          <Field label="Email">
            <TextInput type="email" value={resume.contact.email} onChange={(v) => patchContact('email', v)} placeholder="jordan@email.com" />
          </Field>
          <Field label="Phone">
            <TextInput value={resume.contact.phone} onChange={(v) => patchContact('phone', v)} placeholder="+1 (555) 012-3456" />
          </Field>
        </Row>
        <Row cols={2}>
          <Field label="Location">
            <TextInput value={resume.contact.location} onChange={(v) => patchContact('location', v)} placeholder="Austin, TX" />
          </Field>
          <Field label="Website / Portfolio">
            <TextInput value={resume.contact.website} onChange={(v) => patchContact('website', v)} placeholder="jordanpatel.dev" />
          </Field>
        </Row>
        <Row cols={2}>
          <Field label="LinkedIn">
            <TextInput value={resume.contact.linkedin} onChange={(v) => patchContact('linkedin', v)} placeholder="linkedin.com/in/jordanpatel" />
          </Field>
          <Field label="GitHub">
            <TextInput value={resume.contact.github} onChange={(v) => patchContact('github', v)} placeholder="github.com/jordanpatel" />
          </Field>
        </Row>
      </PanelSection>

      <PanelSection icon={FileText} title="Summary" description="2–3 sentences. Lead with your title, years of experience, and your strongest skill area.">
        <TextArea
          value={resume.summary}
          onChange={(v) => patch('summary', v)}
          rows={4}
          placeholder="Frontend Developer with 4+ years building accessible, high-performance web applications using React and TypeScript."
        />
      </PanelSection>

      <PanelSection icon={Wrench} title="Skills" description="Group related skills. Most ATS systems and recruiters scan this section first for keyword matches.">
        <SkillsEditor skillGroups={resume.skillGroups} onChange={(v) => patch('skillGroups', v)} />
      </PanelSection>

      <PanelSection icon={Briefcase} title="Experience" description="Lead each bullet with an action verb and close with an outcome or metric where you can.">
        {resume.experience.map((exp, idx) => (
          <EntryCard key={exp.id} onRemove={() => removeExperience(idx)} removeLabel="Remove this role">
            <Row cols={2}>
              <Field label="Role / Title">
                <TextInput value={exp.role} onChange={(v) => updateExperience(idx, { ...exp, role: v })} placeholder="Frontend Developer" />
              </Field>
              <Field label="Company">
                <TextInput value={exp.company} onChange={(v) => updateExperience(idx, { ...exp, company: v })} placeholder="Acme Corp" />
              </Field>
            </Row>
            <Row cols={3}>
              <Field label="Start date">
                <TextInput value={exp.startDate} onChange={(v) => updateExperience(idx, { ...exp, startDate: v })} placeholder="Jan 2022" />
              </Field>
              <Field label="End date">
                <TextInput value={exp.endDate} onChange={(v) => updateExperience(idx, { ...exp, endDate: v })} placeholder="Present" />
              </Field>
              <Field label="Location">
                <TextInput value={exp.location} onChange={(v) => updateExperience(idx, { ...exp, location: v })} placeholder="Remote" />
              </Field>
            </Row>
            <Checkbox checked={exp.current} onChange={(v) => updateExperience(idx, { ...exp, current: v })} label="I currently work here" />
            <BulletEditor
              bullets={exp.bullets}
              onChange={(v) => updateExperience(idx, { ...exp, bullets: v })}
              placeholder="Shipped a redesigned checkout flow that reduced cart abandonment by 18%"
            />
          </EntryCard>
        ))}
        <AddButton onClick={addExperience} label="Add work experience" />
      </PanelSection>

      <PanelSection icon={FolderGit2} title="Projects" description="Great for showing depth when work history is short, or to highlight side projects relevant to the role.">
        {resume.projects.map((proj, idx) => (
          <EntryCard key={proj.id} onRemove={() => removeProject(idx)} removeLabel="Remove this project">
            <Row cols={2}>
              <Field label="Project name">
                <TextInput value={proj.name} onChange={(v) => updateProject(idx, { ...proj, name: v })} placeholder="Realtime Order Dashboard" />
              </Field>
              <Field label="Tech stack">
                <TextInput value={proj.stack} onChange={(v) => updateProject(idx, { ...proj, stack: v })} placeholder="React, Node.js, PostgreSQL" />
              </Field>
            </Row>
            <Field label="Link (optional)">
              <TextInput value={proj.link} onChange={(v) => updateProject(idx, { ...proj, link: v })} placeholder="github.com/you/project" />
            </Field>
            <BulletEditor
              bullets={proj.bullets}
              onChange={(v) => updateProject(idx, { ...proj, bullets: v })}
              placeholder="Built a WebSocket-based dashboard tracking 10k+ daily orders in real time"
            />
          </EntryCard>
        ))}
        <AddButton onClick={addProject} label="Add project" />
      </PanelSection>

      <PanelSection icon={GraduationCap} title="Education">
        {resume.education.map((edu, idx) => (
          <EntryCard key={edu.id} onRemove={() => removeEducation(idx)} removeLabel="Remove this entry">
            <Row cols={2}>
              <Field label="Degree">
                <TextInput value={edu.degree} onChange={(v) => updateEducation(idx, { ...edu, degree: v })} placeholder="B.S. Computer Science" />
              </Field>
              <Field label="School">
                <TextInput value={edu.school} onChange={(v) => updateEducation(idx, { ...edu, school: v })} placeholder="University of Texas" />
              </Field>
            </Row>
            <Row cols={3}>
              <Field label="Start date">
                <TextInput value={edu.startDate} onChange={(v) => updateEducation(idx, { ...edu, startDate: v })} placeholder="Aug 2018" />
              </Field>
              <Field label="End date">
                <TextInput value={edu.endDate} onChange={(v) => updateEducation(idx, { ...edu, endDate: v })} placeholder="May 2022" />
              </Field>
              <Field label="Location">
                <TextInput value={edu.location} onChange={(v) => updateEducation(idx, { ...edu, location: v })} placeholder="Austin, TX" />
              </Field>
            </Row>
          </EntryCard>
        ))}
        <AddButton onClick={addEducation} label="Add education" />
      </PanelSection>

      <PanelSection icon={Award} title="Certifications" description="Optional. Include only certifications relevant to the target role.">
        {resume.certifications.map((cert, idx) => (
          <EntryCard key={cert.id} onRemove={() => removeCert(idx)} removeLabel="Remove this certification">
            <Row cols={3}>
              <Field label="Certification name">
                <TextInput value={cert.name} onChange={(v) => updateCert(idx, { ...cert, name: v })} placeholder="AWS Certified Developer" />
              </Field>
              <Field label="Issuer">
                <TextInput value={cert.issuer} onChange={(v) => updateCert(idx, { ...cert, issuer: v })} placeholder="Amazon Web Services" />
              </Field>
              <Field label="Date">
                <TextInput value={cert.date} onChange={(v) => updateCert(idx, { ...cert, date: v })} placeholder="2023" />
              </Field>
            </Row>
          </EntryCard>
        ))}
        <AddButton onClick={addCert} label="Add certification" />
      </PanelSection>
    </div>
  );
}

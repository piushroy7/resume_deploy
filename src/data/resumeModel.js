let idCounter = 0;
export function uid(prefix = 'id') {
  idCounter += 1;
  return `${prefix}-${Date.now().toString(36)}-${idCounter}`;
}

export function emptyResume() {
  return {
    roleId: null,
    roleLabel: '',
    contact: {
      fullName: '',
      title: '',
      email: '',
      phone: '',
      location: '',
      linkedin: '',
      github: '',
      website: '',
    },
    summary: '',
    skillGroups: [],
    experience: [],
    projects: [],
    education: [],
    certifications: [],
  };
}

export function seedFromRole(role) {
  const base = emptyResume();
  if (!role) return base;
  return {
    ...base,
    roleId: role.id,
    roleLabel: role.label,
    contact: { ...base.contact, title: role.label },
    summary: role.summary,
    skillGroups: role.skillGroups.map((g) => ({
      id: uid('skillgroup'),
      name: g.name,
      items: [...g.items],
    })),
    experience: [
      {
        id: uid('exp'),
        company: '',
        role: role.label,
        location: '',
        startDate: '',
        endDate: '',
        current: false,
        bullets: ['', ''],
      },
    ],
    projects: [
      {
        id: uid('proj'),
        name: '',
        link: '',
        stack: '',
        bullets: [''],
      },
    ],
    education: [
      {
        id: uid('edu'),
        school: '',
        degree: '',
        location: '',
        startDate: '',
        endDate: '',
      },
    ],
    certifications: [],
  };
}

export const SECTION_DEFS = [
  { key: 'summary', label: 'Summary' },
  { key: 'skills', label: 'Skills' },
  { key: 'experience', label: 'Experience' },
  { key: 'projects', label: 'Projects' },
  { key: 'education', label: 'Education' },
  { key: 'certifications', label: 'Certifications' },
];

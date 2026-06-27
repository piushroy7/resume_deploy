// Role catalog: drives the selection screen and seeds the builder with
// role-appropriate section presets, placeholder copy, and skill groupings.

export const ROLE_GROUPS = [
  {
    id: 'technical',
    dirLabel: '~/roles/technical',
    title: 'Developer & IT roles',
    description: 'Resumes tuned for ATS parsing, with skills and project sections weighted first.',
    roles: [
      {
        id: 'frontend-developer',
        label: 'Frontend Developer',
        tags: ['React', 'TypeScript', 'CSS', 'Accessibility'],
        summary: 'Frontend Developer with experience building responsive, accessible web interfaces using modern JavaScript frameworks.',
        skillGroups: [
          { name: 'Languages', items: ['JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3'] },
          { name: 'Frameworks & Libraries', items: ['React', 'Next.js', 'Redux', 'Tailwind CSS'] },
          { name: 'Tooling', items: ['Vite', 'Webpack', 'Jest', 'Cypress', 'Git'] },
        ],
      },
      {
        id: 'backend-developer',
        label: 'Backend Developer',
        tags: ['APIs', 'Databases', 'Node.js', 'System Design'],
        summary: 'Backend Developer focused on designing scalable APIs, optimizing database performance, and maintaining reliable services.',
        skillGroups: [
          { name: 'Languages', items: ['Java', 'Python', 'Node.js', 'Go'] },
          { name: 'Databases', items: ['PostgreSQL', 'MongoDB', 'Redis'] },
          { name: 'Infrastructure', items: ['Docker', 'REST APIs', 'Kafka', 'Microservices'] },
        ],
      },
      {
        id: 'fullstack-developer',
        label: 'Full Stack Developer',
        tags: ['React', 'Node.js', 'SQL', 'Cloud'],
        summary: 'Full Stack Developer experienced across the entire web stack, from interactive frontends to scalable backend services.',
        skillGroups: [
          { name: 'Frontend', items: ['React', 'JavaScript', 'CSS', 'HTML5'] },
          { name: 'Backend', items: ['Node.js', 'Express', 'Python', 'REST APIs'] },
          { name: 'Databases & Cloud', items: ['PostgreSQL', 'MongoDB', 'AWS', 'Docker'] },
        ],
      },
      {
        id: 'devops-engineer',
        label: 'DevOps Engineer',
        tags: ['CI/CD', 'Kubernetes', 'AWS', 'Automation'],
        summary: 'DevOps Engineer specializing in CI/CD automation, container orchestration, and cloud infrastructure reliability.',
        skillGroups: [
          { name: 'Cloud Platforms', items: ['AWS', 'Azure', 'GCP'] },
          { name: 'Infrastructure', items: ['Kubernetes', 'Docker', 'Terraform', 'Ansible'] },
          { name: 'CI/CD & Monitoring', items: ['Jenkins', 'GitHub Actions', 'Prometheus', 'Grafana'] },
        ],
      },
      {
        id: 'data-scientist',
        label: 'Data Scientist',
        tags: ['Python', 'ML', 'SQL', 'Statistics'],
        summary: 'Data Scientist with a track record of turning raw data into actionable insight using statistical modeling and machine learning.',
        skillGroups: [
          { name: 'Languages & Libraries', items: ['Python', 'R', 'pandas', 'scikit-learn'] },
          { name: 'Machine Learning', items: ['Regression', 'Classification', 'NLP', 'TensorFlow'] },
          { name: 'Data Tools', items: ['SQL', 'Spark', 'Tableau', 'Jupyter'] },
        ],
      },
      {
        id: 'mobile-developer',
        label: 'Mobile App Developer',
        tags: ['iOS', 'Android', 'React Native', 'Swift'],
        summary: 'Mobile Developer building performant, polished native and cross-platform applications for iOS and Android.',
        skillGroups: [
          { name: 'Platforms', items: ['iOS (Swift)', 'Android (Kotlin)', 'React Native'] },
          { name: 'Tooling', items: ['Xcode', 'Android Studio', 'Firebase', 'Fastlane'] },
          { name: 'Practices', items: ['MVVM', 'Unit Testing', 'CI/CD', 'App Store Deployment'] },
        ],
      },
      {
        id: 'qa-engineer',
        label: 'QA / Test Automation Engineer',
        tags: ['Selenium', 'Automation', 'Testing', 'Quality'],
        summary: 'QA Engineer focused on building automated test suites and quality processes that catch regressions before release.',
        skillGroups: [
          { name: 'Automation', items: ['Selenium', 'Cypress', 'Playwright', 'Postman'] },
          { name: 'Languages', items: ['Java', 'Python', 'JavaScript'] },
          { name: 'Process', items: ['Test Planning', 'Regression Testing', 'CI Integration', 'Bug Tracking'] },
        ],
      },
      {
        id: 'cybersecurity-analyst',
        label: 'Cybersecurity Analyst',
        tags: ['Security', 'Networking', 'SIEM', 'Compliance'],
        summary: 'Cybersecurity Analyst experienced in threat detection, vulnerability assessment, and incident response.',
        skillGroups: [
          { name: 'Security Tools', items: ['SIEM', 'Wireshark', 'Nessus', 'Splunk'] },
          { name: 'Practices', items: ['Threat Detection', 'Penetration Testing', 'Incident Response'] },
          { name: 'Compliance', items: ['ISO 27001', 'NIST', 'SOC 2'] },
        ],
      },
      {
        id: 'cloud-architect',
        label: 'Cloud / Solutions Architect',
        tags: ['AWS', 'Azure', 'Architecture', 'Scalability'],
        summary: 'Cloud Architect designing secure, scalable, and cost-efficient infrastructure across multi-cloud environments.',
        skillGroups: [
          { name: 'Cloud Platforms', items: ['AWS', 'Azure', 'GCP'] },
          { name: 'Architecture', items: ['Microservices', 'Serverless', 'Event-Driven Design'] },
          { name: 'Tools', items: ['Terraform', 'CloudFormation', 'Docker', 'Kubernetes'] },
        ],
      },
      {
        id: 'it-support',
        label: 'IT Support / Systems Administrator',
        tags: ['Networking', 'Troubleshooting', 'Windows/Linux', 'Helpdesk'],
        summary: 'IT Support Specialist providing reliable systems administration, troubleshooting, and end-user technical support.',
        skillGroups: [
          { name: 'Systems', items: ['Windows Server', 'Linux', 'Active Directory'] },
          { name: 'Networking', items: ['TCP/IP', 'DNS/DHCP', 'VPN', 'Firewalls'] },
          { name: 'Support', items: ['Ticketing Systems', 'Hardware Troubleshooting', 'Remote Support'] },
        ],
      },
    ],
  },
  {
    id: 'non-technical',
    dirLabel: '~/roles/non-technical',
    title: 'Non-technical roles',
    description: 'Resumes weighted toward impact, ownership, and measurable outcomes over technical depth.',
    roles: [
      {
        id: 'product-manager',
        label: 'Product Manager',
        tags: ['Strategy', 'Roadmaps', 'Stakeholders'],
        summary: 'Product Manager experienced in driving product strategy, prioritizing roadmaps, and aligning cross-functional teams around customer outcomes.',
        skillGroups: [
          { name: 'Strategy', items: ['Roadmapping', 'Market Research', 'OKRs'] },
          { name: 'Execution', items: ['Agile/Scrum', 'A/B Testing', 'User Stories'] },
          { name: 'Tools', items: ['Jira', 'Figma', 'Amplitude', 'Notion'] },
        ],
      },
      {
        id: 'project-manager',
        label: 'Project Manager',
        tags: ['Planning', 'Agile', 'Budgets'],
        summary: 'Project Manager skilled in planning, budgeting, and delivering complex projects on time and within scope.',
        skillGroups: [
          { name: 'Methodologies', items: ['Agile', 'Scrum', 'Waterfall'] },
          { name: 'Skills', items: ['Risk Management', 'Budgeting', 'Stakeholder Communication'] },
          { name: 'Tools', items: ['MS Project', 'Jira', 'Asana', 'Smartsheet'] },
        ],
      },
      {
        id: 'marketing-manager',
        label: 'Marketing Manager',
        tags: ['Campaigns', 'Branding', 'Analytics'],
        summary: 'Marketing Manager with experience leading multi-channel campaigns that grow brand awareness and pipeline.',
        skillGroups: [
          { name: 'Channels', items: ['SEO/SEM', 'Email Marketing', 'Social Media'] },
          { name: 'Analytics', items: ['Google Analytics', 'A/B Testing', 'Funnel Analysis'] },
          { name: 'Tools', items: ['HubSpot', 'Mailchimp', 'Canva', 'Salesforce'] },
        ],
      },
      {
        id: 'sales-executive',
        label: 'Sales Executive',
        tags: ['B2B Sales', 'Negotiation', 'CRM'],
        summary: 'Sales Executive with a consistent record of exceeding quota through consultative selling and relationship management.',
        skillGroups: [
          { name: 'Sales Skills', items: ['Lead Generation', 'Negotiation', 'Account Management'] },
          { name: 'Process', items: ['Pipeline Management', 'Forecasting', 'Cold Outreach'] },
          { name: 'Tools', items: ['Salesforce', 'HubSpot CRM', 'LinkedIn Sales Navigator'] },
        ],
      },
      {
        id: 'hr-manager',
        label: 'HR / People Operations Manager',
        tags: ['Recruiting', 'Policy', 'Culture'],
        summary: 'HR Manager focused on building strong hiring pipelines, employee engagement programs, and compliant workplace policy.',
        skillGroups: [
          { name: 'HR Functions', items: ['Recruiting', 'Onboarding', 'Performance Reviews'] },
          { name: 'Compliance', items: ['Labor Law', 'Policy Development', 'Benefits Administration'] },
          { name: 'Tools', items: ['Workday', 'BambooHR', 'Greenhouse'] },
        ],
      },
      {
        id: 'customer-success',
        label: 'Customer Success Manager',
        tags: ['Retention', 'Onboarding', 'Relationships'],
        summary: 'Customer Success Manager dedicated to driving retention and growth through proactive account management.',
        skillGroups: [
          { name: 'Core Skills', items: ['Account Management', 'Onboarding', 'Renewals'] },
          { name: 'Metrics', items: ['NPS', 'Churn Reduction', 'Upsell Strategy'] },
          { name: 'Tools', items: ['Salesforce', 'Gainsight', 'Zendesk'] },
        ],
      },
      {
        id: 'finance-analyst',
        label: 'Finance / Business Analyst',
        tags: ['Modeling', 'Forecasting', 'Reporting'],
        summary: 'Finance Analyst experienced in financial modeling, forecasting, and translating data into strategic recommendations.',
        skillGroups: [
          { name: 'Analysis', items: ['Financial Modeling', 'Forecasting', 'Variance Analysis'] },
          { name: 'Reporting', items: ['Budgeting', 'P&L Analysis', 'KPI Dashboards'] },
          { name: 'Tools', items: ['Excel', 'Power BI', 'SQL', 'SAP'] },
        ],
      },
      {
        id: 'operations-manager',
        label: 'Operations Manager',
        tags: ['Process', 'Logistics', 'Efficiency'],
        summary: 'Operations Manager focused on streamlining processes, managing logistics, and improving organizational efficiency.',
        skillGroups: [
          { name: 'Operations', items: ['Process Improvement', 'Supply Chain', 'Vendor Management'] },
          { name: 'Leadership', items: ['Team Management', 'Budgeting', 'Cross-functional Coordination'] },
          { name: 'Tools', items: ['ERP Systems', 'Excel', 'Tableau'] },
        ],
      },
      {
        id: 'content-writer',
        label: 'Content Writer / Editor',
        tags: ['Writing', 'SEO', 'Editing'],
        summary: 'Content Writer producing clear, engaging copy across formats, with an eye for SEO and brand voice.',
        skillGroups: [
          { name: 'Writing', items: ['Long-form Content', 'Copywriting', 'Editing'] },
          { name: 'SEO & Strategy', items: ['Keyword Research', 'Content Strategy', 'CMS Publishing'] },
          { name: 'Tools', items: ['WordPress', 'SEMrush', 'Grammarly'] },
        ],
      },
      {
        id: 'teacher-educator',
        label: 'Teacher / Educator',
        tags: ['Curriculum', 'Instruction', 'Assessment'],
        summary: 'Educator dedicated to designing engaging curricula and improving student outcomes through differentiated instruction.',
        skillGroups: [
          { name: 'Instruction', items: ['Curriculum Design', 'Lesson Planning', 'Classroom Management'] },
          { name: 'Assessment', items: ['Student Assessment', 'Differentiated Learning', 'IEP Support'] },
          { name: 'Tools', items: ['Google Classroom', 'LMS Platforms'] },
        ],
      },
    ],
  },
];

export const ALL_ROLES = ROLE_GROUPS.flatMap((g) => g.roles);

export function findRole(roleId) {
  return ALL_ROLES.find((r) => r.id === roleId) || null;
}

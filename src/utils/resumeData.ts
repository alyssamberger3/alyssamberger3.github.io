export interface LogoAsset {
  light: string
  dark?: string
  alt: string
}

export interface ExperienceEntry {
  title: string
  organization: string
  location?: string
  period: string
  description?: string
  logo?: LogoAsset
}

export interface EducationEntry {
  degree: string
  institution: string
  location?: string
  period: string
  description?: string
  logo?: LogoAsset
}

export interface SkillCategory {
  category: string
  skills: string[]
}

export interface LeadershipEntry {
  organization: string
  roles: string[]
}

const oclcLogo: LogoAsset = {
  light: '/images/logos/oclc.png',
  dark: '/images/logos/oclc-dark.png',
  alt: 'OCLC logo',
}

const purdueLogo: LogoAsset = {
  light: '/images/logos/purdue.png',
  dark: '/images/logos/purdue-dark.png',
  alt: 'Purdue University logo',
}

export const experience: ExperienceEntry[] = [
  {
    title: 'UX Accessibility Intern',
    organization: 'OCLC',
    location: 'Columbus, OH',
    period: 'May 2025 – Present',
    description:
      "Independently authored OCLC's first company-wide accessibility documentation for its design system, covering 15+ components. Served as the product accessibility subject-matter expert for engineering teams, audited products for WCAG 2.2 and EU (2025) and US (2027) regulations, and produced VPAT reports. Planned and conducted usability research for a new CONTENTdm patron interface, and led UX design and research for a cross-functional capstone project introducing AI applications.",
    logo: oclcLogo,
  },
  {
    title: 'Accessibility Compliance Intern',
    organization: 'Purdue University Residences',
    location: 'West Lafayette, IN',
    period: 'May 2026 – Present',
    description:
      'Remediated protocol manuals, onboarding materials, and staff documentation to meet WCAG 2.2 and Section 508 standards. Audited the Purdue University Residences website and served as the expert advisor to housing staff on document and communication accessibility.',
    logo: purdueLogo,
  },
  {
    title: 'Innovative Learning Support Team Lead',
    organization: 'Purdue University – Center for Instructional Excellence',
    location: 'West Lafayette, IN',
    period: 'Oct 2025 – Dec 2026',
    description:
      "Supported the Student Accessibility Support Team in meeting the Department of Justice's updated ADA Title II digital accessibility requirements campus-wide. Audited student-facing instructional materials for WCAG 2.2 and Section 508 compliance and guided faculty on accessible course design.",
    logo: purdueLogo,
  },
  {
    title: 'Resident Assistant',
    organization: 'Purdue University Residences – Windsor Halls',
    location: 'West Lafayette, IN',
    period: 'Aug 2025 – Present',
    description:
      'Built community among 40+ residents through 32 annual programs, managing budgets, enforcing residential policies, and supporting resident wellbeing.',
    logo: purdueLogo,
  },
]

export const education: EducationEntry[] = [
  {
    degree: 'B.S. User Experience Design, B.A. Anthropology',
    institution: 'Purdue University',
    location: 'West Lafayette, IN',
    period: 'Expected May 2027',
    description: 'GPA: 3.98',
    logo: purdueLogo,
  },
]

export const skills: SkillCategory[] = [
  {
    category: 'Accessibility Standards',
    skills: ['WCAG 2.2', 'Section 508', 'ADA Title II', 'EU Accessibility Act 2025', 'VPAT Authoring'],
  },
  {
    category: 'Design & Research Tools',
    skills: ['Figma', 'Jira', 'UI Design', 'Design Systems', 'Usability Testing', 'Heuristic Evaluation'],
  },
  {
    category: 'Research Methods',
    skills: ['Stakeholder Interviews', 'User Journey Mapping', 'Qualitative & Quantitative Analysis'],
  },
]

export const leadership: LeadershipEntry[] = [
  {
    organization: 'Residence Hall Association',
    roles: ['President', 'Windsor Hall Senator'],
  },
  {
    organization: 'Purdue Student Union Board',
    roles: ['Director of Wellbeing', 'General Member'],
  },
  {
    organization: 'Purdue Hillel',
    roles: ['President', 'VP of Programming & Engagement'],
  },
  {
    organization: 'Windsor Hall Club',
    roles: ['Resident Assistant Representative', 'Treasurer', 'RHA Senator'],
  },
]

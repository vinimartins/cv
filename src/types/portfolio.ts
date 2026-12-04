export type Language = 'en' | 'pt';
export type LanguagePreference = Language | 'auto';

export interface ProjectCaseStudy {
  id: string;
  title: string;
  role: string;
  period: string;
  summary: string;
  architectureNote: string;
  tags: string[];
  linkLabel: string;
  href: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
}

export interface StackCategory {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period?: string;
  focus: string;
}

export interface PortfolioCopy {
  langLabel: string;
  nav: {
    architecture: string;
    experience: string;
    projects: string;
    stack: string;
    contact: string;
    cta: string;
    menuOpen: string;
    menuClose: string;
    switchToLight: string;
    switchToDark: string;
  };
  hero: {
    availability: string;
    headlinePrefix: string;
    headlineAccentA: string;
    headlineConnector: string;
    headlineAccentB: string;
    subheadline: string;
    primaryCta: string;
    resumeButton: string;
    resumeEnglish: string;
    resumePortuguese: string;
    githubLabel: string;
    aeepetLabel: string;
    hexatriageLabel: string;
    linkedinLabel: string;
    visualCaptionTitle: string;
    visualCaptionSubtitle: string;
    stats: Array<{
      value: string;
      label: string;
    }>;
  };
  projects: {
    sectionTitle: string;
    sectionSubtitle: string;
    items: ProjectCaseStudy[];
  };
  experience: {
    sectionTitle: string;
    sectionSubtitle: string;
    expandLabel: string;
    collapseLabel: string;
    items: ExperienceItem[];
  };
  stack: {
    sectionTitle: string;
    sectionSubtitle: string;
    categories: StackCategory[];
  };
  footer: {
    sectionTitle: string;
    sectionSubtitle: string;
    educationTitle: string;
    languagesTitle: string;
    languagesList: Array<{ name: string; level: string }>;
    educationItems: EducationItem[];
    contactTitle: string;
    contactSubtitle: string;
    emailLabel: string;
    copyEmailButton: string;
    copiedToast: string;
    whatsappLabel: string;
    whatsappCta: string;
    resumeTitle: string;
    copyright: string;
  };
}

export type CertificateCategory = 'Cybersecurity' | 'Programming & Linux';

export interface CertificateCredential {
  id: string;
  title: string;
  issuer: string;
  provider: 'Google' | 'Cisco Networking Academy' | 'Infosys Springboard' | 'Ethnotech Academy';
  category: CertificateCategory;
  dateLabel: string;
  completionDate?: string;
  hasSpecificDate?: boolean;
  credentialType?: string;
  imageSrc: string;
  imageAlt: string;
  verifyUrl?: string;
  verifyLabel?: string;
  summary: string;
  topics: string[];
}

export const CERTIFICATES_DATA: CertificateCredential[] = [
  {
    id: 'google-foundations',
    title: 'Foundations of Cybersecurity',
    issuer: 'Google / Coursera',
    provider: 'Google',
    category: 'Cybersecurity',
    dateLabel: 'July 23, 2026',
    imageSrc: '/certificates/google-foundations-of-cybersecurity.jpg',
    imageAlt: 'Google and Coursera Foundations of Cybersecurity certificate awarded to Praveenkumar Mokashi on July 23, 2026',
    verifyUrl: 'https://www.coursera.org/account/accomplishments/verify/F6Q79XW317PQ',
    verifyLabel: 'Verify on Coursera',
    summary: 'Core cybersecurity concepts, security domains, threat actor motivations, security ethics, and risk management.',
    topics: ['Cybersecurity Ethics', 'Threat Actor Analysis', 'Security Domains', 'Risk Mitigation'],
  },
  {
    id: 'google-play-it-safe',
    title: 'Play It Safe: Manage Security Risks',
    issuer: 'Google / Coursera',
    provider: 'Google',
    category: 'Cybersecurity',
    dateLabel: 'October 30, 2026',
    imageSrc: '/certificates/google-play-it-safe-security-risks.jpg',
    imageAlt: 'Google and Coursera Play It Safe: Manage Security Risks certificate awarded to Praveenkumar Mokashi on October 30, 2026',
    verifyUrl: 'https://www.coursera.org/account/accomplishments/verify/5XS0ALWKKGXG',
    verifyLabel: 'Verify on Coursera',
    summary: 'Threat identification, vulnerability analysis, NIST Cybersecurity Framework application, and incident response.',
    topics: ['NIST Framework', 'Vulnerability Assessment', 'Incident Response', 'Threat Modeling'],
  },
  {
    id: 'ethnotech-python-1',
    title: 'Python Programming with Linux',
    issuer: 'Ethnotech Academic Solutions / East West Institute of Technology',
    provider: 'Ethnotech Academy',
    category: 'Programming & Linux',
    dateLabel: 'October 22, 2024 – February 15, 2025',
    imageSrc: '/certificates/ethnotech-python-programming-linux.jpg',
    imageAlt: 'Ethnotech Academic Solutions and EWIT Python Programming with Linux certificate awarded to Praveenkumar Mokashi',
    summary: 'Core programming foundations in Python combined with Linux terminal navigation, file permissions, and command pipelines.',
    topics: ['Python Foundations', 'Linux CLI Navigation', 'File Permissions', 'Command Pipelines'],
  },
  {
    id: 'ethnotech-python-2',
    title: 'Python Programming – II with Linux',
    issuer: 'Ethnotech Academic Solutions / East West Institute of Technology',
    provider: 'Ethnotech Academy',
    category: 'Programming & Linux',
    dateLabel: 'March 24, 2025 – July 4, 2025',
    imageSrc: '/certificates/ethnotech-python-programming-2-linux.jpg',
    imageAlt: 'Ethnotech Academic Solutions and EWIT Python Programming II with Linux certificate awarded to Praveenkumar Mokashi',
    summary: 'Intermediate Python paradigms including modular architecture, object-oriented concepts, and Linux process management.',
    topics: ['Object-Oriented Programming', 'Linux Processes', 'Modular Code Design', 'Automation Scripting'],
  },
  {
    id: 'infosys-infosec',
    title: 'Fundamentals of Information Security',
    issuer: 'Infosys Springboard',
    provider: 'Infosys Springboard',
    category: 'Cybersecurity',
    dateLabel: 'October 8, 2026',
    imageSrc: '/certificates/infosys-fundamentals-of-information-security.jpg',
    imageAlt: 'Infosys Springboard Fundamentals of Information Security certificate awarded to Praveenkumar Mokashi on October 8, 2026',
    summary: 'The CIA Triad, authentication mechanisms, access control architecture, and organizational security policies.',
    topics: ['CIA Triad', 'Access Control Models', 'Authentication', 'Security Governance'],
  },
  {
    id: 'cisco-intro',
    title: 'Introduction to Cybersecurity',
    issuer: 'Cisco Networking Academy',
    provider: 'Cisco Networking Academy',
    category: 'Cybersecurity',
    dateLabel: 'Verified Credly Badge',
    imageSrc: '/certificates/cisco-introduction-to-cybersecurity.png',
    imageAlt: 'Cisco Networking Academy Introduction to Cybersecurity verified badge awarded to Praveenkumar Mokashi',
    verifyUrl: 'https://www.credly.com/badges/4422de1b-0027-43f0-8c50-9a206450a36f',
    verifyLabel: 'Verify on Credly',
    summary: 'Global cyber threats, network vulnerabilities, social engineering defense, confidentiality, and security hygiene.',
    topics: ['Network Vulnerabilities', 'Social Engineering', 'Confidentiality & Integrity', 'Cyber Hygiene'],
  },
];

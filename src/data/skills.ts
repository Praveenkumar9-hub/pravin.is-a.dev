export interface SkillEntry {
  name: string;
  learning?: boolean;
  note: string;
}

export interface SkillGroup {
  code: string;
  category: 'CYBERSECURITY' | 'DEVSECOPS' | 'DEVELOPMENT' | 'INFRASTRUCTURE';
  description: string;
  items: SkillEntry[];
}

export const SKILLS_DATA: SkillGroup[] = [
  {
    code: '01',
    category: 'CYBERSECURITY',
    description: 'Core security principles, risk frameworks, and defensive analysis.',
    items: [
      {
        name: 'Cybersecurity Fundamentals',
        note: 'Threat domains, security ethics, and defense-in-depth principles.',
      },
      {
        name: 'Information Security',
        note: 'CIA Triad, authentication models, and access control policies.',
      },
      {
        name: 'Vulnerability Assessment',
        learning: true,
        note: 'Active learning in identifying and evaluating system security gaps.',
      },
    ],
  },
  {
    code: '02',
    category: 'DEVSECOPS',
    description: 'Integrating security practices into modern software delivery.',
    items: [
      {
        name: 'DevSecOps Fundamentals',
        learning: true,
        note: 'Version control workflows with Git/GitHub and security-first delivery.',
      },
      {
        name: 'Secure Development Concepts',
        learning: true,
        note: 'Input validation, least-privilege design, and secure coding habits.',
      },
      {
        name: 'CI/CD Security Concepts',
        learning: true,
        note: 'Understanding automated build pipelines, dependency checks, and gates.',
      },
    ],
  },
  {
    code: '03',
    category: 'DEVELOPMENT',
    description: 'Programming languages and structured software engineering.',
    items: [
      {
        name: 'Python',
        note: 'Automation scripting, data workflows, Tkinter GUIs, and ML models.',
      },
      {
        name: 'C',
        note: 'Procedural programming, pointers, and file-based persistence.',
      },
      {
        name: 'Programming Fundamentals',
        note: 'Data structures, modular architecture, and problem solving.',
      },
    ],
  },
  {
    code: '04',
    category: 'INFRASTRUCTURE',
    description: 'Operating systems, networking concepts, and cloud foundations.',
    items: [
      {
        name: 'Linux',
        note: 'Ubuntu & Kali Linux CLI, permissions, GCC compilation, and processes.',
      },
      {
        name: 'Networking',
        note: 'Computer networking fundamentals and network traffic telemetry.',
      },
      {
        name: 'Cloud Security Fundamentals',
        learning: true,
        note: 'Cloud infrastructure concepts, IAM basics, and shared responsibility.',
      },
    ],
  },
];

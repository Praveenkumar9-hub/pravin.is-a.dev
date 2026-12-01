export type SkillStatus = 'Demonstrated' | 'Learning';

export interface TechSkillItem {
  id: string;
  name: string;
  category: 'Core Stack' | 'Security & Cloud' | 'Engineering & Tools';
  status: SkillStatus;
  summary: string;
  context: string;
}

export const SKILLS_DATA: TechSkillItem[] = [
  {
    id: 'linux',
    name: 'Linux',
    category: 'Core Stack',
    status: 'Demonstrated',
    summary: 'Primary development environment, shell navigation, file permissions, and GCC builds.',
    context: 'Ubuntu, Kali Linux & Ethnotech Linux coursework',
  },
  {
    id: 'python',
    name: 'Python',
    category: 'Core Stack',
    status: 'Demonstrated',
    summary: 'Automation scripting, data science pipelines, Tkinter GUIs, and ML prototypes.',
    context: 'Yuva Intern, SIH Forecasting & Student Portal',
  },
  {
    id: 'c-lang',
    name: 'C',
    category: 'Core Stack',
    status: 'Demonstrated',
    summary: 'Procedural systems programming, pointers, modular headers, and file I/O.',
    context: 'Hospital Management System (ANSI C on Linux)',
  },
  {
    id: 'cybersecurity',
    name: 'Cybersecurity',
    category: 'Security & Cloud',
    status: 'Demonstrated',
    summary: 'CIA Triad, risk management, NIST framework, threat modeling, and security hygiene.',
    context: 'Google, Cisco & Infosys Springboard coursework',
  },
  {
    id: 'networking',
    name: 'Networking',
    category: 'Security & Cloud',
    status: 'Demonstrated',
    summary: 'Computer networking fundamentals, traffic telemetry analysis, and perimeter controls.',
    context: 'Cisco Networking Academy & SIH Network Forecasting',
  },
  {
    id: 'cloud-computing',
    name: 'Cloud Computing',
    category: 'Security & Cloud',
    status: 'Learning',
    summary: 'Cloud infrastructure concepts, IAM governance, shared responsibility, and lab practice.',
    context: 'Google Cloud Arcade Facilitator Program 2026',
  },
  {
    id: 'aws',
    name: 'AWS',
    category: 'Security & Cloud',
    status: 'Learning',
    summary: 'Foundational AWS cloud architecture, identity concepts, and security exploration.',
    context: 'Cloud Security Engineer learning track',
  },
  {
    id: 'git-github',
    name: 'Git & GitHub',
    category: 'Engineering & Tools',
    status: 'Demonstrated',
    summary: 'Branching workflows, repository management, and GitHub Actions CI/CD deployment.',
    context: 'Public repositories & portfolio deployment',
  },
  {
    id: 'react-ts',
    name: 'React & TypeScript',
    category: 'Engineering & Tools',
    status: 'Demonstrated',
    summary: 'Component architecture, strict TypeScript interfaces, and responsive Tailwind UI.',
    context: 'Smart Bharat AI & praveen.exe Portfolio',
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'Engineering & Tools',
    status: 'Demonstrated',
    summary: 'Relational schema design, foreign keys, indexed tables, and CRUD transactions.',
    context: 'Online Student Portal (Python + MySQL)',
  },
];

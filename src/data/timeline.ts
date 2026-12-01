export interface TimelineEvent {
  id: string;
  date: string;
  title: string;
  organization: string;
  type: 'experience' | 'internship' | 'community' | 'project' | 'academic';
  location?: string;
  description: string;
  skills: string[];
}

export const TIMELINE_DATA: TimelineEvent[] = [
  {
    id: 'exp-gdg-uvce',
    date: 'Oct 2026 — Nov 2026',
    title: 'Community Member – Learn with Community',
    organization: 'GDG on Campus UVCE',
    type: 'community',
    location: 'Bengaluru, India',
    description:
      'Participated in the Learn with Community initiative by GDG on Campus UVCE, engaging in peer knowledge-sharing, developer workshops, and collaborative technical learning.',
    skills: ['Community Learning', 'Developer Ecosystem', 'Technical Collaboration'],
  },
  {
    id: 'exp-google-cloud-arcade',
    date: 'Jul 2026 — Sep 2026',
    title: 'Participant',
    organization: 'Google Cloud Arcade Facilitator Program 2026',
    type: 'experience',
    location: 'India · Remote',
    description:
      'Selected participant in the Google Cloud Arcade Facilitator Program 2026, gaining hands-on exposure to Google Cloud labs, cloud infrastructure, and generative AI learning paths.',
    skills: ['Google Cloud (GCP)', 'Cloud Infrastructure', 'IAM Basics', 'AI Labs'],
  },
  {
    id: 'exp-yuva-intern',
    date: 'Jul 2026 — Sep 2026',
    title: 'Virtual Data Science with Python Trainee',
    organization: 'Yuva Intern by Henry Harvin · Internship',
    type: 'internship',
    location: 'India · Remote',
    description:
      'Worked on practical data science tasks and Python projects, gaining hands-on experience with data cleaning, manipulation, analysis, and visualization; received an internship completion certificate.',
    skills: ['Python', 'Data Science', 'Data Cleaning', 'Data Visualization'],
  },
  {
    id: 'exp-sih-2026',
    date: '2026',
    title: 'SIH 2026 Prototype — AI Network Attack Forecasting',
    organization: 'Academic & Hackathon Project Coordination',
    type: 'project',
    location: 'EWIT, Bengaluru',
    description:
      'Coordinated and built an AI-based network attack forecasting prototype (SIH26153) analyzing 15-minute temporal traffic telemetry to estimate upcoming 5-minute attack likelihood with MITRE ATT&CK mapping.',
    skills: ['Python', 'Network Telemetry', 'MITRE ATT&CK', 'Machine Learning'],
  },
];

export interface TimelineEvent {
  id: string;
  date: string;
  title: string;
  organization: string;
  type: 'education' | 'experience' | 'internship' | 'community' | 'project' | 'academic';
  location?: string;
  description: string;
  skills?: string[];
}

export const EDUCATION_DATA = {
  degree: 'Electronics and Communication Engineering',
  institution: 'EWIT, Bengaluru',
  fullInstitution: 'East West Institute of Technology (EWIT), Bengaluru',
  duration: '2024–2028',
  description:
    'Undergraduate engineering program building foundations in electronics, computer systems, programming, and communication networks alongside independent study in cybersecurity and DevSecOps.',
};

export const TIMELINE_DATA: TimelineEvent[] = [
  {
    id: 'exp-gdg-uvce',
    date: 'Oct 2026 — Nov 2026',
    title: 'Community Member – Learn with Community',
    organization: 'GDG on Campus UVCE',
    type: 'community',
    location: 'Bengaluru, India',
    description:
      'Participated in the Learn with Community initiative by GDG on Campus UVCE, engaging in peer knowledge-sharing and developer workshops.',
  },
  {
    id: 'exp-google-cloud-arcade',
    date: 'Jul 2026 — Sep 2026',
    title: 'Participant',
    organization: 'Google Cloud Arcade Facilitator Program 2026',
    type: 'experience',
    location: 'Remote',
    description:
      'Selected participant gaining hands-on exposure to Google Cloud labs, cloud infrastructure, and generative AI learning paths.',
  },
  {
    id: 'exp-yuva-intern',
    date: 'Jul 2026 — Sep 2026',
    title: 'Virtual Data Science with Python Trainee',
    organization: 'Yuva Intern by Henry Harvin',
    type: 'internship',
    location: 'Remote',
    description:
      'Worked on practical data science tasks and Python projects, gaining hands-on experience with data cleaning, analysis, and visualization.',
  },
  {
    id: 'exp-sih-2026',
    date: '2026',
    title: 'AI-Based Network Attack Forecasting — SIH 2026 Prototype',
    organization: 'Smart India Hackathon Project',
    type: 'project',
    location: 'EWIT, Bengaluru',
    description:
      'Developed an AI-based network attack forecasting prototype analyzing temporal traffic telemetry with MITRE ATT&CK mapping.',
  },
];

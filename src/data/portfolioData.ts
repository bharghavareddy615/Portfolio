export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  techStack: string[];
  githubUrl: string;
  coverImage: string;
  isConceptualCover?: boolean;
  hasDirectRepo?: boolean;
  liveUrl?: string;
  presentationUrl?: string;
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface PlaceholderEntry {
  title: string;
  organization: string;
  period: string;
  description: string;
  isPlaceholder?: boolean;
}

export const PERSONAL_INFO = {
  name: 'Beemireddy Venkata Bharghava Reddy',
  shortName: 'Bharghava Reddy',
  role: 'B.Tech Student • Aspiring AI & Software Engineer',
  university: 'Amrita Vishwa Vidyapeetham',
  cgpa: '9.16',
  careerFocus: 'AI Engineering and Software Engineering',
  bio: 'I am a B.Tech student at Amrita Vishwa Vidyapeetham with a strong interest in Artificial Intelligence, Machine Learning and Software Engineering. I enjoy solving real-world problems through intelligent applications, algorithms and practical software development while continuously exploring emerging technologies.',
  github: 'https://github.com/bharghavareddy615',
  // Editable placeholders for contact & social links
  email: 'bharghavareddy615@gmail.com',
  linkedin: 'https://www.linkedin.com/in/beemireddy-venkata-bharghava-reddy',
  location: 'Nandyal, Andhra Pradesh, India',
  resumeUrl: 'https://docs.google.com/document/d/1IMJQlIbaBpHIKW2hsxOmm1_Vcjc-FXBx/edit?usp=sharing&ouid=117526699114029754976&rtpof=true&sd=true',
};

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  location?: string;
  status?: string;
  percentage?: number;
  percentageDecimals?: number;
  logo: string;
  campusImage: string;
}

export const EDUCATION_LIST: EducationItem[] = [
  {
    id: 'amrita',
    institution: 'Amrita Vishwa Vidyapeetham',
    degree: 'Bachelor of Technology (B.Tech)',
    period: '2025 – Present',
    location: 'Amaravati, Andhra Pradesh',
    status: 'Currently Pursuing',
    logo: '/education/amrita-logo.jpg',
    campusImage: '/education/amrita-campus.jpg',
  },
  {
    id: 'narayana',
    institution: 'Narayana Junior College',
    degree: 'Intermediate (MPC)',
    period: 'June 2023 – May 2025',
    location: 'Vijayawada, Andhra Pradesh',
    percentage: 96.9,
    percentageDecimals: 1,
    logo: '/education/narayana-logo.jpg',
    campusImage: '/education/narayana-campus.jpg',
  },
  {
    id: 'good-shepherd',
    institution: 'Good Shepherd E.M. High School',
    degree: 'Secondary Education (Class X)',
    period: 'June 2010 – April 2023',
    location: 'Nandyal, Andhra Pradesh',
    percentage: 96.16,
    percentageDecimals: 2,
    logo: '/education/good-shepherd-logo.jpg',
    campusImage: '/education/good-shepherd-campus.jpg',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Programming & Core CS',
    skills: ['Python', 'Java', 'Data Structures and Algorithms', 'SQL', 'Computer Networks'],
  },
  {
    category: 'AI, Data & Applications',
    skills: ['Machine Learning', 'Streamlit'],
  },
  {
    category: 'Tools & Embedded',
    skills: ['Git', 'GitHub', 'Arduino'],
  },
];

export const ALL_SKILLS = [
  'Python',
  'Java',
  'Machine Learning',
  'Data Structures and Algorithms',
  'Git',
  'GitHub',
  'SQL',
  'Computer Networks',
  'Arduino',
  'Streamlit',
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'civicsense-ai',
    title: 'CivicSense AI',
    category: 'Computer Vision • AI',
    description:
      'YOLO-based urban community issue detection system designed to identify and surface civic infrastructure issues from visual inputs.',
    techStack: ['Python', 'YOLO', 'Computer Vision', 'Machine Learning'],
    githubUrl: 'https://github.com/bharghavareddy615/CivicSense',
    coverImage: '/projects/civicsense.jpg',
    isConceptualCover: true,
    hasDirectRepo: true,
  },
  {
    id: 'nexflight',
    title: 'NexFlight',
    category: 'Desktop Software • DSA',
    description:
      'Airline Reservation System built using Python, Data Structures and Algorithms, SQLite for persistent storage, and customtkinter for the desktop interface.',
    techStack: ['Python', 'DSA', 'SQLite', 'customtkinter'],
    githubUrl: 'https://github.com/bharghavareddy615/NexFlight-Airline-Reservation-System',
    coverImage: '/projects/nexflight.jpg',
    isConceptualCover: true,
    hasDirectRepo: true,
  },
  {
    id: 'ev-charging-intelligence',
    title: 'EV Charging Intelligence',
    category: 'Machine Learning • Optimization',
    description:
      'EV demand forecasting and charging optimization project focused on modeling charging demand patterns and improving resource allocation.',
    techStack: ['Python', 'Machine Learning', 'Streamlit', 'Data Analysis'],
    githubUrl: 'https://github.com/bharghavareddy615/EV-Charging-2.0',
    coverImage: '/projects/ev-charging.jpg',
    isConceptualCover: true,
    hasDirectRepo: true,
  },
  {
    id: 'smart-street-light',
    title: 'Smart Street Light System',
    category: 'Embedded Systems • Automation',
    description:
      'Arduino Uno R3-based automated street lighting prototype featuring bidirectional vehicle detection with two IR sensors and sequential control of eight LED street lights.',
    techStack: ['Arduino Uno R3', 'IR Sensors', 'Embedded C/C++', 'Automation'],
    githubUrl: 'https://github.com/bharghavareddy615/Smart-Street-Light-System',
    presentationUrl:
      'https://github.com/bharghavareddy615/Smart-Street-Light-System/blob/main/Documentation/Smart_Street_Light_Presentation.pptx',
    coverImage: '/projects/smart-street-light.jpg',
    isConceptualCover: false,
    hasDirectRepo: true,
  },
];

export const EXPERIENCE_PLACEHOLDERS: PlaceholderEntry[] = [
  {
    title: 'Experience / Internship Role (Editable Placeholder)',
    organization: 'Organization / Research Lab Name',
    period: 'Month Year – Month Year',
    description:
      'Add your internship, research assistantship, or technical leadership experience here in src/data/portfolioData.ts.',
    isPlaceholder: true,
  },
  {
    title: 'Achievement / Hackathon Highlight (Editable Placeholder)',
    organization: 'Event or Academic Body',
    period: 'Year',
    description:
      'Add verified competition placements, open-source milestones, or academic honors here.',
    isPlaceholder: true,
  },
];

export const CERTIFICATION_PLACEHOLDERS: PlaceholderEntry[] = [
  {
    title: 'Certification Title (Editable Placeholder)',
    organization: 'Issuing Organization (e.g., Coursera, AWS, DeepLearning.AI)',
    period: 'Issued Date',
    description: 'Add your verified certificate name and credential URL here.',
    isPlaceholder: true,
  },
  {
    title: 'Coursework / Specialization (Editable Placeholder)',
    organization: 'Platform or Institution',
    period: 'Issued Date',
    description: 'Add your completed AI, ML, or Software Engineering certifications here.',
    isPlaceholder: true,
  },
];

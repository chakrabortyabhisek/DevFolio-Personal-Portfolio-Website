// All portfolio content lives here. Edit this file to update your details —
// the rest of the app reads from this single source of truth.

export const profile = {
  name: 'Abhisek Chakraborty',
  initials: 'AC',
  title: 'AI/ML Engineer | Cybersecurity Analyst | Data Engineer',
  location: 'Delhi, India (Open to Relocate)',
  phone: '+91-9981190816',
  email: 'chakrabortyabhisek2k@gmail.com',
  summary:
    "M.Tech (Information Security) graduate from NSUT with hands-on experience across AI/ML and cybersecurity — from NLP models and RAG pipelines to network security and SIEM log analysis. Skilled in Python, LangChain, Hugging Face, FAISS, VAPT, and ISO 27001 frameworks.",
  links: {
    linkedin: 'https://www.linkedin.com/in/abhisek-chakraborty-/',
    github: 'https://github.com/chakrabortyabhisek',
    leetcode: 'https://leetcode.com/u/chakrabortyabhisek2k/',
    portfolio: 'https://abhisekcportfolio.netlify.app/',
    resume: '/Abhisek_Chakraborty_CV1.pdf',
    email: 'https://mail.google.com/mail/?view=cm&fs=1&to=chakrabortyabhisek2k@gmail.com',
  },
}

export const metrics = [
  { value: 85, suffix: '%+', label: 'ATS match accuracy across 50 test resumes' },
  { value: 90, suffix: '%+', label: 'Relevance score across 1,000+ medical queries' },
  { value: 20, suffix: '%', label: 'Avg. score improvement across 3 DSA batches' },
  { value: 100, suffix: '+', label: 'Students mentored in lab & tutorial sessions' },
]

export const experience = [
  {
    role: 'Research Assistant',
    org: 'Netaji Subhas University of Technology, Delhi',
    period: 'July 2024 — Present',
    points: [
      'Conducted tutorials and lab sessions for 100+ undergraduate students in computer science subjects.',
      'Improved average student scores by 20% across 3 Data Structures batches of 100+ students.',
    ],
  },
  {
    role: 'Frontend Developer Intern',
    org: 'COSYUGMA, Remote',
    period: 'Dec 2022 — March 2023',
    points: [
      'Worked on the administrative portal of the organization, designing and developing responsive user interfaces to enhance usability and streamline internal operations.',
      'Built 8+ responsive React/Material UI components for the admin portal, reducing page load time by 15%, while collaborating with design and backend teams and ensuring cross-browser compatibility.',
    ],
  },
  {
    role: 'Data Science Intern',
    org: 'International Institute of SDGs Public Policy Research, Remote',
    period: 'June 2022 — Aug 2022',
    points: [
      'Processed 5+ datasets (10K–50K rows) to identify policy insights, reducing reporting time by 30%.',
      'Trained and evaluated machine learning models and performed data visualization using Python, Pandas, and Matplotlib; applied statistical techniques to solve real-world data challenges.',
    ],
  },
]

export const skillGroups = [
  {
    label: 'Programming',
    skills: ['Java', 'C++', 'Python', 'JavaScript', 'SQL'],
  },
  {
    label: 'Cyber Security',
    skills: ['Network Security', 'VAPT', 'IDS/IPS', 'SIEM Log Analysis', 'Risk Assessment (ISO 27001)', 'Security Policies'],
  },
  {
    label: 'AI / ML',
    skills: ['Pandas', 'NumPy', 'LangChain', 'Hugging Face', 'FAISS', 'Prompt Engineering', 'AI Automation'],
  },
  {
    label: 'Web Development',
    skills: ['React', 'Material UI', 'HTML', 'CSS', 'Context API', 'State Management', 'Responsive Design'],
  },
  {
    label: 'Backend & Databases',
    skills: ['Node.js', 'Express.js', 'JWT', 'PostgreSQL', 'MongoDB', 'Indexing', 'Query Optimization'],
  },
  {
    label: 'Cloud & DevOps',
    skills: ['AWS (EC2, S3, IAM, RDS, VPC)', 'Linux', 'Git', 'GitHub'],
  },
  {
    label: 'Data Analytics & Engineering',
    skills: ['Data Cleaning', 'EDA', 'ETL', 'Data Modeling', 'Dashboards', 'KPI Reporting', 'Power BI'],
  },
  {
    label: 'Tools',
    skills: ['Claude', 'GitHub Copilot', 'ChatGPT', 'Excel', 'Vercel', 'Heroku', 'Streamlit'],
  },
]

export const projects = [
  {
    name: 'CareerCopilot',
    tagline: 'AI Resume & Job Matching System',
    description:
      'A job application assistant that analyzes resumes against job descriptions, surfaces skill gaps, calculates ATS match scores, generates personalized cover letters, and prepares candidates for interviews.',
    highlight: '85%+ ATS match accuracy across 50 test resumes',
    stack: ['Python', 'Streamlit', 'Gemini API', 'PyPDF2', 'LangChain', 'Pandas', 'SQLite', 'NLP'],
    github: 'https://github.com/chakrabortyabhisek/CareerCopilot-AI-Resume-Job-Matching-System',
    link: '',
  },
  {
    name: 'Pharma AI',
    tagline: 'AI Medical Assistant',
    description:
      'A RAG-based medical chatbot that retrieves relevant information from medical literature and generates accurate, grounded answers to clinical questions.',
    highlight: '90%+ relevance score across 1,000+ medical queries',
    stack: ['Python', 'Streamlit', 'FAISS', 'Hugging Face Transformers'],
    github: 'https://github.com/chakrabortyabhisek/Pharma-AI',
    link: '',
  },
  {
    name: 'VisionNote AI',
    tagline: 'Visual Planner',
    description:
      'A real-time visual planning board with dynamic content management, built for fast, fluid note organization across multiple boards.',
    highlight: 'Real-time editing across multiple planning boards',
    stack: ['Tailwind', 'Node.js', 'JavaScript'],
    github: 'https://github.com/chakrabortyabhisek',
    link: 'https://mannote.vercel.app/',
  },
  {
    name: 'Lightweight IDS for IoT Networks',
    tagline: 'Deep-Learning Intrusion Detection System',
    description:
      'A lightweight CNN-based IDS for IoT networks, designed to detect malicious traffic with low latency and optimized resource usage on constrained devices.',
    highlight: 'Low-latency malicious traffic detection on IoT-scale hardware',
    stack: ['Python', 'CNN', 'TensorFlow Lite', 'IoT Traffic Datasets'],
    github: '',
    link: '',
  },
]

export const education = [
  {
    school: 'Netaji Subhas University of Technology',
    degree: 'M.Tech, Computer Science (Information Security)',
    location: 'Delhi, India',
    period: '2024 — 2026',
    score: '8.44 SGPA',
  },
  {
    school: 'Chhattisgarh Swami Vivekanand Technical University',
    degree: 'B.Tech, Computer Science and Engineering',
    location: 'Raipur (C.G), India',
    period: '2019 — 2023',
    score: '8.26 CGPA',
  },
]

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

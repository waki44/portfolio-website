export const profile = {
  name: "Syed Waqar Raza Zaidi",
  initials: "SWZ",
  title: "AI Engineer in Islamabad | Python Automation & Software Developer",
  // Visible branding only. The SEO title above keeps the exact search phrase
  // for Google; visitors should see the clean title, not the search phrase.
  displayTitle: "AI Engineer | Python Automation & Software Developer",
  location: "Islamabad, Pakistan",
  email: "syedwaqarraza28@gmail.com",
  github: [
    { label: "github.com/waki44", url: "https://github.com/waki44" },
  ],
  photo: "/profile-photo.jpg",
  linkedin: {
    label: "linkedin.com/in/syed-waqar-raza-zaidi",
    url: "https://www.linkedin.com/in/syed-waqar-raza-zaidi/",
  },
  instagram: {
    label: "instagram.com/waki_44",
    url: "https://www.instagram.com/waki_44/",
  },
  x: {
    label: "x.com/raza_syedwaqar",
    url: "https://x.com/raza_syedwaqar",
  },
  // Short search-facing description (~155 chars) used for the meta
  // description and social cards. The long `summary` below stays as the
  // visible About text and the JSON-LD description.
  seoDescription:
    "Syed Waqar Raza Zaidi (Waqar) is an AI Engineer in Islamabad, Pakistan, building LLM/RAG, Python automation and ML products. View projects, skills and CV.",
  summary:
    "Syed Waqar Raza Zaidi (Waqar Zaidi) is an AI engineer in Islamabad and a Python automation developer in Pakistan, with hands-on experience building AI-powered applications, LLM integrations, computer-vision demos, Python automation tools, and full-stack applications. Experienced with Python, PyTorch, Hugging Face Transformers, FastAPI, REST APIs, and web/mobile interfaces. A BS Artificial Intelligence student at FUUAST, he is open to an AI internship in Islamabad or Rawalpindi, as well as remote roles. Long-term goal: specialising in ML engineering. Brings project ownership, team coordination, and a focus on practical, maintainable software.",
  about: [
    "I’m Waqar, based in Islamabad. I build AI for the boring, error-prone work people shouldn’t have to do by hand.",
    "My main project is BillMind. It reads supplier invoices, extracts the data, checks the totals and matches them against purchase orders. Anything uncertain goes to a person for review; approved bills are posted to QuickBooks.",
    "I also built a grounded RAG chatbot for Clockwrk. It answers only from their public docs, shows its sources, and refuses everything else.",
    "I’m in my fifth semester of BS Artificial Intelligence at FUUAST, working toward ML engineering — building systems that hold up outside a demo, in real use. I’ve always been inspired by people who build tools that quietly make life easier for thousands of people.",
    "Open to AI/ML roles, internships and solid projects, remote or in Islamabad/Rawalpindi.",
  ],
  cvPath: "/Syed_Waqar_Raza_Zaidi_CV.pdf",
} as const;

export type SkillGroup = { title: string; skills: string[] };

export const skillGroups: SkillGroup[] = [
  {
    title: "Programming",
    skills: ["Python", "JavaScript", "TypeScript", "C++", "Java", "Bash", "HTML5", "CSS3"],
  },
  {
    title: "AI & Machine Learning",
    skills: [
      "PyTorch",
      "Hugging Face Transformers",
      "Salesforce BLIP",
      "scikit-learn",
      "model inference",
      "computer vision",
      "NLP",
      "neural networks",
      "transfer learning",
      "prompt engineering",
    ],
  },
  {
    title: "Generative AI & LLMs",
    skills: [
      "LLM API integration",
      "RAG",
      "semantic search",
      "vector databases",
      "conversational AI",
      "local LLM orchestration",
      "agentic workflows",
    ],
  },
  {
    title: "Web, Mobile & UI",
    skills: [
      "React.js",
      "React Native",
      "Expo",
      "Tailwind CSS",
      "Shadcn UI",
      "Android Jetpack Compose",
      "CustomTkinter",
      "Gradio",
    ],
  },
  {
    title: "Backend & Data",
    skills: [
      "FastAPI",
      "REST APIs",
      "MongoDB",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Recharts",
      "Pillow",
      "Requests",
      "web scraping",
      "data processing",
    ],
  },
  {
    title: "Tools",
    skills: ["Git", "GitHub", "VS Code", "Google Colab", "Jupyter Notebook", "VirtualBox", "Cursor AI", "Lovable AI"],
  },
];

export type ExperienceItem = {
  role: string;
  organisation: string;
  handle?: string;
  points: string[];
};

export const experience: ExperienceItem[] = [
  {
    role: "AI Intern (selected December 2026)",
    organisation: "Clockwrk",
    points: [
      "Selected for the Clockwrk AI internship after a trial task and walkthrough in December 2026.",
      "Built the Clockwrk Question Bot: a grounded RAG chatbot answering only from clockwrk.io public pages with source links, refusing uncovered and off-topic questions — 14/15 tests passed at $0 in no-API mode, 15/15 with Gemini embeddings.",
    ],
  },
  {
    role: "Tech Lead & Content Creator",
    organisation: "Duo Byte AI",
    handle: "@duobyte_AI",
    points: [
      "Created educational technology content covering AI tools, developer utilities, productivity applications, and student resources.",
      "Produced practical tutorials demonstrating AI-assisted tools and software-development workflows.",
    ],
  },
  {
    role: "Academic Project Team Lead",
    organisation: "FUUAST",
    points: [
      "Led teams of 3–4 students, coordinating planning, task allocation, progress, and final delivery.",
      "Reviewed and integrated contributions, resolved implementation issues, and checked deliverables.",
    ],
  },
];

export type EducationItem = {
  qualification: string;
  institution: string;
  detail?: string;
};

export const education: EducationItem[] = [
  {
    qualification: "BS Artificial Intelligence",
    institution: "Federal Urdu University of Arts, Science and Technology (FUUAST), Islamabad",
    detail: "Semester 5 · Expected graduation 2028",
  },
  {
    qualification: "ICS",
    institution: "Federal Board of Intermediate and Secondary Education (FBISE), Islamabad",
  },
];

export const certifications: string[] = [
  "Data Analytics Job Simulation — Deloitte Australia / Forage (December 2026)",
  "Neural Networks and Deep Learning — DeepLearning.AI / Coursera (Verified)",
  "Improving Deep Neural Networks: Hyperparameter Tuning, Regularization and Optimization — DeepLearning.AI / Coursera (Verified)",
  "Structuring Machine Learning Projects — DeepLearning.AI / Coursera (Verified)",
  "Convolutional Neural Networks — DeepLearning.AI / Coursera (Verified)",
  "Foundations: Data, Data, Everywhere — Google / Coursera (Verified)",
  "Crash Course on Python — Google / Coursera (Verified)",
  "Python for Data Science, AI & Development — IBM / Coursera (Verified)",
  "Machine Learning Course — Innovista Learn Easy",
  "Critical Thinking in the AI Era — HP LIFE",
  "CS101: Introduction to Programming I — Saylor Academy",
  "ChatGPT and OpenAI API — freeCodeCamp / Cursa",
];

export const languages: { name: string; level: string }[] = [
  { name: "Urdu", level: "Native" },
  { name: "English", level: "Intermediate" },
];

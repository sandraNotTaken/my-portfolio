export interface ProfileData {
  name: string;
  fullName: string;
  field: string;
  degree: string;
  university: string;
  universityFull: string;
  location: string;
  seekingNote: string;
  interests: {
    title: string;
    note: string;
  }[];
  bio: {
    heroStatement: string;
    summary: string;
    philosophicalNote: string;
  };
  skills: {
    category: string;
    subtitle: string;
    description: string;
    skills: { name: string; verified: boolean; level?: string }[];
  }[];
  education: {
    institution: string;
    degree: string;
    faculty: string;
    status: string;
    period: string;
    cgpa: string;
    focusAreas: string[];
  }[];
  experience: {
    role: string;
    organization: string;
    location: string;
    period: string;
    highlights: string[];
  }[];
  leadershipAndTraining: {
    title: string;
    organization: string;
    period?: string;
    kind: "Leadership" | "Training";
  }[];
  contact: {
    email: string;
    phone: string;
    github: string;
    linkedin: string;
    instagram?: string;
    locationNote: string;
  };
}

export const PROFILE_DATA: ProfileData = {
  name: "Sandra Osarugue",
  fullName: "Esewi Osarugue Sandra",
  field: "Computer Engineering",
  degree: "B.Eng. in Computer Engineering · Final Year (2023–2027 Expected)",
  university: "UNIBEN",
  universityFull: "University of Benin",
  location: "Nigeria",
  seekingNote:
    "Seeking a paid remote software engineering internship, with a focus on backend development and applied AI.",
  interests: [
    {
      title: "Backend & Full-Stack Software Engineering",
      note: "Building dependable web applications, authentication flows, and database-backed systems.",
    },
    {
      title: "Applied Artificial Intelligence",
      note: "Integrating Gemini, Groq, and OpenRouter models inside structured, predictable software.",
    },
    {
      title: "Automated Testing & Browser Systems",
      note: "Combining conventional Playwright automation with AI-assisted browser testing.",
    },
    {
      title: "Data Analysis & Scientific Computing",
      note: "Working carefully through real-world industrial and operational records using Python and NumPy.",
    },
    {
      title: "Intelligent Learning & Real-World Tools",
      note: "Designing calm study systems, natural-language interfaces, and practical software.",
    },
  ],
  bio: {
    heroStatement:
      "Final-year Computer Engineering student building thoughtful web systems, applied AI workflows, and tools that feel steady and human.",
    summary:
      "I am a final-year Computer Engineering student at the University of Benin (UNIBEN) with hands-on experience building full-stack web applications, integrating AI services, and exploring automated browser testing. My work spans spaced-repetition learning tools, natural-language interfaces for blockchain actions, data analysis, and hybrid web testing.",
    philosophicalNote:
      "I like software that feels like a well-kept notebook—clear, unhurried, honest about what works today, and built with care for the person using it.",
  },
  skills: [
    {
      category: "Programming & Web",
      subtitle: "Languages & interfaces",
      description:
        "Core languages and web technologies used across full-stack platforms, hackathon builds, and scripts.",
      skills: [
        { name: "JavaScript", verified: true, level: "Full-stack web apps, Node.js & test automation" },
        { name: "TypeScript", verified: true, level: "Type-safe Next.js applications & schemas" },
        { name: "Python (basic)", verified: true, level: "Data analysis with NumPy & backend scripting" },
        { name: "React & Next.js", verified: true, level: "App Router, interactive UIs & API routes" },
        { name: "Node.js", verified: true, level: "Backend services & automation tooling" },
        { name: "HTML & CSS", verified: true, level: "Semantic markup & responsive editorial styling" },
      ],
    },
    {
      category: "Databases & Tooling",
      subtitle: "Persistence & workflow",
      description: "Relational storage, ORM modeling, version control, and browser testing tools.",
      skills: [
        { name: "PostgreSQL", verified: true, level: "Relational schemas for users, decks & review logs" },
        { name: "Prisma", verified: true, level: "Type-safe database migrations & queries" },
        { name: "Neon", verified: true, level: "Serverless PostgreSQL hosting" },
        { name: "NextAuth", verified: true, level: "Registration & credentials authentication" },
        { name: "Git & GitHub", verified: true, level: "Collaborative development & version history" },
        { name: "Playwright", verified: true, level: "Automated end-to-end browser testing" },
      ],
    },
    {
      category: "Applied AI & Blockchain",
      subtitle: "Model & contract integrations",
      description: "APIs and developer tools explored across hackathon prototypes and learning apps.",
      skills: [
        { name: "Google Gemini API", verified: true, level: "Natural-language intent parsing & extraction" },
        { name: "Groq API", verified: true, level: "Fast LLM inference for learning workflows" },
        { name: "OpenRouter", verified: true, level: "Multi-model routing for AI testing experiments" },
        { name: "Passmark", verified: true, level: "Natural-language AI-assisted browser testing" },
        { name: "Hardhat & X Layer", verified: true, level: "Smart-contract integration & execution" },
      ],
    },
    {
      category: "Data & Exploration",
      subtitle: "Numerical study",
      description: "Foundational data exploration and engineering practices.",
      skills: [
        { name: "NumPy", verified: true, level: "Array computation & regime masking on field records" },
        { name: "Data Cleaning", verified: true, level: "Separating active readings from shut-in gaps" },
        { name: "Technical Writing", verified: true, level: "Documenting implementation & testing challenges" },
      ],
    },
  ],
  education: [
    {
      institution: "University of Benin (UNIBEN)",
      degree: "Bachelor of Engineering (B.Eng.) — Computer Engineering",
      faculty: "Faculty of Engineering",
      status: "Final Year · Currently Enrolled",
      period: "2023 – 2027 (Expected)",
      cgpa: "4.096 / 5.00",
      focusAreas: [
        "Software Engineering & Backend Systems",
        "Data Structures, Algorithms & Complexity",
        "Computer Hardware & Embedded Systems",
        "Database Systems & Computer Networks",
        "Engineering Mathematics & Applied Statistics",
      ],
    },
  ],
  experience: [
    {
      role: "SIWES Trainee — ICT Department",
      organization: "National Institute for Policy and Strategic Studies (NIPSS)",
      location: "Kuru",
      period: "May 2026 – September 2026",
      highlights: [
        "Installed Windows operating systems on office computers, diagnosed hard-disk issues, and troubleshot faulty computer systems.",
        "Supported a children's technology bootcamp, introducing learners to HTML, CSS, Python, Scratch, and Microsoft Office applications.",
      ],
    },
  ],
  leadershipAndTraining: [
    {
      title: "Assistant Secretary General",
      organization: "Association of Computer Engineering Students (ACES), UNIBEN",
      period: "2023/2024 Academic Session",
      kind: "Leadership",
    },
    {
      title: "Artificial Intelligence Training",
      organization: "Centre for Artificial Intelligence Development (CAID)",
      kind: "Training",
    },
  ],
  contact: {
    email: "esewisandra4@gmail.com",
    phone: "+234 904 415 4672",
    github: "https://github.com/sandraNotTaken",
    linkedin: "https://www.linkedin.com/in/esewi-sandra-8bb433319/",
    instagram: "https://www.instagram.com/sandra.esewi/",
    locationNote: "Computer Engineering, University of Benin (UNIBEN) · Nigeria",
  },
};

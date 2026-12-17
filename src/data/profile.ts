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
  name: "Esewi Sandra",
  fullName: "Esewi Osarugue Sandra",
  field: "Computer Engineering",
  degree: "B.Eng. in Computer Engineering · Final Year (2023–2027 Expected)",
  university: "UNIBEN",
  universityFull: "University of Benin",
  location: "Nigeria",
  seekingNote:
    "Open to software engineering internships, backend roles, and applied AI collaborations.",
  interests: [
    {
      title: "Backend & Full-Stack Engineering",
      note: "Building web applications, authentication flows, and PostgreSQL-backed APIs.",
    },
    {
      title: "Applied Artificial Intelligence",
      note: "Using Gemini, Groq, and OpenRouter APIs inside structured web and Python workflows.",
    },
    {
      title: "Automated Browser Testing",
      note: "Combining Playwright scripts with AI-assisted browser testing to check real web apps.",
    },
    {
      title: "Data Analysis",
      note: "Cleaning and analyzing real operational datasets with Python, NumPy, and Streamlit.",
    },
    {
      title: "Learning & Productivity Tools",
      note: "Building study tools, natural-language interfaces, and small utilities I actually use.",
    },
  ],
  bio: {
    heroStatement:
      "Final-year Computer Engineering student building full-stack web apps, AI integrations, and data tools.",
    summary:
      "I study Computer Engineering at the University of Benin (UNIBEN). Most of my work sits around backend and full-stack web development, applied AI APIs, browser test automation, and data analysis with Python.",
    philosophicalNote:
      "I prefer software that is straightforward to use, clear about what it does, and built to solve a real problem.",
  },
  skills: [
    {
      category: "Programming & Web",
      subtitle: "Languages & interfaces",
      description:
        "Core languages and web technologies used across full-stack apps, hackathon builds, and scripts.",
      skills: [
        { name: "JavaScript", verified: true, level: "Web apps, Node.js, and test scripts" },
        { name: "TypeScript", verified: true, level: "Type-safe Next.js apps and database schemas" },
        { name: "Python (basic)", verified: true, level: "Data analysis with NumPy and backend scripts" },
        { name: "React & Next.js", verified: true, level: "App Router, UI components, and API routes" },
        { name: "Node.js", verified: true, level: "Backend logic and automation scripts" },
        { name: "HTML & CSS", verified: true, level: "Semantic markup and responsive layouts" },
      ],
    },
    {
      category: "Databases & Tooling",
      subtitle: "Persistence & workflow",
      description: "Relational databases, ORM modeling, version control, and browser testing tools.",
      skills: [
        { name: "PostgreSQL", verified: true, level: "Relational schemas for users, decks, and review logs" },
        { name: "Prisma", verified: true, level: "Type-safe migrations and queries" },
        { name: "Neon", verified: true, level: "Serverless PostgreSQL hosting" },
        { name: "NextAuth", verified: true, level: "User registration and credentials sign-in" },
        { name: "Git & GitHub", verified: true, level: "Version control and collaboration" },
        { name: "Playwright", verified: true, level: "Automated end-to-end browser testing" },
      ],
    },
    {
      category: "Applied AI & Blockchain",
      subtitle: "Model & contract integrations",
      description: "APIs and developer tools used across hackathon prototypes and study apps.",
      skills: [
        { name: "Google Gemini API", verified: true, level: "Natural-language intent parsing and extraction" },
        { name: "Groq API", verified: true, level: "Fast LLM inference for flashcard and study tools" },
        { name: "OpenRouter", verified: true, level: "Model routing for AI browser testing" },
        { name: "Passmark", verified: true, level: "Natural-language AI-assisted browser testing" },
        { name: "Hardhat & X Layer", verified: true, level: "Smart-contract setup and on-chain execution" },
      ],
    },
    {
      category: "Data & Exploration",
      subtitle: "Numerical study",
      description: "Working with numerical datasets and documenting what I find.",
      skills: [
        { name: "NumPy", verified: true, level: "Array computation and masking on field records" },
        { name: "Data Cleaning", verified: true, level: "Separating active readings from shut-in gaps" },
        { name: "Technical Writing", verified: true, level: "Writing up implementation and testing notes" },
      ],
    },
  ],
  education: [
    {
      institution: "University of Benin (UNIBEN)",
      degree: "Bachelor of Engineering (B.Eng.), Computer Engineering",
      faculty: "Faculty of Engineering",
      status: "Final Year · Currently Enrolled",
      period: "2023 – 2027 (Expected)",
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
      role: "SIWES Trainee, ICT Department",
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

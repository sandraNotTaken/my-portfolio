export interface Project {
  slug: string;
  title: string;
  categoryLabel: string;
  subtitle: string;
  brief: string;
  domain: string;
  role: string;
  timeline: string;
  statusBadge: "Active Investigation" | "In Development" | "Prototype & Architecture";
  statusLabel: string;
  statusSummary: string;
  technologies: { name: string; role: string }[];
  links: {
    github?: string;
    liveDemo?: string;
    article?: string;
    visibilityNote?: string;
  };
  screenshots?: {
    src: string;
    alt: string;
    caption: string;
  }[];
  highlights: string[];
  problemStatement: string;
  motivation: string;
  technicalDecisions: {
    decision: string;
    rationale: string;
    tradeoffs: string;
  }[];
  architecture: {
    summary: string;
    components: { name: string; purpose: string; status: "Working" | "Prototype" | "Planned" }[];
  };
  implementationStatus: {
    working: string[];
    prototypes: string[];
    planned: string[];
  };
  challengesAndLessons: {
    challenge: string;
    lesson: string;
  }[];
  futureImprovements: string[];
}

export const PROJECTS: Project[] = [
  {
    slug: "synapse-learning-platform",
    title: "Synapse",
    categoryLabel: "Learning Systems",
    subtitle: "Full-stack spaced-repetition learning platform powered by SM-2 and AI study tools",
    brief:
      "A personal full-stack learning platform featuring PDF-to-flashcard generation, SM-2 spaced-repetition scheduling, a review-forecast calendar, practice exams, a Feynman-style concept explanation tool, and a Pomodoro focus workspace.",
    domain: "Full-Stack Web",
    role: "Creator & Full-Stack Developer",
    timeline: "Personal Project · In Development",
    statusBadge: "In Development",
    statusLabel: "Building",
    statusSummary:
      "Built with Next.js, TypeScript, PostgreSQL, Prisma, Neon, NextAuth, and the Groq API. User registration and credentials-based login are implemented along with core study tools; Google sign-in remains in development.",
    technologies: [
      { name: "Next.js", role: "Full-stack App Router & API endpoints" },
      { name: "TypeScript", role: "End-to-end type safety" },
      { name: "PostgreSQL & Neon", role: "Serverless relational database" },
      { name: "Prisma", role: "Schema modeling & typed queries" },
      { name: "NextAuth", role: "Registration & credentials authentication" },
      { name: "Groq API", role: "PDF-to-flashcard & study assistance" },
    ],
    links: {
      github: "https://github.com/sandraNotTaken/synapse",
      liveDemo: "https://synapse-murex-sigma.vercel.app",
    },
    screenshots: [
      {
        src: "/projects/synapse-learning-platform/study-lounge.jpg",
        alt: "Synapse Study Lounge dashboard showing Focus Mode, daily 60-minute study goal, 25:00 Pomodoro timer, courses summary, and Exam Countdown & Revision Plan",
        caption:
          "Study Lounge dashboard — Focus Mode sidebar, daily goal tracking, 25:00 Pomodoro timer, and Exam Countdown & Revision Plan.",
      },
      {
        src: "/projects/synapse-learning-platform/signin.jpg",
        alt: "Synapse authentication screen with credentials sign-in form, Google sign-in button, and Study Space Preview panel",
        caption:
          "Authentication & Study Space Preview — credentials login flow and workspace overview.",
      },
      {
        src: "/projects/synapse-learning-platform/security-settings.jpg",
        alt: "Synapse Settings and Analytics view showing Security and Data Privacy options, Two-Factor Authentication configuration, and CPE 481 Numerical Methods course navigation",
        caption:
          "Settings & Analytics — security controls, 2FA configuration, and course navigation (CPE 481 Numerical Methods).",
      },
    ],
    highlights: [
      "PDF-to-flashcard generation paired with SM-2 spaced-repetition review scheduling and a review-forecast calendar.",
      "Includes practice exams, a Feynman-style concept explanation tool, and a Pomodoro focus workspace.",
      "Implemented user registration and credentials-based login backed by PostgreSQL, Prisma, and Neon.",
      "Honest status: Google sign-in remains in development while credentials authentication is active.",
    ],
    problemStatement:
      "Studying technical subjects often means switching awkwardly between static PDFs, scattered flashcards, timers, and self-testing notes. Without scheduled recall, newly learned concepts fade quickly before exams or real-world application.",
    motivation:
      "I wanted one calm, cohesive workspace where reading material can become scheduled recall cards, practice exams, and Feynman explanations without noisy distractions.",
    technicalDecisions: [
      {
        decision: "Next.js App Router with PostgreSQL (Neon) and Prisma",
        rationale: "Provides a clean full-stack architecture where authentication, PDF processing, and spaced-repetition state stay strongly typed from database schema to UI.",
        tradeoffs: "Requires disciplined separation between server mutations and interactive study components.",
      },
      {
        decision: "Classic SM-2 review scheduling + review-forecast calendar",
        rationale: "SM-2 computes deterministic review intervals while allowing learners to see upcoming review load on a calendar ahead of time.",
        tradeoffs: "Simpler than adaptive neural schedulers, yet transparent and predictable to debug.",
      },
      {
        decision: "Shipping credentials login first while iterating on Google OAuth",
        rationale: "Implementing registration and email/password login via NextAuth unlocked full user-scoped decks and study sessions immediately.",
        tradeoffs: "Google sign-in remains in development as an upcoming convenience enhancement.",
      },
    ],
    architecture: {
      summary:
        "Learners sign in via NextAuth credentials to access private PostgreSQL-backed decks on Neon, turn PDFs into flashcards via Groq, and study using SM-2 scheduling, practice exams, Feynman prompts, and Pomodoro timing.",
      components: [
        {
          name: "Registration & Credentials Auth",
          purpose: "User sign-up and credentials-based login managed through NextAuth and Prisma.",
          status: "Working",
        },
        {
          name: "SM-2 Scheduler & Forecast Calendar",
          purpose: "Calculates next review dates and visualizes upcoming card load.",
          status: "Working",
        },
        {
          name: "PDF-to-Flashcard & Study Tools",
          purpose: "Generates cards from PDFs alongside practice exams, Feynman explanations, and Pomodoro workspace.",
          status: "Working",
        },
        {
          name: "Google Sign-In Integration",
          purpose: "OAuth provider configuration and account linking.",
          status: "Prototype",
        },
      ],
    },
    implementationStatus: {
      working: [
        "User registration and credentials-based login with NextAuth.",
        "PDF-to-flashcard generation, SM-2 review scheduling, and review-forecast calendar.",
        "Practice exams, Feynman-style concept explanation tool, and Pomodoro focus workspace.",
      ],
      prototypes: [
        "Google OAuth sign-in flow (currently in development).",
      ],
      planned: [
        "Polished mobile study gestures and expanded deck import/export formats.",
      ],
    },
    challengesAndLessons: [
      {
        challenge: "Coordinating multiple study modes (flashcards, practice exams, Feynman tool, Pomodoro) in one interface.",
        lesson: "Keeping each tool anchored around the user's shared deck and PostgreSQL schema stops the workspace from feeling fragmented.",
      },
      {
        challenge: "Handling timezones cleanly on review-forecast calendars.",
        lesson: "Normalizing UTC timestamps in PostgreSQL and resolving local day boundaries consistently avoids off-by-one review days.",
      },
    ],
    futureImprovements: [
      "Complete Google sign-in integration alongside existing credentials login.",
      "Add deck sharing and richer keyboard-driven study shortcuts.",
    ],
  },
  {
    slug: "intentx-x-intent-engine",
    title: "IntentX (X-Intent Engine)",
    categoryLabel: "Applied AI & Web3",
    subtitle: "Natural-language interface translating user goals into smart-contract actions",
    brief:
      "Built for the BuildX AI Season Hackathon (2026). An application that interprets natural-language user goals via the Google Gemini API and connects them to smart-contract actions using Hardhat on X Layer.",
    domain: "Applied AI & Blockchain",
    role: "Technical Lead (collaborated with 1 teammate handling social media)",
    timeline: "BuildX AI Season Hackathon · 2026",
    statusBadge: "Active Investigation",
    statusLabel: "Hackathon Build",
    statusSummary:
      "Built during the BuildX AI Season Hackathon (2026). Led all technical development—integrating Gemini API intent parsing with Hardhat smart contracts deployed on X Layer.",
    technologies: [
      { name: "Next.js", role: "User interface & intent workflow" },
      { name: "Google Gemini API", role: "Natural-language goal parsing" },
      { name: "Hardhat", role: "Smart-contract development & deployment" },
      { name: "X Layer", role: "Target blockchain execution layer" },
    ],
    links: {
      github: "https://github.com/sandraNotTaken/x-intent-engine",
    },
    screenshots: [
      {
        src: "/projects/intentx-x-intent-engine/strategy-desk.jpg",
        alt: "IntentX Protocol Strategy Execution Desk showing natural-language strategy editor, preset prompts, Execution Telemetry Logs, Active Strategies Board, and X Layer Testnet indicator",
        caption:
          "Strategy Execution Desk — natural-language strategy editor, preset policy prompts, execution telemetry logs, and X Layer testnet status.",
      },
    ],
    highlights: [
      "Built for the BuildX AI Season Hackathon, 2026, leading full technical development.",
      "Interprets plain-English user goals with Gemini API and maps them to structured smart-contract actions.",
      "Implemented smart-contract integration using Hardhat on X Layer.",
    ],
    problemStatement:
      "Interacting with blockchain smart contracts usually requires navigating unfamiliar transaction parameters, addresses, and technical terminology, creating friction for everyday users.",
    motivation:
      "During the BuildX AI Season Hackathon, I wanted to test whether natural language could serve as a clearer front door to smart-contract interactions without hiding what action is being triggered.",
    technicalDecisions: [
      {
        decision: "Gemini API for structured intent extraction before contract calls",
        rationale: "Separating natural-language interpretation from deterministic Hardhat contract execution keeps on-chain actions predictable.",
        tradeoffs: "Requires careful schema validation between parsed AI intent and contract parameters.",
      },
      {
        decision: "Hardhat integration targeting X Layer",
        rationale: "Hardhat offered fast iteration, testing, and clear contract integration within a tight hackathon timeline.",
        tradeoffs: "Focused on core hackathon flows rather than broad multi-chain coverage.",
      },
    ],
    architecture: {
      summary:
        "A Next.js frontend captures a user's plain-language goal, parses the intent into structured parameters via the Gemini API, and connects to Hardhat-managed smart contracts on X Layer.",
      components: [
        {
          name: "Next.js Intent Interface",
          purpose: "Accepts natural-language user goals and previews parsed actions.",
          status: "Working",
        },
        {
          name: "Gemini Intent Parser",
          purpose: "Extracts structured action types and parameters from text.",
          status: "Working",
        },
        {
          name: "Hardhat & X Layer Integration",
          purpose: "Connects verified intent payloads to smart-contract actions.",
          status: "Working",
        },
      ],
    },
    implementationStatus: {
      working: [
        "Natural-language goal input and Gemini API intent parsing.",
        "Smart-contract integration built with Hardhat on X Layer.",
      ],
      prototypes: [
        "Expanded safety confirmations before transaction dispatch.",
      ],
      planned: [
        "Support for a wider catalog of contract templates and clearer error recovery.",
      ],
    },
    challengesAndLessons: [
      {
        challenge: "Owning end-to-end technical execution under hackathon time pressure while a teammate handled social media.",
        lesson: "Keeping the contract scope tight and validating Gemini outputs early kept the core integration working end to end.",
      },
    ],
    futureImprovements: [
      "Add transaction simulation previews before signing on X Layer.",
    ],
  },
  {
    slug: "ai-automated-web-testing-suite",
    title: "AI-Powered Automated Web Testing Suite",
    categoryLabel: "Testing & Automation",
    subtitle: "Hybrid browser testing pairing Playwright with AI-assisted natural-language execution",
    brief:
      "Built for the Breaking Apps Hackathon (2026). Explored a hybrid testing workflow combining conventional Playwright automation with Passmark's natural-language test execution and OpenRouter to examine Hoppscotch navigation, interface behavior, and stability.",
    domain: "Automated Browser Testing",
    role: "Developer & Technical Author",
    timeline: "Breaking Apps Hackathon · 2026",
    statusBadge: "Active Investigation",
    statusLabel: "Published Study",
    statusSummary:
      "Built and documented during the Breaking Apps Hackathon (2026), combining Playwright scripts with Passmark natural-language browser execution and publishing a technical article on the findings.",
    technologies: [
      { name: "JavaScript", role: "Test scripts & orchestration" },
      { name: "Node.js", role: "Runtime environment" },
      { name: "Playwright", role: "Deterministic browser automation" },
      { name: "Passmark", role: "Natural-language AI test execution" },
      { name: "OpenRouter", role: "LLM model routing for test steps" },
    ],
    links: {
      github: "https://github.com/sandraNotTaken/MY--HACKATHON-TESTS",
      article: "https://sandyyyyy.hashnode.dev/my-first-ai-powered-test-suite-with-passmark",
    },
    highlights: [
      "Built for the Breaking Apps Hackathon, 2026.",
      "Combined deterministic Playwright assertions with Passmark natural-language browser testing.",
      "Examined Hoppscotch navigation, interface behavior, and stability under real user flows.",
      "Documented the hybrid approach and implementation challenges in a published technical article.",
    ],
    problemStatement:
      "Conventional end-to-end tests are fast and deterministic but brittle when UI selectors shift, while purely AI-driven browser agents can be slower or less predictable on strict regressions.",
    motivation:
      "Testing Hoppscotch during the Breaking Apps Hackathon offered a practical way to compare where Playwright excels and where natural-language test execution via Passmark helps explore edge-case UI behavior.",
    technicalDecisions: [
      {
        decision: "Hybrid Playwright + Passmark + OpenRouter architecture",
        rationale: "Using Playwright for repeatable baseline paths and Passmark for natural-language exploratory steps balances speed with flexibility.",
        tradeoffs: "Requires managing non-deterministic LLM timing alongside strict browser assertions.",
      },
    ],
    architecture: {
      summary:
        "Node.js coordinates conventional Playwright browser suites alongside Passmark natural-language test runs routed through OpenRouter to probe Hoppscotch workflows.",
      components: [
        {
          name: "Playwright Core Suite",
          purpose: "Deterministic navigation and UI assertion checks.",
          status: "Working",
        },
        {
          name: "Passmark + OpenRouter Runner",
          purpose: "Executes natural-language browser test scenarios against Hoppscotch.",
          status: "Working",
        },
        {
          name: "Technical Write-up",
          purpose: "Documents architecture choices and implementation challenges.",
          status: "Working",
        },
      ],
    },
    implementationStatus: {
      working: [
        "Playwright automation scripts and Passmark natural-language execution against Hoppscotch.",
        "Published technical article detailing the approach and challenges encountered.",
      ],
      prototypes: [
        "Unified reporting comparing deterministic vs. AI-assisted test runs.",
      ],
      planned: [
        "CI runner templates and automatic failure trace summaries.",
      ],
    },
    challengesAndLessons: [
      {
        challenge: "Diagnosing flakiness and timing differences between scripted Playwright locators and AI-driven steps.",
        lesson: "Documenting where AI-assisted steps help exploration—and where deterministic Playwright remains irreplaceable—clarified real-world QA trade-offs.",
      },
    ],
    futureImprovements: [
      "Add structured diff reporting comparing selector-based and natural-language test coverage.",
    ],
  },
  {
    slug: "volve-production-data-analyzer",
    title: "Volve Production Data Analyzer",
    categoryLabel: "Data & Computation",
    subtitle: "Exploring real-world North Sea oilfield records with Python and NumPy",
    brief:
      "An ongoing data exploration project studying Equinor's public Volve oilfield dataset—learning how to clean daily well production logs, separate shut-in periods from flowing days, and structure sensor measurements using Python and NumPy.",
    domain: "Data Analysis",
    role: "Sole Author & Analyst",
    timeline: "Ongoing Exploration",
    statusBadge: "Active Investigation",
    statusLabel: "Exploring",
    statusSummary:
      "Currently in exploratory data analysis—cleaning daily well records, handling zero-flow periods, and structuring NumPy arrays without inventing predictive claims.",
    technologies: [
      { name: "Python", role: "Data parsing & analysis scripts" },
      { name: "NumPy", role: "Array operations & boolean masking" },
      { name: "Streamlit", role: "Interactive web interface & dataset uploader" },
      { name: "Plotly", role: "Interactive Voidage Replacement Ratio (VRR) charts" },
      { name: "Jupyter Notebook", role: "Exploratory working notes" },
    ],
    links: {
      liveDemo: "https://volve-project-analyzer.streamlit.app",
      visibilityNote: "Private / Local exploration",
    },
    screenshots: [
      {
        src: "/projects/volve-production-data-analyzer/dashboard.jpg",
        alt: "Volve Production Analyzer Dashboard showing Field Performance Overview metrics for Cumulative Oil, Cumulative Gas, Produced Water, and Voidage Replacement (VRR)",
        caption:
          "Production Analyzer Dashboard — Field Performance Overview tracking cumulative oil, gas, produced water, water cut, and Voidage Replacement Ratio (VRR) for Volve Field (Block 15/9).",
      },
      {
        src: "/projects/volve-production-data-analyzer/cumulative-production.jpg",
        alt: "Volve Field Cumulative Production and Water Injection multi-series chart plotting cumulative oil, produced water, water injected, and gas from 2008 to 2016",
        caption:
          "Cumulative Production and Water Injection — multi-series chart comparing liquid volumes (Million Sm³) and gas volume (Billion Sm³) over time.",
      },
      {
        src: "/projects/volve-production-data-analyzer/vrr-chart.jpg",
        alt: "Volve Production Data Analyzer Streamlit interface showing a Voidage Replacement Ratio (VRR) chart of Cumulative Water Injected versus Cumulative Liquids Produced",
        caption:
          "Voidage Replacement Ratio (VRR) — tracking actual cumulative water injection against the 1:1 liquid voidage balance line.",
      },
      {
        src: "/projects/volve-production-data-analyzer/upload-dataset.png",
        alt: "Volve Production Data Analyzer sidebar showing Default Dataset (Volve Field Demo) and Upload Custom Dataset options accepting CSV, XLSX, and XLS files",
        caption:
          "Dataset Source selector — switching between the default Volve Field Demo dataset and custom CSV, XLSX, or XLS production file uploads.",
      },
    ],
    highlights: [
      "Works directly with daily production and operating logs from the public Volve oilfield dataset.",
      "Focuses on distinguishing scheduled well shut-ins from true sensor dropouts.",
      "Presents findings honestly as an evolving study without invented metrics or forecasts.",
    ],
    problemStatement:
      "Real industrial datasets rarely arrive clean. Daily oilfield logs include maintenance shut-ins, zero-flow intervals, and missing readings that skew statistics if averaged blindly.",
    motivation:
      "I wanted to move beyond tidy classroom CSVs and learn how computation meets messy physical sensor histories.",
    technicalDecisions: [
      {
        decision: "Starting with raw NumPy arrays and explicit boolean masks",
        rationale: "Working directly with array shapes and shut-in masks keeps every assumption transparent.",
        tradeoffs: "Requires more explicit indexing upfront, yet prevents silent distortion.",
      },
    ],
    architecture: {
      summary:
        "Raw daily CSV records flow through normalization into vectorized NumPy boolean masks that separate flowing days from shut-ins.",
      components: [
        {
          name: "Record Reader & Normalizer",
          purpose: "Loads daily production columns into aligned Python and NumPy structures.",
          status: "Working",
        },
        {
          name: "Regime Masking Filter",
          purpose: "Separates active production days, shut-in intervals, and missing sensor gaps.",
          status: "Working",
        },
        {
          name: "Interactive Visualization Layer",
          purpose: "Planned visual charts for comparing well behavior over time.",
          status: "Planned",
        },
      ],
    },
    implementationStatus: {
      working: [
        "Loading daily Volve production logs into structured NumPy arrays.",
        "Boolean filtering to isolate active production days from shut-in periods.",
        "Streamlit Production Analyzer Dashboard displaying Field Performance Overview metrics (cumulative oil, gas, produced water, water cut, and VRR).",
        "Interactive Cumulative Production & Water Injection chart, Voidage Replacement Ratio (VRR) tracking, and Default Dataset / Custom CSV & Excel upload.",
      ],
      prototypes: [
        "Early scripts inspecting oil, gas, and pressure columns over time.",
      ],
      planned: [
        "Clean multi-well comparison views and embedded visual plots.",
      ],
    },
    challengesAndLessons: [
      {
        challenge: "Zeroes and missing entries that reflect real valve closures rather than missing data.",
        lesson: "Understanding what the physical system was doing on each day matters before writing any calculation.",
      },
    ],
    futureImprovements: [
      "Document clear data-quality checks and reproducible visual notebooks.",
    ],
  },
  {
    slug: "sandydesk-automation",
    title: "SandyDesk",
    categoryLabel: "Applied AI",
    subtitle: "Exploring an AI receptionist and local business automation workflow",
    brief:
      "An experimental automation project pairing a conversational intake concept with a Python backend, Gemini API exploration, and local business lookup via the Google Maps Places API. Some functionality remains in progress.",
    domain: "Applied AI",
    role: "Creator & System Designer",
    timeline: "Prototype Phase",
    statusBadge: "Prototype & Architecture",
    statusLabel: "Prototype",
    statusSummary:
      "Early Python experiments with the Gemini API and Google Maps Places API are working as standalone scripts. Full end-to-end receptionist UI and automation remain unfinished.",
    technologies: [
      { name: "Python", role: "Backend scripting & API calls" },
      { name: "Gemini API", role: "Conversational intent exploration" },
      { name: "Google Maps Places API", role: "Business discovery & lead lookup" },
      { name: "Conversational UI", role: "Planned client intake interface" },
    ],
    links: {
      visibilityNote: "Private / Local exploration",
    },
    highlights: [
      "Uses Google Maps Places API in Python to look up real local business records.",
      "Explores Gemini prompts for structured responses instead of unguided chat.",
      "Clearly separates working API scripts from unfinished UI and scheduling flows.",
    ],
    problemStatement:
      "Small businesses spend hours answering repetitive customer inquiries and gathering local leads, while unguided AI chatbots risk inventing details.",
    motivation:
      "I wanted to see how Gemini could handle visitor intent cleanly while relying on authoritative APIs for factual business information.",
    technicalDecisions: [
      {
        decision: "Separating Gemini intent parsing from Google Places API lookups",
        rationale: "The language model interprets what a visitor needs while Google Places supplies verified addresses and business details.",
        tradeoffs: "More modular wiring required, yet far safer against hallucinated facts.",
      },
    ],
    architecture: {
      summary:
        "A modular Python flow where conversational text is interpreted with Gemini, checked in Python, and paired with Google Maps Places API lookups.",
      components: [
        {
          name: "Gemini Intent Experiments",
          purpose: "Explores extracting structured inquiry fields from natural messages.",
          status: "Working",
        },
        {
          name: "Places API Lead Script",
          purpose: "Queries local business details from Google Maps.",
          status: "Working",
        },
        {
          name: "Live Receptionist Interface",
          purpose: "Client-facing conversational UI and scheduling handoff.",
          status: "Planned",
        },
      ],
    },
    implementationStatus: {
      working: [
        "Python scripts querying the Google Maps Places API for business leads.",
        "Gemini API exploration extracting structured intent from sample messages.",
      ],
      prototypes: [
        "Early Python backend routing drafts linking prompts and lookup steps.",
      ],
      planned: [
        "Full conversational web interface and automated appointment handoff.",
      ],
    },
    challengesAndLessons: [
      {
        challenge: "Preventing language models from guessing factual business details.",
        lesson: "Separating intent understanding from authoritative API lookups keeps automation trustworthy.",
      },
    ],
    futureImprovements: [
      "Connect the Python backend to a lightweight conversational web interface.",
    ],
  },
];

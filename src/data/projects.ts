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
      "A full-stack study app I am building with PDF-to-flashcard generation, SM-2 spaced repetition, a review-forecast calendar, practice exams, a Feynman explanation tool, and a Pomodoro timer.",
    domain: "Full-Stack Web",
    role: "Creator & Full-Stack Developer",
    timeline: "Personal Project · In Development",
    statusBadge: "In Development",
    statusLabel: "Building",
    statusSummary:
      "Built with Next.js, TypeScript, PostgreSQL, Prisma, Neon, NextAuth, and the Groq API. Registration, email/password sign-in, and the core study tools are working. Google sign-in is still in progress.",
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
          "Study Lounge dashboard: Focus Mode sidebar, daily goal tracking, 25:00 Pomodoro timer, and Exam Countdown & Revision Plan.",
      },
      {
        src: "/projects/synapse-learning-platform/signin.jpg",
        alt: "Synapse authentication screen with credentials sign-in form, Google sign-in button, and Study Space Preview panel",
        caption:
          "Sign-in screen and Study Space Preview panel.",
      },
      {
        src: "/projects/synapse-learning-platform/security-settings.jpg",
        alt: "Synapse Settings and Analytics view showing Security and Data Privacy options, Two-Factor Authentication configuration, and CPE 481 Numerical Methods course navigation",
        caption:
          "Settings & Analytics: security controls, 2FA setup, and course navigation (CPE 481 Numerical Methods).",
      },
    ],
    highlights: [
      "PDF-to-flashcard generation paired with SM-2 spaced-repetition review scheduling and a review-forecast calendar.",
      "Includes practice exams, a Feynman explanation tool, and a Pomodoro timer.",
      "User registration and email/password login backed by PostgreSQL, Prisma, and Neon.",
      "Google OAuth sign-in is still in development while credentials login is active.",
    ],
    problemStatement:
      "When studying engineering courses, my notes, PDFs, flashcards, and timers usually end up spread across different apps. Without scheduled review, it is easy to forget material a few days after reading it.",
    motivation:
      "I wanted one study app where I could upload a PDF, turn it into spaced-repetition flashcards, run practice exams, and time my sessions in the same place.",
    technicalDecisions: [
      {
        decision: "Next.js App Router with PostgreSQL (Neon) and Prisma",
        rationale: "Keeps authentication, PDF processing, and spaced-repetition data typed from the database schema to the UI.",
        tradeoffs: "Requires keeping server mutations separated from interactive study components.",
      },
      {
        decision: "SM-2 review scheduling + review-forecast calendar",
        rationale: "SM-2 calculates predictable review intervals and lets you see upcoming daily card volume ahead of time.",
        tradeoffs: "Simpler than adaptive ML schedulers, but easy to inspect and debug.",
      },
      {
        decision: "Shipping credentials login first while finishing Google OAuth",
        rationale: "Getting registration and email/password sign-in working with NextAuth let me test private user decks and study history right away.",
        tradeoffs: "Google sign-in is still in progress.",
      },
    ],
    architecture: {
      summary:
        "Users sign in with NextAuth credentials to open their PostgreSQL-backed decks on Neon, turn PDFs into flashcards with Groq, and study using SM-2 scheduling, practice exams, Feynman prompts, and a Pomodoro timer.",
      components: [
        {
          name: "Registration & Credentials Auth",
          purpose: "User sign-up and email/password login handled through NextAuth and Prisma.",
          status: "Working",
        },
        {
          name: "SM-2 Scheduler & Forecast Calendar",
          purpose: "Calculates next review dates and plots upcoming card load.",
          status: "Working",
        },
        {
          name: "PDF-to-Flashcard & Study Tools",
          purpose: "Generates cards from PDFs alongside practice exams, Feynman explanations, and the Pomodoro timer.",
          status: "Working",
        },
        {
          name: "Google Sign-In Integration",
          purpose: "OAuth provider setup and account linking.",
          status: "Prototype",
        },
      ],
    },
    implementationStatus: {
      working: [
        "User registration and credentials-based login with NextAuth.",
        "PDF-to-flashcard generation, SM-2 review scheduling, and review-forecast calendar.",
        "Practice exams, Feynman explanation tool, and Pomodoro focus workspace.",
      ],
      prototypes: [
        "Google OAuth sign-in flow (in development).",
      ],
      planned: [
        "Mobile study gestures and more deck import/export options.",
      ],
    },
    challengesAndLessons: [
      {
        challenge: "Fitting flashcards, practice exams, Feynman prompts, and a Pomodoro timer into one layout.",
        lesson: "Keeping every feature tied to the same course and deck tables in PostgreSQL prevented the app from feeling disjointed.",
      },
      {
        challenge: "Handling timezones reliably on the review-forecast calendar.",
        lesson: "Storing UTC timestamps in PostgreSQL and resolving local day boundaries consistently prevented off-by-one review days.",
      },
    ],
    futureImprovements: [
      "Finish Google sign-in integration alongside credentials login.",
      "Add deck sharing and keyboard shortcuts for faster reviews.",
    ],
  },
  {
    slug: "intentx-x-intent-engine",
    title: "IntentX (X-Intent Engine)",
    categoryLabel: "Applied AI & Web3",
    subtitle: "Natural-language interface translating user goals into smart-contract actions",
    brief:
      "Built for the BuildX AI Season Hackathon (2026). Takes plain-English goals, parses them with the Google Gemini API, and connects them to smart-contract actions built with Hardhat on X Layer.",
    domain: "Applied AI & Blockchain",
    role: "Technical Lead (teammate handled social media)",
    timeline: "BuildX AI Season Hackathon · 2026",
    statusBadge: "Active Investigation",
    statusLabel: "Hackathon Build",
    statusSummary:
      "Built during the BuildX AI Season Hackathon (2026). I handled the technical implementation, connecting Gemini API intent parsing to Hardhat smart contracts on X Layer.",
    technologies: [
      { name: "Next.js", role: "User interface & intent workflow" },
      { name: "Google Gemini API", role: "Natural-language goal parsing" },
      { name: "Hardhat", role: "Smart-contract setup & deployment" },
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
          "Strategy Execution Desk: natural-language strategy editor, preset prompts, execution telemetry logs, and X Layer testnet status.",
      },
    ],
    highlights: [
      "Built for the BuildX AI Season Hackathon (2026), leading all technical development.",
      "Uses the Gemini API to turn plain-English goals into structured smart-contract parameters.",
      "Connected smart-contract actions using Hardhat on X Layer.",
    ],
    problemStatement:
      "Calling blockchain smart contracts directly usually means dealing with contract addresses, raw parameters, and unfamiliar interfaces.",
    motivation:
      "For the BuildX AI Season Hackathon, I wanted to see how well plain-English input could map to smart-contract actions while still showing the user what would run on-chain.",
    technicalDecisions: [
      {
        decision: "Using the Gemini API for structured intent extraction before contract calls",
        rationale: "Separating natural-language parsing from Hardhat contract execution keeps on-chain actions predictable.",
        tradeoffs: "Requires strict schema checks between the parsed AI output and contract inputs.",
      },
      {
        decision: "Hardhat setup targeting X Layer",
        rationale: "Hardhat let me iterate, test, and deploy contract integrations quickly within a hackathon deadline.",
        tradeoffs: "Scoped to the main hackathon flows instead of multi-chain support.",
      },
    ],
    architecture: {
      summary:
        "A Next.js UI accepts a user's plain-English instruction, parses the parameters through the Gemini API, and connects them to Hardhat-managed smart contracts on X Layer.",
      components: [
        {
          name: "Next.js Intent Interface",
          purpose: "Takes natural-language goals and previews the parsed actions.",
          status: "Working",
        },
        {
          name: "Gemini Intent Parser",
          purpose: "Extracts structured action types and parameters from text.",
          status: "Working",
        },
        {
          name: "Hardhat & X Layer Integration",
          purpose: "Connects validated payloads to smart-contract calls.",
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
        "Extra confirmation checks before dispatching transactions.",
      ],
      planned: [
        "More contract templates and clearer error handling.",
      ],
    },
    challengesAndLessons: [
      {
        challenge: "Handling all technical build tasks alone under hackathon time limits while a teammate managed social media.",
        lesson: "Keeping the contract scope focused and validating Gemini outputs early kept the core flow working end to end.",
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
    subtitle: "Hybrid browser testing pairing Playwright with AI-assisted natural-language runs",
    brief:
      "Built for the Breaking Apps Hackathon (2026). Paired standard Playwright scripts with Passmark and OpenRouter to test Hoppscotch's navigation, UI behavior, and stability.",
    domain: "Automated Browser Testing",
    role: "Developer & Technical Author",
    timeline: "Breaking Apps Hackathon · 2026",
    statusBadge: "Active Investigation",
    statusLabel: "Published Study",
    statusSummary:
      "Built during the Breaking Apps Hackathon (2026) and written up in a Hashnode article covering what worked and what broke.",
    technologies: [
      { name: "JavaScript", role: "Test scripts & setup" },
      { name: "Node.js", role: "Runtime environment" },
      { name: "Playwright", role: "Scripted browser automation" },
      { name: "Passmark", role: "Natural-language AI test execution" },
      { name: "OpenRouter", role: "Model routing for AI test steps" },
    ],
    links: {
      github: "https://github.com/sandraNotTaken/MY--HACKATHON-TESTS",
      article: "https://sandyyyyy.hashnode.dev/my-first-ai-powered-test-suite-with-passmark",
    },
    highlights: [
      "Built for the Breaking Apps Hackathon (2026).",
      "Combined scripted Playwright checks with Passmark natural-language browser tests.",
      "Tested Hoppscotch's navigation, UI behavior, and stability across user flows.",
      "Wrote up the setup and testing issues in a technical article on Hashnode.",
    ],
    problemStatement:
      "Standard end-to-end tests are fast and repeatable, but they break easily when page selectors change. Pure AI browser agents handle UI changes better, but they can be slower and less consistent.",
    motivation:
      "Testing Hoppscotch during the hackathon was a good chance to compare scripted Playwright checks side by side with natural-language steps in Passmark.",
    technicalDecisions: [
      {
        decision: "Hybrid Playwright + Passmark + OpenRouter setup",
        rationale: "Using Playwright for core paths and Passmark for natural-language steps balances speed with flexibility.",
        tradeoffs: "Need to account for variable LLM response times alongside strict browser assertions.",
      },
    ],
    architecture: {
      summary:
        "Node.js runs Playwright test scripts alongside Passmark natural-language browser tests routed through OpenRouter against Hoppscotch.",
      components: [
        {
          name: "Playwright Core Suite",
          purpose: "Repeatable navigation and UI assertion checks.",
          status: "Working",
        },
        {
          name: "Passmark + OpenRouter Runner",
          purpose: "Runs natural-language browser test steps on Hoppscotch.",
          status: "Working",
        },
        {
          name: "Technical Write-up",
          purpose: "Documents setup choices and testing issues encountered.",
          status: "Working",
        },
      ],
    },
    implementationStatus: {
      working: [
        "Playwright automation scripts and Passmark natural-language runs against Hoppscotch.",
        "Published Hashnode article detailing the setup and challenges.",
      ],
      prototypes: [
        "Combined reporting comparing scripted vs. AI-assisted runs.",
      ],
      planned: [
        "CI runner templates and automatic failure trace summaries.",
      ],
    },
    challengesAndLessons: [
      {
        challenge: "Debugging flakiness and timing differences between Playwright locators and AI-driven steps.",
        lesson: "Running both side by side made it clear where natural-language testing helps with exploration and where scripted Playwright checks are still more reliable.",
      },
    ],
    futureImprovements: [
      "Add structured diff reporting comparing selector-based and natural-language coverage.",
    ],
  },
  {
    slug: "volve-production-data-analyzer",
    title: "Volve Production Data Analyzer",
    categoryLabel: "Data & Computation",
    subtitle: "Exploring real-world North Sea oilfield records with Python and NumPy",
    brief:
      "An ongoing data project using Equinor's public Volve oilfield dataset. Uses Python, NumPy, Streamlit, and Plotly to clean daily well records, separate shut-in periods from flowing days, and plot field production metrics.",
    domain: "Data Analysis",
    role: "Sole Author & Analyst",
    timeline: "Ongoing Exploration",
    statusBadge: "Active Investigation",
    statusLabel: "Exploring",
    statusSummary:
      "Currently focused on data cleaning, shut-in filtering, and interactive Streamlit charts for cumulative production and Voidage Replacement Ratio (VRR).",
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
          "Production Analyzer Dashboard: Field Performance Overview tracking cumulative oil, gas, produced water, water cut, and Voidage Replacement Ratio (VRR) for Volve Field (Block 15/9).",
      },
      {
        src: "/projects/volve-production-data-analyzer/cumulative-production.jpg",
        alt: "Volve Field Cumulative Production and Water Injection multi-series chart plotting cumulative oil, produced water, water injected, and gas from 2008 to 2016",
        caption:
          "Cumulative Production and Water Injection: chart comparing liquid volumes (Million Sm³) and gas volume (Billion Sm³) over time.",
      },
      {
        src: "/projects/volve-production-data-analyzer/vrr-chart.jpg",
        alt: "Volve Production Data Analyzer Streamlit interface showing a Voidage Replacement Ratio (VRR) chart of Cumulative Water Injected versus Cumulative Liquids Produced",
        caption:
          "Voidage Replacement Ratio (VRR): tracking actual cumulative water injection against the 1:1 liquid voidage balance line.",
      },
      {
        src: "/projects/volve-production-data-analyzer/upload-dataset.png",
        alt: "Volve Production Data Analyzer sidebar showing Default Dataset (Volve Field Demo) and Upload Custom Dataset options accepting CSV, XLSX, and XLS files",
        caption:
          "Dataset Source selector: switching between the Volve Field Demo dataset and custom CSV, XLSX, or XLS uploads.",
      },
    ],
    highlights: [
      "Reads daily production and operating logs from the public Volve oilfield dataset.",
      "Separates planned well shut-ins from actual sensor dropouts using NumPy boolean masks.",
      "Includes a Streamlit dashboard with cumulative production charts, VRR tracking, and custom CSV/Excel uploads.",
    ],
    problemStatement:
      "Real oilfield logs are messy. Daily records include maintenance shut-ins, zero-flow days, and missing sensor readings that skew averages if you process them blindly.",
    motivation:
      "I wanted to work with a real industrial dataset instead of clean classroom CSVs and see how Python and NumPy handle noisy time-series logs.",
    technicalDecisions: [
      {
        decision: "Using raw NumPy arrays and explicit boolean masks",
        rationale: "Working directly with array shapes and shut-in masks keeps every filtering rule easy to trace.",
        tradeoffs: "Takes more explicit indexing upfront, but avoids silent distortion in averages.",
      },
    ],
    architecture: {
      summary:
        "Daily CSV and Excel logs are cleaned into NumPy arrays, filtered by boolean masks to separate flowing days from shut-ins, and plotted in Streamlit with Plotly.",
      components: [
        {
          name: "Record Reader & Normalizer",
          purpose: "Loads daily production columns into aligned Python and NumPy arrays.",
          status: "Working",
        },
        {
          name: "Regime Masking Filter",
          purpose: "Separates active production days, shut-in intervals, and missing sensor gaps.",
          status: "Working",
        },
        {
          name: "Streamlit & Plotly Dashboard",
          purpose: "Displays field metrics, cumulative production, VRR tracking, and custom file uploads.",
          status: "Working",
        },
      ],
    },
    implementationStatus: {
      working: [
        "Loading daily Volve production logs into structured NumPy arrays.",
        "Boolean filtering to isolate active production days from shut-in periods.",
        "Streamlit Production Analyzer Dashboard with Field Performance Overview metrics (cumulative oil, gas, produced water, water cut, and VRR).",
        "Interactive Cumulative Production & Water Injection chart, VRR tracking, and Default Dataset / Custom CSV & Excel upload.",
      ],
      prototypes: [
        "Jupyter scripts inspecting pressure and oil/gas columns across individual wells.",
      ],
      planned: [
        "Well-by-well comparison views in the dashboard.",
      ],
    },
    challengesAndLessons: [
      {
        challenge: "Zeroes and blank entries caused by real valve closures rather than missing data.",
        lesson: "Checking what was actually happening in the well on a given day matters before writing any formula.",
      },
    ],
    futureImprovements: [
      "Add well-level filtering and cleaner data-quality summaries.",
    ],
  },
  {
    slug: "sandydesk-automation",
    title: "SandyDesk",
    categoryLabel: "Applied AI",
    subtitle: "Exploring an AI receptionist and local business automation workflow",
    brief:
      "An early-stage project exploring an AI receptionist and local business lookup tool using Python, the Gemini API, and the Google Maps Places API. Some parts are still unfinished.",
    domain: "Applied AI",
    role: "Creator & System Designer",
    timeline: "Prototype Phase",
    statusBadge: "Prototype & Architecture",
    statusLabel: "Prototype",
    statusSummary:
      "The Python scripts for Gemini intent extraction and Google Maps Places lookups work on their own. The receptionist UI and end-to-end scheduling flow are not built yet.",
    technologies: [
      { name: "Python", role: "Backend scripting & API calls" },
      { name: "Gemini API", role: "Conversational intent parsing" },
      { name: "Google Maps Places API", role: "Business discovery & lead lookup" },
      { name: "Conversational UI", role: "Planned client intake interface" },
    ],
    links: {
      visibilityNote: "Private / Local exploration",
    },
    highlights: [
      "Queries real local business details in Python through the Google Maps Places API.",
      "Uses Gemini prompts to extract structured inquiry fields instead of free-form chat.",
      "Currently split into standalone backend scripts while the web UI is still planned.",
    ],
    problemStatement:
      "Small businesses spend a lot of time answering repetitive customer messages and looking up local leads, while unguided chatbots can make up wrong details.",
    motivation:
      "I wanted to test separating intent parsing (with Gemini) from factual lookups (with Google Maps Places) so the system does not guess business information.",
    technicalDecisions: [
      {
        decision: "Separating Gemini intent parsing from Google Places API lookups",
        rationale: "The language model extracts what the user is asking for, while Google Places returns verified addresses and business listings.",
        tradeoffs: "Requires more modular wiring, but prevents hallucinated business details.",
      },
    ],
    architecture: {
      summary:
        "A modular Python workflow where incoming messages are parsed with Gemini, validated in Python, and paired with Google Maps Places API lookups.",
      components: [
        {
          name: "Gemini Intent Experiments",
          purpose: "Extracts structured inquiry fields from sample customer messages.",
          status: "Working",
        },
        {
          name: "Places API Lead Script",
          purpose: "Queries local business details from Google Maps.",
          status: "Working",
        },
        {
          name: "Live Receptionist Interface",
          purpose: "Client-facing chat UI and appointment handoff.",
          status: "Planned",
        },
      ],
    },
    implementationStatus: {
      working: [
        "Python scripts querying the Google Maps Places API for business leads.",
        "Gemini API script extracting structured intent from sample messages.",
      ],
      prototypes: [
        "Early Python routing connecting prompt parsing and lookup steps.",
      ],
      planned: [
        "Web chat interface and automated appointment handoff.",
      ],
    },
    challengesAndLessons: [
      {
        challenge: "Stopping language models from guessing factual business details.",
        lesson: "Keeping intent parsing separate from real API lookups keeps outputs reliable.",
      },
    ],
    futureImprovements: [
      "Connect the Python scripts to a simple web chat interface.",
    ],
  },
];

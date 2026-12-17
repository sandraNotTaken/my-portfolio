export interface NotebookEntry {
  slug: string;
  entryNo: string;
  title: string;
  subtitle: string;
  category: "Applied Mathematics" | "Data Engineering" | "Artificial Intelligence";
  date: string;
  readTime: string;
  abstract: string;
  content: {
    heading: string;
    paragraphs: string[];
    codeSnippet?: {
      language: string;
      code: string;
      caption: string;
    };
    annotation?: string;
  }[];
  relatedProjectSlug: string;
  tags: string[];
}

export const NOTEBOOK_ENTRIES: NotebookEntry[] = [
  {
    slug: "mathematical-mechanics-sm2-spaced-repetition",
    entryNo: "Note I",
    title: "Notes on Spaced Repetition and the SM-2 Algorithm",
    subtitle: "How a small recurrence formula schedules card reviews",
    category: "Applied Mathematics",
    date: "October 2026",
    readTime: "5 min read",
    abstract:
      "A look at Piotr Woźniak's SM-2 formula, how recall ratings adjust the Easiness Factor, and why clamping it at 1.3 stops hard cards from getting stuck.",
    relatedProjectSlug: "synapse-learning-platform",
    tags: ["Algorithms", "Learning", "SM-2", "TypeScript"],
    content: [
      {
        heading: "Why spaced timing matters",
        paragraphs: [
          "Most study material fades quickly if you never come back to it. Spaced repetition relies on a practical idea: instead of reviewing everything every day, you schedule each card right before you are likely to forget it.",
          "Piotr Woźniak introduced SM-2 in 1987 to compute those review intervals with simple arithmetic rather than heavy models.",
        ],
        annotation: "Reviewing right before forgetting strengthens recall much more than rereading notes.",
      },
      {
        heading: "How the Easiness Factor adjusts",
        paragraphs: [
          "After answering a card, you rate how well you remembered it from 0 to 5. That rating nudges the card's Easiness Factor (EF) up when recall is easy or down when the card keeps tripping you up.",
        ],
        codeSnippet: {
          language: "typescript",
          caption: "Calculating the updated Easiness Factor in TypeScript",
          code: `function calculateNewEasinessFactor(oldEF: number, q: number): number {
  const clampedQ = Math.max(0, Math.min(5, Math.round(q)));

  // Adjust easiness based on recall grade q (0 to 5)
  const delta = 0.1 - (5 - clampedQ) * (0.08 + (5 - clampedQ) * 0.02);
  const updatedEF = oldEF + delta;

  // Keep EF at or above 1.3 so intervals still grow
  return Math.max(1.3, Number(updatedEF.toFixed(3)));
}`,
        },
        annotation: "Clamping EF at 1.3 prevents difficult cards from collapsing into endless daily repeats.",
      },
      {
        heading: "Using it in Synapse",
        paragraphs: [
          "In Synapse, the formula itself is the easy part. The trickier engineering work is handling user timezones consistently in PostgreSQL and keeping the review screen fast to work through.",
        ],
      },
    ],
  },
  {
    slug: "handling-sensor-anomalies-in-petroleum-records",
    entryNo: "Note II",
    title: "Handling Zeroes and Gaps in Real Sensor Logs",
    subtitle: "Notes from cleaning the Volve oilfield production dataset",
    category: "Data Engineering",
    date: "November 2026",
    readTime: "6 min read",
    abstract:
      "Why zeroes in industrial logs do not always mean missing data, and how NumPy boolean masks keep shut-in periods separate from sensor dropouts.",
    relatedProjectSlug: "volve-production-data-analyzer",
    tags: ["Python", "NumPy", "Data Analysis", "Volve"],
    content: [
      {
        heading: "When a zero is real information",
        paragraphs: [
          "Unlike tidy classroom CSVs, the Volve oilfield dataset reflects years of real operation: maintenance pauses, valve changes, and occasional sensor dropouts.",
          "If you replace every zero with an average or linear interpolation, you erase real shut-in periods and distort how the well actually behaved.",
        ],
        annotation: "Zero flow with zero on-stream hours usually means a shut-in day, not a broken sensor.",
      },
      {
        heading: "Separating regimes with NumPy",
        paragraphs: [
          "Boolean indexing in NumPy makes it straightforward to keep active flowing days, planned shut-ins, and suspected sensor glitches in separate buckets before running any calculations:",
        ],
        codeSnippet: {
          language: "python",
          caption: "Separating operating regimes using NumPy masks",
          code: `import numpy as np

def segment_production_regimes(on_stream_hours, oil_volume, downhole_pressure):
    flowing_mask = (on_stream_hours > 0.1) & (oil_volume > 0.0)
    shutin_mask = (on_stream_hours == 0.0) & (downhole_pressure > 0.0)
    dropout_mask = (on_stream_hours > 0.0) & (downhole_pressure <= 0.0)

    return {
        "flowing_indices": np.where(flowing_mask)[0],
        "shutin_indices": np.where(shutin_mask)[0],
        "dropout_indices": np.where(dropout_mask)[0],
    }`,
        },
        annotation: "Explicit boolean masks make data assumptions easy to inspect and verify later.",
      },
      {
        heading: "Checking definitions before plotting",
        paragraphs: [
          "Working through Volve showed me that checking what each column physically represents saves a lot of wrong charts later.",
        ],
      },
    ],
  },
  {
    slug: "schema-anchored-conversational-ai-pipelines",
    entryNo: "Note III",
    title: "Validating LLM Outputs with Structured Schemas",
    subtitle: "Notes from prototyping SandyDesk with Gemini and Google Places",
    category: "Artificial Intelligence",
    date: "November 2026",
    readTime: "5 min read",
    abstract:
      "Using language models to parse user messages while relying on Pydantic validation and external APIs for actual business data.",
    relatedProjectSlug: "sandydesk-automation",
    tags: ["Python", "Gemini API", "Automation", "Schemas"],
    content: [
      {
        heading: "Where free-form chat falls short",
        paragraphs: [
          "Language models are good at reading messy messages and figuring out whether someone wants an appointment, a quote, or opening hours. They break down when you rely on them to remember factual business details or write straight to a database without checks.",
        ],
        annotation: "Let the model parse intent; let validation schemas and real APIs supply the facts.",
      },
      {
        heading: "Validating every boundary",
        paragraphs: [
          "In my SandyDesk prototypes, wrapping parsed inquiries in Pydantic models catches missing or malformed fields early instead of passing bad data downstream:",
        ],
        codeSnippet: {
          language: "python",
          caption: "Validating extracted customer intent with Pydantic",
          code: `from pydantic import BaseModel, EmailStr, Field
from typing import Optional

class CustomerInquiry(BaseModel):
    customer_name: Optional[str] = None
    service_requested: str = Field(..., min_length=2)
    contact_email: Optional[EmailStr] = None
    summary: str = Field(..., max_length=280)`,
        },
      },
      {
        heading: "Keeping scripts modular first",
        paragraphs: [
          "Keeping the Gemini parsing script and the Google Maps Places lookup separate makes each piece much easier to test before building a full frontend around them.",
        ],
      },
    ],
  },
];

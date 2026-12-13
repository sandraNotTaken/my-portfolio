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
    title: "Thinking Through Spaced Repetition and the SM-2 Algorithm",
    subtitle: "How a simple recurrence formula helps memory stay steady over time",
    category: "Applied Mathematics",
    date: "October 2026",
    readTime: "5 min read",
    abstract:
      "A closer look at Piotr Woźniak’s SM-2 spaced-repetition formula—why response grades shift the Easiness Factor, and why keeping a floor at 1.3 keeps difficult cards from getting stuck.",
    relatedProjectSlug: "synapse-learning-platform",
    tags: ["Algorithms", "Learning", "SM-2", "TypeScript"],
    content: [
      {
        heading: "Why spaced timing matters",
        paragraphs: [
          "Most of what we read fades quickly if we never revisit it. What makes spaced repetition feel almost gentle is its core idea: you don't need to review everything every day—just right before it slips away.",
          "Piotr Woźniak designed SM-2 in 1987 to estimate those review gaps with simple arithmetic rather than heavy computation.",
        ],
        annotation: "A review at the moment of near-forgetting strengthens retention far more than passive rereading.",
      },
      {
        heading: "How the Easiness Factor adjusts",
        paragraphs: [
          "After each review, a learner rates how clearly they recalled the answer on a scale from 0 to 5. That single number nudges the card's Easiness Factor (EF) upward for effortless recall, or downward when a card feels stubborn.",
        ],
        codeSnippet: {
          language: "typescript",
          caption: "Calculating the updated Easiness Factor in TypeScript",
          code: `function calculateNewEasinessFactor(oldEF: number, q: number): number {
  const clampedQ = Math.max(0, Math.min(5, Math.round(q)));

  // Adjust easiness based on recall grade q (0 to 5)
  const delta = 0.1 - (5 - clampedQ) * (0.08 + (5 - clampedQ) * 0.02);
  const updatedEF = oldEF + delta;

  // Keep EF at or above 1.3 so intervals still grow gently
  return Math.max(1.3, Number(updatedEF.toFixed(3)));
}`,
        },
        annotation: "Bounding EF at 1.3 stops difficult cards from collapsing into endless daily repetition.",
      },
      {
        heading: "Bringing it into Synapse",
        paragraphs: [
          "Inside Synapse, the interesting engineering part isn't just the math—it's handling user timezones cleanly in PostgreSQL and making sure the study screen feels calm enough that you actually want to return tomorrow.",
        ],
      },
    ],
  },
  {
    slug: "handling-sensor-anomalies-in-petroleum-records",
    entryNo: "Note II",
    title: "Reading Quiet Gaps in Real-World Sensor Logs",
    subtitle: "Lessons from exploring the Volve oilfield production dataset",
    category: "Data Engineering",
    date: "November 2026",
    readTime: "6 min read",
    abstract:
      "Why zeroes in industrial records don't always mean missing data—and how simple boolean masks in NumPy preserve what actually happened in the field.",
    relatedProjectSlug: "volve-production-data-analyzer",
    tags: ["Python", "NumPy", "Data Analysis", "Volve"],
    content: [
      {
        heading: "When a zero is real information",
        paragraphs: [
          "Unlike neat classroom datasets, the Volve oilfield records reflect years of real operation: maintenance pauses, valve adjustments, and occasional sensor dropouts.",
          "If you blindly replace every zero with an average or linear guess, you erase real shut-in periods and distort how the well actually behaved.",
        ],
        annotation: "Zero flow alongside zero on-stream hours usually means a planned pause, not a broken sensor.",
      },
      {
        heading: "Separating regimes cleanly with NumPy",
        paragraphs: [
          "Using boolean indexing in NumPy makes it straightforward to keep active flowing days, planned shut-ins, and suspected sensor glitches in separate buckets before doing any math:",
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
        annotation: "Clear boolean masks keep data assumptions explicit and easy to check later.",
      },
      {
        heading: "Slowing down before modeling",
        paragraphs: [
          "Working through Volve has been a reminder that good data analysis starts with patience: listening to what the measurements actually represent before reaching for a chart or model.",
        ],
      },
    ],
  },
  {
    slug: "schema-anchored-conversational-ai-pipelines",
    entryNo: "Note III",
    title: "Keeping Conversational AI Grounded Inside Structured Code",
    subtitle: "Notes from experimenting with Gemini and Google Places for SandyDesk",
    category: "Artificial Intelligence",
    date: "November 2026",
    readTime: "5 min read",
    abstract:
      "Reflections on letting language models interpret human intent while trusting validation schemas and real external APIs for facts.",
    relatedProjectSlug: "sandydesk-automation",
    tags: ["Python", "Gemini API", "Automation", "Schemas"],
    content: [
      {
        heading: "Where open-ended text falls short",
        paragraphs: [
          "Language models are wonderful at reading messy human messages—understanding whether someone is asking for an appointment, a quote, or basic hours. Where they get risky is when we ask them to remember facts or speak directly to databases without checks.",
        ],
        annotation: "Let the model understand intent; let validated schemas and real APIs handle facts.",
      },
      {
        heading: "Validating every boundary",
        paragraphs: [
          "In my SandyDesk prototypes, wrapping extracted inquiries in strict Python validation contracts ensures malformed outputs are caught early rather than silently passing through:",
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
        heading: "Building piece by piece",
        paragraphs: [
          "Keeping the Gemini parsing script and the Google Maps Places lookup modular makes it much easier to test each piece honestly before tying everything into a polished interface.",
        ],
      },
    ],
  },
];

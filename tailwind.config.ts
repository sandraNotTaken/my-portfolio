import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: {
          archive: "#F3EBDD",
          aged: "#E4D7C1",
          creamy: "#FAF6EF",
          card: "#EFE6D6",
          darker: "#DDD0B6",
        },
        ink: {
          DEFAULT: "#292820",
          deep: "#1C1B16",
          secondary: "#57534A",
          muted: "#757065",
          faint: "#9C968A",
        },
        oxide: {
          DEFAULT: "#A65F43",
          hover: "#8E4E35",
          faint: "#F1DDD5",
          border: "#D8A391",
        },
        olive: {
          DEFAULT: "#777D60",
          hover: "#62674F",
          faint: "#E5E8DC",
          border: "#B2B89F",
        },
        rule: {
          DEFAULT: "rgba(41, 40, 32, 0.16)",
          faint: "rgba(41, 40, 32, 0.08)",
          bold: "rgba(41, 40, 32, 0.35)",
        },
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "Cambria", "serif"],
        sans: ["var(--font-inter)", "system-ui", "-apple-system", "sans-serif"],
        mono: ["var(--font-ibm-mono)", "Menlo", "Courier New", "monospace"],
      },
      boxShadow: {
        'paper-sm': '0 1px 3px rgba(41, 40, 32, 0.06), 0 1px 2px rgba(41, 40, 32, 0.04)',
        'paper-md': '0 4px 12px rgba(41, 40, 32, 0.08), 0 2px 4px rgba(41, 40, 32, 0.04)',
        'paper-lg': '0 10px 25px rgba(41, 40, 32, 0.10), 0 4px 10px rgba(41, 40, 32, 0.05)',
        'plate': 'inset 0 0 0 1px rgba(41, 40, 32, 0.14), 0 2px 8px rgba(41, 40, 32, 0.06)',
      },
      backgroundImage: {
        'fine-grid': "radial-gradient(rgba(41, 40, 32, 0.12) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
} satisfies Config;

import type { Config } from "tailwindcss";

// Palette: off-white paper, near-black ink, one accent (deep teal-green).
// Contrast on paper (#FAFAF7): ink 15.9:1, ink-muted 7.4:1, accent 6.0:1;
// white on accent 6.2:1 — all pass WCAG 2.1 AA for body text.
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#FAFAF7",
        line: "#E3E3DC",
        ink: { DEFAULT: "#1A1F2B", muted: "#4A5263" },
        accent: { DEFAULT: "#0F6E5A", dark: "#0B5847", tint: "#E8F2EF" },
        primary: "#0F6E5A",
      },
      maxWidth: { content: "1140px", prose: "70ch" },
    },
  },
  plugins: [],
} satisfies Config;

import localFont from "next/font/local";

// Font pairing locked by the Stitch design system (ai/research/design-system.md) —
// both fonts confirmed on the Stitch API's known-good font enum (avoiding
// Fraunces/Karla/Bitter/Source Sans Pro, which failed enum validation earlier
// tonight). Distinct pairing from every other site in this batch.
export const bodyFont = localFont({
  src: [{ path: "./fonts/Inter-variable.woff2", weight: "100 900", style: "normal" }],
  variable: "--font-body",
  display: "swap",
});

export const headingFont = localFont({
  src: [
    { path: "./fonts/WorkSans-variable.woff2", weight: "500", style: "normal" },
    { path: "./fonts/WorkSans-variable.woff2", weight: "600", style: "normal" },
    { path: "./fonts/WorkSans-variable.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-heading",
  display: "swap",
});

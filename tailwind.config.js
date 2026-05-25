/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
      extend: {
          "colors": {
              "surface-container-high": "#2a2a2a",
              "on-primary": "#2f3131",
              "primary-fixed-dim": "#c6c6c7",
              "surface-bright": "#3a3939",
              "on-surface": "#e5e2e1",
              "outline-variant": "#444748",
              "surface-variant": "#353434",
              "on-error-container": "#ffdad6",
              "on-secondary": "#3c0091",
              "primary": "#ffffff",
              "secondary-container": "#571bc1",
              "surface-tint": "#c6c6c7",
              "on-primary-fixed": "#1a1c1c",
              "primary-fixed": "#e2e2e2",
              "on-tertiary-fixed-variant": "#454747",
              "on-tertiary-container": "#636565",
              "surface": "#141313",
              "tertiary-fixed-dim": "#c6c6c7",
              "tertiary-container": "#e2e2e2",
              "surface-container-highest": "#353434",
              "surface-container-low": "#1c1b1b",
              "on-primary-fixed-variant": "#454747",
              "surface-container-lowest": "#0e0e0e",
              "inverse-on-surface": "#313030",
              "error-container": "#93000a",
              "inverse-surface": "#e5e2e1",
              "on-tertiary-fixed": "#1a1c1c",
              "primary-container": "#e2e2e2",
              "on-secondary-fixed": "#23005c",
              "surface-container": "#201f1f",
              "on-secondary-fixed-variant": "#5516be",
              "on-tertiary": "#2f3131",
              "background": "#141313",
              "on-secondary-container": "#c4abff",
              "on-primary-container": "#636565",
              "on-error": "#690005",
              "secondary-fixed-dim": "#d0bcff",
              "on-background": "#e5e2e1",
              "inverse-primary": "#5d5f5f",
              "outline": "#8e9192",
              "on-surface-variant": "#c4c7c8",
              "secondary-fixed": "#e9ddff",
              "tertiary-fixed": "#e2e2e2",
              "surface-dim": "#141313",
              "error": "#ffb4ab",
              "tertiary": "#ffffff",
              "secondary": "#d0bcff"
          },
          "borderRadius": {
              "DEFAULT": "0.125rem",
              "lg": "0.25rem",
              "xl": "0.5rem",
              "full": "0.75rem"
          },
          "spacing": {
              "container-padding-desktop": "40px",
              "section-margin": "80px",
              "base": "8px",
              "grid-gap": "1px",
              "container-padding-mobile": "20px"
          },
          "fontFamily": {
              "body-md": ["Geist", "sans-serif"],
              "label-mono": ["JetBrains Mono", "monospace"],
              "headline-lg": ["Sora", "sans-serif"],
              "button-text": ["Geist", "sans-serif"],
              "headline-lg-mobile": ["Sora", "sans-serif"],
              "display-xl": ["Sora", "sans-serif"]
          },
          "fontSize": {
              "body-md": ["16px", { "lineHeight": "1.6", "fontWeight": "400" }],
              "label-mono": ["12px", { "lineHeight": "1.4", "letterSpacing": "0.1em", "fontWeight": "500" }],
              "headline-lg": ["40px", { "lineHeight": "1.2", "fontWeight": "600" }],
              "button-text": ["14px", { "lineHeight": "1", "fontWeight": "600" }],
              "headline-lg-mobile": ["32px", { "lineHeight": "1.2", "fontWeight": "600" }],
              "display-xl": ["64px", { "lineHeight": "1.1", "letterSpacing": "-0.02em", "fontWeight": "700" }]
          },
          backgroundImage: {
              'grid-pattern': "linear-gradient(to right, #1F1F1F 1px, transparent 1px), linear-gradient(to bottom, #1F1F1F 1px, transparent 1px)",
              'spectral-gradient': "linear-gradient(90deg, #ff007f, #7f00ff, #00ffff)",
              'web3-gradient': "linear-gradient(90deg, #ff007f, #7f00ff)",
              'ai-gradient': "linear-gradient(90deg, #00bfff, #00ffff)",
          }
      }
  },
  plugins: [],
}

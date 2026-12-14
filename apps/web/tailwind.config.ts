import type { Config } from "tailwindcss";

/** Every colour resolves through a CSS variable so a single class works in both themes. */
const token = (name: string) => `hsl(var(--${name}) / <alpha-value>)`;

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
        serif: ["var(--font-serif)", "Georgia", "Cambria", "serif"],
      },
      fontSize: {
        "2xs": ["0.6875rem", { lineHeight: "1rem" }],
      },
      colors: {
        // The app's tokens. New code uses these.
        background: token("background"),
        foreground: token("foreground"),
        muted: {
          DEFAULT: token("muted"),
          foreground: token("muted-foreground"),
        },
        "subtle-foreground": token("subtle-foreground"),
        brand: {
          DEFAULT: token("brand"),
          strong: token("brand-strong"),
          foreground: token("brand-foreground"),
          ink: token("brand-ink"),
          soft: token("brand-soft"),
          line: token("brand-line"),
        },
        positive: { DEFAULT: token("positive"), soft: token("positive-soft") },
        negative: { DEFAULT: token("negative"), soft: token("negative-soft") },
        warning: { DEFAULT: token("warning"), soft: token("warning-soft") },
        info: { DEFAULT: token("info"), soft: token("info-soft") },
        ring: token("ring"),

        // Shared by both sets of names: `bg-surface`, `border-border-subtle` (new) and
        // `bg-surface-warm`, `border-border-hover` (the blog and legal pages).
        surface: {
          DEFAULT: token("surface"),
          sunken: token("surface-sunken"),
          raised: token("surface-raised"),
          primary: "var(--color-bg-primary)",
          secondary: "var(--color-bg-secondary)",
          tertiary: "var(--color-bg-tertiary)",
          warm: "var(--color-bg-warm)",
          card: "var(--color-bg-card)",
          "card-hover": "var(--color-bg-card-hover)",
          elevated: "var(--color-bg-elevated)",
        },
        border: {
          DEFAULT: token("border"),
          subtle: token("border-subtle"),
          strong: token("border-strong"),
          hover: token("border-strong"),
        },

        // Older names, kept so the blog and legal pages keep working.
        content: {
          primary: "var(--color-text-primary)",
          secondary: "var(--color-text-secondary)",
          tertiary: "var(--color-text-tertiary)",
        },
        accent: {
          DEFAULT: "var(--color-accent)",
          hover: "var(--color-accent-hover)",
          subtle: "var(--color-accent-subtle)",
          text: "var(--color-accent-text)",
        },
      },
      borderRadius: {
        DEFAULT: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        md: "calc(var(--radius) - 2px)",
        lg: "var(--radius)",
        xl: "calc(var(--radius) + 2px)",
        "2xl": "calc(var(--radius) + 4px)",
      },
      boxShadow: {
        raise: "var(--shadow-raise)",
        pop: "var(--shadow-pop)",
      },
      keyframes: {
        rise: {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        rise: "rise 0.6s cubic-bezier(0.22, 1, 0.36, 1) both",
      },
    },
  },
  plugins: [],
};
export default config;

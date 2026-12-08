import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        display: ['Cormorant Infant', 'Didot', 'Georgia', 'Times New Roman', 'serif'],
        secondary: ['Cormorant Infant', 'Didot', 'Georgia', 'serif'],
        serif: ['Fraunces', 'Georgia', 'Times New Roman', 'serif'],
        body: ['Fraunces', 'Georgia', 'Times New Roman', 'serif'],
        ui: ['Jost', '-apple-system', 'BlinkMacSystemFont', 'Helvetica Neue', 'sans-serif'],
      },
      colors: {
        /* Core semantic colors */
        border: "hsl(var(--border))",
        "border-subtle": "hsl(var(--border-subtle))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        surface: "hsl(var(--surface))",
        "surface-raised": "hsl(var(--surface-raised))",
        
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        
        /* SOL 9 Palette */
        navy: {
          deep: "hsl(var(--navy-deep))",
          DEFAULT: "hsl(var(--navy))",
          muted: "hsl(var(--navy-muted))",
        },
        "sol-night": "hsl(var(--sol-night))",
        charcoal: "hsl(var(--navy-deep))",
        "off-white": "hsl(var(--off-white))",
        ivory: "hsl(var(--ivory))",
        cream: "hsl(var(--cream))",
        sand: "hsl(var(--sand))",
        stone: "hsl(var(--stone))",
        green: {
          deep: "hsl(var(--green-deep))",
          DEFAULT: "hsl(var(--forest))",
        },
        forest: "hsl(var(--forest))",
        olive: "hsl(var(--olive))",
        
        /* Highlight (5% only!) */
        bronze: "hsl(var(--bronze))",
        copper: "hsl(var(--copper))",
        gold: "hsl(var(--gold))",
        oro: "hsl(var(--oro))",
        highlight: "hsl(var(--highlight))",
        "highlight-muted": "hsl(var(--highlight-muted))",
        
        /* Status colors */
        held: {
          DEFAULT: "hsl(var(--held))",
          light: "hsl(var(--held-light))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 1px)",
        sm: "calc(var(--radius) - 2px)",
      },
      spacing: {
        "section": "var(--section-gap)",
        "block": "var(--block-gap)",
      },
      transitionTimingFunction: {
        "out-expo": "var(--ease-out)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-up": "fade-up 0.8s var(--ease-out) forwards",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;

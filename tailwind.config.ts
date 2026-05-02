import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        kerigma: {
          // Azul claro principal — base da identidade
          sky: "#E8F2FB",
          skyDark: "#CFE3F5",
          blue: "#2A6FB5",
          blueDark: "#1E4F86",
          // Vermelho da logo — usado APENAS em acentos
          red: "#D7263D",
          redDark: "#A41C30",
          // Tons neutros suaves
          ink: "#1A2540",
          muted: "#5B6B85",
          paper: "#FFFFFF",
          soft: "#F7FAFD",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 6px 24px -8px rgba(30, 79, 134, 0.18)",
        glow: "0 8px 30px -10px rgba(42, 111, 181, 0.35)",
      },
      backgroundImage: {
        "hero-gradient":
          "linear-gradient(135deg, #E8F2FB 0%, #FFFFFF 55%, #CFE3F5 100%)",
        "card-blue": "linear-gradient(180deg, #FFFFFF 0%, #F2F8FD 100%)",
      },
    },
  },
  plugins: [],
};

export default config;

// Configuration de Tailwind CSS
/** @type {import('tailwindcss').Config} */
export default {
  // "content" indique à Tailwind quels fichiers analyser
  // pour savoir quelles classes CSS sont utilisées
  // → il ne génère que les classes réellement utilisées (optimisation)
  content: [
    "./index.html",         // le fichier HTML principal
    "./src/**/*.{js,jsx}",  // tous les fichiers JS/JSX dans src/
  ],

  theme: {
    extend: {
      // On étend le thème par défaut de Tailwind
      // Palette dark doux élégant
      colors: {
        primary:   "#6366F1",   // violet/indigo doux (accent, boutons)
        secondary: "#4F46E5",   // violet hover
        dark:      "#E2E8F0",   // texte principal clair
        light:     "#0F172A",   // fond bleu nuit profond
        surface:   "#1E293B",   // fond cartes / sections alternées
        muted:     "#94A3B8",   // texte secondaire
      },

      // On ajoute une police personnalisée pour les titres
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui"],
      },
    },
  },

  // plugins : tableau vide pour l'instant, on peut y ajouter
  // des plugins tiers comme @tailwindcss/forms, typography…
  plugins: [],
}

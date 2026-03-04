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
      // On ajoute une palette de couleurs personnalisée
      colors: {
        primary: "#2563EB",   // bleu principal (boutons, accents)
        secondary: "#7C3AED", // violet secondaire
        dark: "#0a0a0a",      // noir pur (texte principal)
        light: "#F8FAFC",     // blanc cassé (fond de page)
        muted: "#1e293b",     // gris très foncé (texte secondaire lisible)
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

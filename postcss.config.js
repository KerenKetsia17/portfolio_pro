// PostCSS est l'outil qui transforme le CSS
// Tailwind se branche dessus comme un plugin
export default {
  plugins: {
    // Plugin Tailwind : lit les directives @tailwind dans index.css
    // et génère toutes les classes utilitaires
    tailwindcss: {},

    // Autoprefixer : ajoute automatiquement les préfixes navigateurs
    // ex: -webkit-transform pour les anciens Chrome/Safari
    autoprefixer: {},
  },
}

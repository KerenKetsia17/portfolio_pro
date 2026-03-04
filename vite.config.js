// On importe la fonction defineConfig de Vite pour avoir l'autocomplétion
import { defineConfig } from 'vite'

// On importe le plugin officiel de Vite pour supporter React (JSX, Fast Refresh…)
import react from '@vitejs/plugin-react'

// On exporte la configuration de Vite
export default defineConfig({
  // On liste les plugins utilisés par Vite
  plugins: [react()],
})

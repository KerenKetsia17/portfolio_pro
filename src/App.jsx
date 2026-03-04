// On importe chaque composant depuis son fichier
import Hero       from './components/Hero'
import About      from './components/About'
import Skills     from './components/Skills'
import Projects   from './components/Projects'
import Experience from './components/Experience'
import Contact    from './components/Contact'

/* App est le composant racine :
   il assemble toutes les sections dans l'ordre d'affichage */
function App() {
  return (
    // <> </> est un Fragment React → ça évite d'ajouter une div inutile dans le DOM
    <>
      {/* Contenu principal de la page, de haut en bas */}
      <main>
        <Hero />       {/* Section 1 : Accueil / présentation */}
        <About />      {/* Section 2 : À propos */}
        <Skills />     {/* Section 3 : Compétences */}
        <Projects />   {/* Section 4 : Projets */}
        <Experience /> {/* Section 5 : Expériences */}
        <Contact />    {/* Section 6 : Contact */}
      </main>

      {/* Pied de page */}
      <footer className="text-center py-6 text-muted text-sm bg-surface border-t border-white/10">
        {/* new Date().getFullYear() affiche automatiquement l'année en cours */}
        © {new Date().getFullYear()} Mon Portfolio. Tous droits réservés.
      </footer>
    </>
  )
}

// On exporte App pour pouvoir l'importer dans main.jsx
export default App

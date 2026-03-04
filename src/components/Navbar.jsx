// On importe useState pour gérer l'état local (menu mobile ouvert/fermé)
import { useState } from 'react'

// On importe l'image du logo depuis le dossier assets
import logo from '../assets/gradient-illustration-oiseau-colore_343694-1741-removebg-preview.png'

/* Liste des liens de navigation */
const NAV_LINKS = [
  { label: 'Accueil',     href: '#hero'       },
  { label: 'À propos',    href: '#about'      },
  { label: 'Compétences', href: '#skills'     },
  { label: 'Projets',     href: '#projects'   },
  { label: 'Formation',   href: '#experience' },
  { label: 'Contact',     href: '#contact'    },
]

function Navbar() {
  // menuOpen : contrôle l'affichage du menu déroulant sur mobile
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    // On positionne le conteneur en haut, centré horizontalement
    // pointer-events-none → la div transparente ne bloque pas les clics
    // on remet pointer-events-auto uniquement sur la pilule elle-même
    <div className="fixed top-4 left-0 right-0 z-50 flex flex-col items-center pointer-events-none px-4">

      {/* ---- PILULE DE NAVIGATION ---- */}
      {/* inline-flex → la pilule prend uniquement l'espace de son contenu
          rounded-full → coins parfaitement arrondis (forme pilule)
          bg-white/80 + backdrop-blur → fond blanc translucide avec flou derrière
          shadow-lg border → ombre et fine bordure pour délimiter la pilule
          pointer-events-auto → réactive les clics sur cet élément */}
      <nav className="inline-flex items-center gap-1 bg-white/80 backdrop-blur-md
                      border border-gray-200 shadow-lg rounded-full px-3 py-2
                      pointer-events-auto">

        {/* Logo miniature à gauche dans la pilule */}
        <a href="#hero" className="flex items-center mr-2">
          <img
            src={logo}
            alt="Logo"
            className="h-7 w-auto object-contain"
          />
        </a>

        {/* Séparateur vertical fin entre logo et liens (desktop uniquement) */}
        <span className="hidden md:block w-px h-4 bg-gray-200 mr-2"></span>

        {/* Liens de navigation — visibles uniquement en desktop */}
        <ul className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                // px-3 py-1.5 rounded-full → chaque lien a aussi une forme pilule au survol
                className="px-3 py-1.5 rounded-full text-sm font-medium text-slate-700
                           hover:bg-indigo-50 hover:text-indigo-600 transition-all duration-150"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Bouton "Contact" mis en valeur — visible sur desktop */}
        <a
          href="#contact"
          className="hidden md:inline-block ml-2 bg-indigo-600 text-white text-sm
                     font-semibold px-4 py-1.5 rounded-full hover:bg-indigo-700
                     transition-colors duration-150"
        >
          Me contacter
        </a>

        {/* Bouton hamburger — visible uniquement sur mobile */}
        <button
          className="md:hidden p-1.5 rounded-full hover:bg-gray-100 transition"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Ouvrir le menu"
        >
          {/* Icône hamburger en SVG (plus propre que 3 spans) */}
          <svg className="w-5 h-5 text-slate-700" fill="none" stroke="currentColor"
               strokeWidth="2" viewBox="0 0 24 24">
            {/* On affiche ✕ si ouvert, ☰ si fermé */}
            {menuOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/>
              : <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16"/>
            }
          </svg>
        </button>
      </nav>

      {/* ---- MENU DÉROULANT MOBILE ----
          Affiché sous la pilule quand menuOpen === true
          mt-2 → petit espace entre la pilule et le menu */}
      {menuOpen && (
        <div className="mt-2 bg-white/90 backdrop-blur-md border border-gray-200
                        shadow-xl rounded-2xl px-4 py-4 w-56 pointer-events-auto">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="block px-3 py-2 rounded-xl text-sm font-medium text-slate-700
                             hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
                  onClick={() => setMenuOpen(false)} // ferme le menu au clic
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

    </div>
  )
}

export default Navbar

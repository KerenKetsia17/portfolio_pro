/* Hero.jsx – Section d'accueil (la première chose visible sur la page) */

function Hero() {
  return (
    // id="hero" permet au lien <a href="#hero"> de scroller ici
    // min-h-screen   → prend au moins 100% de la hauteur de l'écran
    // flex + items/justify-center → centre le contenu verticalement et horizontalement
    // pt-24          → décale vers le bas pour ne pas être caché par la navbar fixe
    // bg-gradient... → dégradé léger du blanc vers le bleu très pâle
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center pt-24 section-padding
                 bg-white"
    >
      {/* Conteneur interne centré, largeur max 2xl */}
      <div className="max-w-4xl mx-auto text-center">

        {/* Petit badge "Disponible" discret */}
        <span className="inline-flex items-center gap-2 bg-gray-100 text-gray-700
                         text-xs font-semibold px-4 py-1.5 rounded-full mb-6">
          {/* Petit cercle vert clignotant (animate-ping) */}
          <span className="w-2 h-2 bg-green-500 rounded-full animate-ping"></span>
          Disponible pour un poste / freelance
        </span>

        {/* Titre principal H1 – Noir profond pour une netteté maximale */}
        <h1 className="text-5xl md:text-7xl font-black text-slate-900 leading-tight mb-6">
          Salut, je suis{' '}
          <span className="text-indigo-600">Kéren Ketsia ABANG</span>
        </h1>

        <p className="text-dark font-bold text-xl md:text-2xl mb-4">
          Développeur Web &amp; Mobile
        </p>

        <p className="text-dark text-lg max-w-2xl mx-auto mb-10 leading-relaxed font-normal">
          Diplômée d'un Master en ingénierie informatique (réseaux &amp; génie logiciel).
          Spécialisée en développement front-end, back-end, intégration d'API et création
          d'applications mobiles. Passionnée par les technologies modernes et le travail en équipe.
        </p>

        {/* Groupe de boutons - On reste sur l'indigo */}
        <div className="flex flex-wrap gap-4 justify-center mb-12">
          <a href="#projects" className="bg-indigo-600 text-white font-bold px-8 py-4 rounded-lg hover:bg-indigo-700 transition shadow-lg">
            Voir mes projets
          </a>
          <a href="#contact" className="border-2 border-slate-200 text-slate-700 font-bold px-8 py-4 rounded-lg hover:bg-slate-50 transition">
            Me contacter
          </a>
        </div>

        {/* Liens réseaux sociaux — cercles gris foncé bien visibles, agrandis */}
        <div className="flex gap-4 justify-center">

          {/* Lien GitHub */}
          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex items-center justify-center w-12 h-12 rounded-full
                       bg-slate-100 text-slate-700 hover:bg-indigo-600 hover:text-white
                       transition-all duration-200 shadow-sm"
          >
            {/* Icône GitHub en SVG — w-6 h-6 pour bien remplir le cercle */}
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577
                       0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756
                       -1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.84 1.237 1.84 1.237
                       1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.305.762-1.604-2.665-.305
                       -5.467-1.332-5.467-5.93 0-1.31.468-2.38 1.235-3.22-.124-.303-.535-1.524.117
                       -3.176 0 0 1.008-.322 3.3 1.23A11.5 11.5 0 0 1 12 5.803c1.02.005 2.047.138
                       3.006.404 2.29-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.12 3.176.77.84
                       1.233 1.91 1.233 3.22 0 4.61-2.807 5.624-5.479 5.921.43.372.814 1.102.814
                       2.222 0 1.606-.015 2.898-.015 3.293 0 .322.216.694.825.576C20.565 21.796 24
                       17.298 24 12c0-6.63-5.37-12-12-12z"/>
            </svg>
          </a>

          {/* Lien LinkedIn */}
          <a
            href="https://linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex items-center justify-center w-12 h-12 rounded-full
                       bg-slate-100 text-slate-700 hover:bg-indigo-600 hover:text-white
                       transition-all duration-200 shadow-sm"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136
                       1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85
                       3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062
                       2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782
                       13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0
                       1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227
                       24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
          </a>

          {/* Lien Email */}
          <a
            href="mailto:kabagheisidk@groupeisi.com"
            aria-label="Email"
            className="flex items-center justify-center w-12 h-12 rounded-full
                       bg-slate-100 text-slate-700 hover:bg-indigo-600 hover:text-white
                       transition-all duration-200 shadow-sm"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round"
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2
                   0 00-2 2v10a2 2 0 002 2z"/>
            </svg>
          </a>

        </div>

      </div>
    </section>
  )
}

export default Hero

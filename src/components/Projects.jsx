/* Projects.jsx – Section "Projets" */

/* Tableau de données des projets
   Chaque projet a :
   - title       : nom du projet
   - description : courte description
   - tags        : technologies utilisées (affiché sous forme de badges)
   - github      : lien vers le dépôt GitHub
   - demo        : lien vers la démo en ligne (peut être null)
   - color       : couleur du bandeau supérieur de la carte */
const PROJECTS = [
  {
    title:       'Géolocalisation Transports en Commun',
    description: 'Application mobile de géolocalisation des transports en commun. '
               + 'Affichage en temps réel des positions des véhicules, gestion des itinéraires '
               + 'et points d\'arrêt avec mise à jour dynamique des trajets.',
    tags:        ['Flutter', 'Firebase', 'OpenStreetMap API'],
    github:      'https://github.com/',
    demo:        null,
    color:       'bg-indigo-500',
  },
  {
    title:       'Application de Chat (Java JEE)',
    description: 'Système de messagerie instantanée avec gestion des utilisateurs, '
               + 'des conversations et envoi/réception de messages en temps réel.',
    tags:        ['Java JEE', 'Servlet', 'JSP', 'MySQL'],
    github:      'https://github.com/',
    demo:        null,
    color:       'bg-violet-500',
  },
  {
    title:       'Gestion des Candidatures Étudiantes',
    description: 'Application web de gestion des candidatures avec orientation automatique '
               + 'selon la note (ex : note > 14 → filière GL), dashboard admin et CRUD des filières.',
    tags:        ['PHP', 'Laravel', 'Blade', 'MySQL'],
    github:      'https://github.com/',
    demo:        null,
    color:       'bg-emerald-500',
  },
]

function Projects() {
  return (
    <section id="projects" className="bg-white section-padding scroll-mt-16 min-h-screen flex flex-col justify-center">

      <div className="max-w-6xl mx-auto">

        {/* En-tête */}
        <div className="text-center mb-16">
          <h2 className="section-title">Projets</h2>
          <p className="section-subtitle">
            Quelques projets sur lesquels j'ai travaillé
          </p>
        </div>

        {/* Grille de projets : 1 colonne → 2 → 3 selon la taille d'écran */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project) => (

            // Chaque projet est une carte avec la classe .card (définie dans index.css)
            // flex flex-col  → on met les éléments en colonne
            // group          → permet d'utiliser group-hover:... sur les enfants
            <div key={project.title} className="card flex flex-col group p-0 overflow-hidden">

              {/* Bandeau coloré en haut de la carte → couleur unique par projet */}
              <div className={`${project.color} h-2 w-full`}></div>

              {/* Corps de la carte */}
              <div className="p-6 flex flex-col flex-1">

                {/* Titre du projet */}
                <h3 className="text-lg font-bold text-dark mb-2 group-hover:text-primary
                               transition-colors">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-dark leading-relaxed mb-4 flex-1">
                  {project.description}
                </p>

                {/* Tags technologies */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs bg-gray-100 text-dark font-medium px-2.5 py-1 rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Liens GitHub et Démo */}
                <div className="flex gap-3 mt-auto">

                  {/* Lien GitHub (disponible sur tous les projets) */}
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-sm font-medium text-dark
                               hover:text-primary transition-colors"
                  >
                    {/* Icône GitHub miniature */}
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577
                               0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387
                               -1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.84
                               1.237 1.84 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.305
                               .762-1.604-2.665-.305-5.467-1.332-5.467-5.93 0-1.31.468-2.38 1.235-3.22
                               -.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.3 1.23A11.5 11.5 0 0 1
                               12 5.803c1.02.005 2.047.138 3.006.404 2.29-1.552 3.297-1.23 3.297-1.23
                               .653 1.653.242 2.874.12 3.176.77.84 1.233 1.91 1.233 3.22 0 4.61-2.807
                               5.624-5.479 5.921.43.372.814 1.102.814 2.222 0 1.606-.015 2.898-.015
                               3.293 0 .322.216.694.825.576C20.565 21.796 24 17.298 24 12c0-6.63-5.37-12-12-12z"/>
                    </svg>
                    Code
                  </a>

                  {/* Lien démo : affiché seulement si project.demo n'est pas null
                      L'opérateur && affiche le JSX uniquement si la condition gauche est vraie */}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-sm font-medium text-primary
                                 hover:underline"
                    >
                      {/* Icône lien externe */}
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round"
                          d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
                      </svg>
                      Démo
                    </a>
                  )}
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* Bouton vers le profil GitHub complet */}
        <div className="text-center mt-12">
          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            Voir plus sur GitHub →
          </a>
        </div>

      </div>
    </section>
  )
}

export default Projects

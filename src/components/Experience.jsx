/* Experience.jsx – Section "Expériences & Formation" */

/* Données des expériences professionnelles et formations
   On les met dans un seul tableau qui sera filtré par "type" */
const TIMELINE = [
  // --- Formations (du plus récent au plus ancien) ---
  {
    type:        'education',
    title:       'Master en Ingénierie Techniques Informatiques',
    company:     'ISI – Institut Supérieur d\'Informatique, Sénégal',
    period:      '2023 – 2025',
    description: 'Spécialité : réseaux informatiques et génie logiciel. '
               + 'Formation approfondie en architecture logicielle, développement '
               + 'web/mobile et gestion de projets informatiques.',
    tags:        ['Réseaux', 'Génie Logiciel', 'Java', 'Web'],
  },
  {
    type:        'education',
    title:       'DTS en Informatique',
    company:     'ISI – Institut Supérieur d\'Informatique, Sénégal',
    period:      '2022',
    description: 'Diplôme de Technicien Supérieur en informatique. '
               + 'Bases solides en programmation, bases de données, réseaux et développement web.',
    tags:        ['Programmation', 'Base de données', 'Réseaux'],
  },
  {
    type:        'education',
    title:       'Baccalauréat série D',
    company:     'Lycée Institution Immaculée Conception',
    period:      '2018 – 2019',
    description: 'Baccalauréat scientifique, série D (Sciences de la vie et de la terre).',
    tags:        ['Sciences', 'Mathématiques', 'Physique'],
  },
]

function Experience() {
  return (
    <section id="experience" className="bg-light section-padding scroll-mt-16 min-h-screen flex flex-col justify-center">

      <div className="max-w-4xl mx-auto">

        {/* En-tête */}
        <div className="text-center mb-16">
          <h2 className="section-title">Formation</h2>
          <p className="section-subtitle">Mon parcours académique</p>
        </div>

        {/* Timeline verticale
            relative → nécessaire pour positionner la ligne verticale en ::before (avec CSS)
            Ici on la simule avec une div absolue */}
        <div className="relative">

          {/* Ligne verticale centrale (visible uniquement sur md+) */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-white/10 -translate-x-1/2"></div>

          {/* On boucle sur les entrées de la timeline */}
          {TIMELINE.map((item, index) => (
            <div
              key={item.title}
              // On alterne côté gauche/droit grâce à l'index pair/impair
              // index % 2 === 0 → gauche (md:pr-12)
              // index % 2 !== 0 → droite (md:pl-12 md:ml-auto)
              className={`relative flex flex-col md:w-1/2 mb-10
                          ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12 md:ml-auto'}`}
            >
              {/* Point sur la timeline (cercle) */}
              <div
                className={`hidden md:block absolute top-5 w-4 h-4 rounded-full border-2 border-white
                             shadow-md z-10
                             ${item.type === 'work' ? 'bg-primary' : 'bg-secondary'}
                             ${index % 2 === 0 ? '-right-2' : '-left-2'}`}
              ></div>

              {/* Carte de l'expérience */}
              <div className="card">
                {/* Badge type (emploi ou formation) */}
                <span
                  className={`text-xs font-semibold px-2.5 py-1 rounded-full mb-3 inline-block
                               ${item.type === 'work'
                                 ? 'bg-blue-100 text-primary'
                                 : 'bg-violet-100 text-secondary'}`}
                >
                  {/* Opérateur ternaire : si work → "Emploi", sinon → "Formation" */}
                  {item.type === 'work' ? '💼 Emploi' : '🎓 Formation'}
                </span>

                {/* Période */}
                <p className="text-xs text-muted mb-1">{item.period}</p>

                {/* Titre du poste / diplôme */}
                <h3 className="text-base font-bold text-dark">{item.title}</h3>

                {/* Entreprise / établissement */}
                <p className="text-sm text-primary font-medium mb-2">{item.company}</p>

                {/* Description */}
                <p className="text-sm text-dark leading-relaxed mb-3">{item.description}</p>

                {/* Tags */}
                <div className={`flex flex-wrap gap-1.5 ${index % 2 === 0 ? 'md:justify-end' : ''}`}>
                  {item.tags.map((tag) => (
                    <span key={tag} className="text-xs bg-light text-muted px-2 py-0.5 rounded border border-white/10">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Experience

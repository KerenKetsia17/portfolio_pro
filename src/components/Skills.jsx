/* Skills.jsx – Section "Compétences" */

/* Données des compétences organisées par catégorie
   Chaque catégorie contient :
   - title   : nom de la catégorie
   - color   : classe de couleur Tailwind pour la barre de progression
   - skills  : tableau des technologies avec leur niveau (0-100) */
const SKILL_CATEGORIES = [
  {
    title: 'Front-End',
    color: 'bg-indigo-500',
    skills: [
      { name: 'HTML5 / CSS3',  level: 95 },
      { name: 'JavaScript',    level: 85 },
      { name: 'React',         level: 85 },
      { name: 'Flutter',       level: 80 },
    ],
  },
  {
    title: 'Back-End',
    color: 'bg-violet-500',
    skills: [
      { name: 'PHP / Laravel', level: 85 },
      { name: 'Python',        level: 75 },
      { name: 'Java / Spring Boot', level: 75 },
      { name: 'REST API',      level: 85 },
    ],
  },
  {
    title: 'Bases de données & Outils',
    color: 'bg-emerald-500',
    skills: [
      { name: 'MySQL / SQLite', level: 85 },
      { name: 'Firebase',       level: 80 },
      { name: 'Git / GitHub',   level: 90 },
      { name: 'VSCode',         level: 95 },
    ],
  },
]

function Skills() {
  return (
    // Fond légèrement grisé pour différencier cette section de "About"
    <section id="skills" className="bg-light section-padding scroll-mt-16 min-h-screen flex flex-col justify-center">

      <div className="max-w-6xl mx-auto">

        {/* En-tête centré */}
        <div className="text-center mb-16">
          <h2 className="section-title">Compétences</h2>
          <p className="section-subtitle">Les technologies que j'utilise au quotidien</p>
        </div>

        {/* Grille de catégories : 1 colonne mobile, 3 colonnes desktop */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* On boucle sur chaque catégorie */}
          {SKILL_CATEGORIES.map((category) => (
            <div key={category.title} className="card">

              {/* Titre de la catégorie */}
              <h3 className="text-lg font-bold text-dark mb-6">{category.title}</h3>

              {/* Liste des compétences avec barres de progression */}
              <ul className="space-y-4">
                {category.skills.map((skill) => (
                  <li key={skill.name}>

                    {/* Ligne : nom à gauche, pourcentage à droite */}
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium text-dark">{skill.name}</span>
                      <span className="text-xs text-dark font-semibold">{skill.level}%</span>
                    </div>

                    {/* Barre de fond gris */}
                    <div className="w-full bg-light rounded-full h-2">
                      {/* Barre colorée dont la largeur correspond au level
                          style={{ width: `${skill.level}%` }} : style inline React
                          On ne peut pas écrire w-[90%] dynamiquement en Tailwind pur
                          → on utilise style={{}} pour les valeurs dynamiques */}
                      <div
                        className={`${category.color} h-2 rounded-full transition-all duration-500`}
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>

                  </li>
                ))}
              </ul>

            </div>
          ))}

        </div>

        {/* Section "Autres technologies" sous forme de badges */}
        <div className="mt-12 text-center">
          <h3 className="text-base font-semibold text-dark mb-4">
            Autres technos connues
          </h3>
          <div className="flex flex-wrap gap-3 justify-center">
            {/* Liste de badges simples */}
            {['Spring Boot', 'Laravel', 'Flutter', 'Firebase', 'SQLite', 'JSP', 'Servlet', 'OpenStreetMap'].map(
              (tech) => (
                <span
                  key={tech}
                  // Classes de badge : fond bleu clair, texte bleu, coins arrondis
                  className={`bg-primary/20 text-primary text-sm font-medium px-4 py-1.5 rounded-full
                             border border-primary/30 hover:bg-primary hover:text-white
                             transition-colors cursor-default`}
                >
                  {tech}
                </span>
              )
            )}
          </div>
        </div>

      </div>
    </section>
  )
}

export default Skills

/* About.jsx – Section "À propos" */

// Import de la photo de profil depuis le dossier assets
import photo from '../assets/WhatsApp Image 2026-02-15 at 2.56.33 PM.jpeg'

/* Données de statistiques affichées sous la photo/texte
   On les met dans un tableau pour pouvoir les boucler avec .map() */
const STATS = [
  { label: 'Années de formation',       value: '3+' },
  { label: 'Projets réalisés',          value: '3+' },
  { label: 'Technologies maîtrisées',   value: '10+' },
  { label: 'Diplômes obtenus',          value: '2'  },
]

function About() {
  return (
    // id="about" → cible du lien de navigation
    // bg-white    → fond blanc (contraste avec le hero en dégradé)
    <section id="about" className="bg-surface section-padding scroll-mt-16 min-h-screen flex flex-col justify-center">

      {/* Conteneur centré */}
      <div className="max-w-6xl mx-auto">

        {/* Titre de section centré */}
        <div className="text-center mb-16">
          {/* .section-title est défini dans index.css via @layer components */}
          <h2 className="section-title">À propos de moi</h2>
          <p className="section-subtitle">
            Je vous en dis un peu plus sur mon parcours et ma passion pour le développement
          </p>
        </div>

        {/* Layout 2 colonnes sur desktop, 1 colonne sur mobile
            grid-cols-1        → 1 colonne par défaut (mobile)
            lg:grid-cols-2     → 2 colonnes sur les grands écrans
            gap-16             → espace entre les 2 colonnes */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* --- Colonne gauche : "photo" représentée par un placeholder --- */}
          <div className="flex justify-center">
            {/* Div qui simule une photo de profil
                aspect-square → garde un ratio 1:1 (carré)
                max-w-sm      → largeur max 384px */}
            <div className="relative w-full max-w-sm aspect-square">
              {/* Carré décoratif derrière la photo (décalé) */}
              <div className="absolute inset-0 bg-primary/20 rounded-3xl rotate-6"></div>
              {/* Vraie photo de profil */}
              <div className="relative rounded-3xl w-full h-full overflow-hidden shadow-xl">
                <img
                  src={photo}
                  alt="Kéren Ketsia ABANG"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>

          {/* --- Colonne droite : texte de présentation --- */}
          <div>
            <h3 className="text-2xl font-bold text-dark mb-4">
              Développeur Web &amp; Mobile
            </h3>
            <p className="text-dark leading-relaxed mb-4">
              Diplômée d'un Master en ingénierie informatique (réseaux informatiques et
              génie logiciel) à l'ISI, Sénégal. Je me spécialise dans le développement
              front-end et back-end, l'intégration d'API et la création d'applications mobiles.
            </p>
            <p className="text-dark leading-relaxed mb-8">
              Mon stack principal :{' '}
              <strong className="text-dark">React, Flutter, Laravel, Spring Boot</strong>.
              À l'aise avec les environnements modernes et le travail en équipe, je transforme
              des idées en produits concrets et fonctionnels.
            </p>

            {/* Bouton CV (lien vers un PDF) */}
            <a
              href="/ketsia.pdf"
              download="CV_Keren_Ketsia_ABANG.pdf"
              className="btn-primary"
            >
              Télécharger mon CV
            </a>
          </div>

        </div>

        {/* --- Bande de statistiques ---
            grid-cols-2 sur mobile, 4 colonnes sur desktop */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20">
          {STATS.map((stat) => (
            // key doit être unique → on utilise le label
            <div key={stat.label} className="card text-center">
              {/* Grande valeur chiffrée */}
              <p className="text-4xl font-extrabold text-primary mb-1">{stat.value}</p>
              {/* Libellé sous la valeur */}
              <p className="text-sm text-dark">{stat.label}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default About

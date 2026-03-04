/* Contact.jsx – Section "Contact" */

// On importe useState pour gérer les valeurs du formulaire et l'état d'envoi
import { useState } from 'react'

/* Informations de contact affichées en dehors du formulaire */
const INFOS = [
  {
    label: 'Email',
    value: 'kabagheisidk@groupeisi.com',
    href:  'mailto:kabagheisidk@groupeisi.com',
    // Icône SVG stockée en tant que composant inline
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5
             a2 2 0 00-2 2v10a2 2 0 002 2z"/>
      </svg>
    ),
  },
  {
    label: 'Téléphone',
    value: '+221 78 529 78 57',
    href:  'tel:+221785297857',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13
             a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0
             01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
      </svg>
    ),
  },
  {
    label: 'Localisation',
    value: 'Liberté 5, Dakar – Sénégal',
    href:  null,
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
      </svg>
    ),
  },
]

function Contact() {
  /* État du formulaire
     On utilise un objet pour regrouper tous les champs dans un seul useState */
  const [form, setForm] = useState({
    name:    '',
    email:   '',
    subject: '',
    message: '',
  })

  // Booléen pour savoir si le message a été "envoyé" (simulation)
  const [sent, setSent] = useState(false)

  /* handleChange : appelée à chaque frappe dans un champ
     e.target.name  → le name="" du champ (ex: "email")
     e.target.value → la valeur saisie
     On utilise le spread ...prev pour ne modifier qu'un seul champ
     sans écraser les autres */
  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  /* handleSubmit : appelée quand on clique sur "Envoyer"
     On empêche le rechargement de page avec e.preventDefault()
     Ici c'est une simulation – en production, on ferait un fetch() vers une API */
  const handleSubmit = (e) => {
    e.preventDefault() // empêche le comportement par défaut du formulaire HTML
    console.log('Message envoyé :', form) // → à remplacer par un vrai appel API
    setSent(true)  // affiche le message de succès
    // Réinitialise le formulaire après 4 secondes
    setTimeout(() => {
      setSent(false)
      setForm({ name: '', email: '', subject: '', message: '' })
    }, 4000)
  }

  return (
    <section id="contact" className="bg-surface section-padding scroll-mt-16 min-h-screen flex flex-col justify-center">

      <div className="max-w-6xl mx-auto">

        {/* En-tête */}
        <div className="text-center mb-16">
          <h2 className="section-title">Contact</h2>
          <p className="section-subtitle">
            Un projet ? Une question ? N'hésitez pas à me contacter !
          </p>
        </div>

        {/* Layout 2 colonnes : infos à gauche, formulaire à droite */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* --- Colonne gauche : informations de contact --- */}
          <div>
            <h3 className="text-xl font-bold text-dark mb-6">Parlons de ton projet 🚀</h3>
            <p className="text-dark leading-relaxed mb-8">
              Disponible pour des opportunités de stage, d'alternance ou un premier emploi.
              N'hésitez pas à me contacter directement via :
            </p>

            {/* Liste des moyens de contact */}
            <ul className="space-y-4">
              {INFOS.map((info) => (
                <li key={info.label} className="flex items-center gap-4">
                  {/* Icône dans un cercle bleu pale */}
                  <div className="w-10 h-10 bg-primary/20 text-primary rounded-xl flex items-center justify-center shrink-0">
                    {info.icon}
                  </div>
                  <div>
                    <p className="text-xs text-muted">{info.label}</p>
                    {/* Si href existe → lien cliquable, sinon → simple texte */}
                    {info.href ? (
                      <a href={info.href} className="text-sm font-medium text-dark hover:text-primary transition-colors">
                        {info.value}
                      </a>
                    ) : (
                      <span className="text-sm font-medium text-dark">{info.value}</span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* --- Colonne droite : formulaire de contact --- */}
          <div className="card">

            {/* Message de succès : affiché seulement si sent === true (opérateur &&) */}
            {sent && (
              <div className="bg-green-50 border border-green-200 text-green-700 rounded-xl
                              p-4 mb-6 text-sm font-medium text-center">
                ✅ Message envoyé ! Je vous répondrai très vite.
              </div>
            )}

            {/* Le formulaire HTML
                onSubmit appelle notre fonction handleSubmit */}
            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Champs Nom et Email côte à côte */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                {/* Champ Nom */}
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-dark mb-1">
                    Nom
                  </label>
                  <input
                    id="name"
                    type="text"
                    name="name"              // correspond à la clé dans l'état form
                    value={form.name}        // valeur contrôlée par React (controlled input)
                    onChange={handleChange}  // met à jour l'état à chaque frappe
                    required                 // champ obligatoire HTML5
                    placeholder="Jean Dupont"
                    className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm
                               text-dark placeholder-muted focus:outline-none focus:ring-2
                               focus:ring-primary/30 focus:border-primary transition"
                  />
                </div>

                {/* Champ Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-dark mb-1">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="jean@email.com"
                    className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm
                               text-dark placeholder-muted focus:outline-none focus:ring-2
                               focus:ring-primary/30 focus:border-primary transition"
                  />
                </div>
              </div>

              {/* Champ Sujet */}
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-dark mb-1">
                  Sujet
                </label>
                <input
                  id="subject"
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  required
                  placeholder="Proposition de collaboration…"
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm
                             text-dark placeholder-muted focus:outline-none focus:ring-2
                             focus:ring-primary/30 focus:border-primary transition"
                />
              </div>

              {/* Champ Message (textarea) */}
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-dark mb-1">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={5}             // hauteur de base en lignes
                  placeholder="Bonjour, je souhaite discuter de…"
                  className="w-full border border-white/10 bg-light rounded-lg px-4 py-2.5 text-sm
                             text-dark placeholder:text-muted focus:outline-none focus:ring-2
                             focus:ring-primary/40 focus:border-primary transition resize-none"
                />
              </div>

              {/* Bouton d'envoi
                  w-full   → prend toute la largeur du formulaire
                  disabled si le message est en train d'être "envoyé" */}
              <button
                type="submit"
                className="w-full btn-primary text-center"
                disabled={sent}
              >
                {sent ? 'Message envoyé ✓' : 'Envoyer le message'}
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Contact

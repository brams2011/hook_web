import ServiceCard from '../components/ServiceCard'
import { Service } from '../types'

const services: Service[] = [
  {
    id: '1',
    title: 'Chatbots Intelligents',
    description: 'Automatisez votre service client avec des chatbots IA avancés',
    icon: '💬',
    features: [
      'Réponses 24/7',
      'Compréhension du langage naturel',
      'Intégration multiplateforme',
      'Apprentissage continu'
    ]
  },
  {
    id: '2',
    title: 'Analyse de Données',
    description: 'Exploitez vos données avec des algorithmes d\'apprentissage automatique',
    icon: '📊',
    features: [
      'Visualisation avancée',
      'Prédictions précises',
      'Détection d\'anomalies',
      'Rapports automatisés'
    ]
  },
  {
    id: '3',
    title: 'Automatisation des Processus',
    description: 'Rationalisez vos opérations avec l\'automatisation intelligente',
    icon: '⚙️',
    features: [
      'Workflow automatisé',
      'Réduction des erreurs',
      'Gain de temps',
      'ROI mesurable'
    ]
  },
  {
    id: '4',
    title: 'Vision par Ordinateur',
    description: 'Analysez et comprenez les images et vidéos automatiquement',
    icon: '👁️',
    features: [
      'Reconnaissance d\'objets',
      'Détection de visages',
      'Analyse de contenu',
      'Contrôle qualité visuel'
    ]
  },
  {
    id: '5',
    title: 'Traitement du Langage',
    description: 'Comprenez et générez du texte avec l\'IA',
    icon: '📝',
    features: [
      'Analyse de sentiment',
      'Génération de contenu',
      'Traduction automatique',
      'Résumés intelligents'
    ]
  },
  {
    id: '6',
    title: 'Conseil & Formation',
    description: 'Accompagnement personnalisé pour votre transformation IA',
    icon: '🎓',
    features: [
      'Audit de maturité IA',
      'Stratégie personnalisée',
      'Formation des équipes',
      'Support continu'
    ]
  }
]

export default function Services() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <h1>Nos Services</h1>
          <p>
            Des solutions d'intelligence artificielle complètes pour tous vos besoins
          </p>
        </div>
      </section>

      <section className="services">
        <div className="container">
          <div className="services-grid">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

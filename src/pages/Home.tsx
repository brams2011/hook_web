import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <h1>Bienvenue chez INO Service AI</h1>
          <p>
            Transformez votre entreprise avec des solutions d'intelligence artificielle
            sur mesure
          </p>
          <Link to="/services" className="btn btn-primary">
            Découvrir nos services
          </Link>
        </div>
      </section>

      <section className="services" style={{ padding: '4rem 0' }}>
        <div className="container">
          <h2 className="section-title">Pourquoi choisir INO Service AI ?</h2>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">🚀</div>
              <h3>Innovation</h3>
              <p>
                Des solutions d'IA à la pointe de la technologie pour rester
                compétitif
              </p>
            </div>
            <div className="service-card">
              <div className="service-icon">⚡</div>
              <h3>Performance</h3>
              <p>
                Optimisez vos processus et augmentez votre productivité
              </p>
            </div>
            <div className="service-card">
              <div className="service-icon">🎯</div>
              <h3>Sur-mesure</h3>
              <p>
                Des solutions adaptées à vos besoins spécifiques
              </p>
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: '4rem 0', textAlign: 'center' }}>
        <div className="container">
          <h2 className="section-title">Prêt à commencer ?</h2>
          <p style={{ marginBottom: '2rem', fontSize: '1.125rem' }}>
            Contactez-nous dès aujourd'hui pour discuter de votre projet
          </p>
          <Link to="/contact" className="btn btn-secondary">
            Nous contacter
          </Link>
        </div>
      </section>
    </>
  )
}

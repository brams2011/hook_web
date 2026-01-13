import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'

export default function Dashboard() {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    checkUser()
  }, [])

  const checkUser = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession()

      if (!session) {
        navigate('/auth')
        return
      }

      setUser(session.user)
    } catch (error) {
      console.error('Error:', error)
      navigate('/auth')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>
        <p>Chargement...</p>
      </div>
    )
  }

  return (
    <>
      <section className="hero">
        <div className="container">
          <h1>Tableau de bord</h1>
          <p>Bienvenue sur votre espace personnel</p>
        </div>
      </section>

      <section style={{ padding: '4rem 0' }}>
        <div className="container">
          <div className="service-card" style={{ maxWidth: '600px', margin: '0 auto' }}>
            <h2>Informations du compte</h2>
            <div style={{ marginTop: '2rem' }}>
              <p><strong>Email:</strong> {user?.email}</p>
              <p><strong>ID:</strong> {user?.id}</p>
              <p><strong>Créé le:</strong> {new Date(user?.created_at).toLocaleDateString('fr-FR')}</p>
            </div>

            <div style={{ marginTop: '2rem' }}>
              <h3>Services disponibles</h3>
              <ul className="service-features">
                <li>Accès aux chatbots IA</li>
                <li>Analyse de données avancée</li>
                <li>Automatisation des processus</li>
                <li>Support prioritaire</li>
              </ul>
            </div>

            <div style={{ marginTop: '2rem', textAlign: 'center' }}>
              <button className="btn btn-secondary">
                Découvrir les fonctionnalités
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

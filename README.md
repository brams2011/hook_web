# INO Service AI - Site Web

Site web moderne pour INO Service AI, développé avec TypeScript, React, Vite et Supabase.

## 🚀 Technologies Utilisées

- **TypeScript** - Langage de programmation typé
- **React 18** - Bibliothèque UI
- **Vite** - Build tool et dev server ultra-rapide
- **React Router** - Routing côté client
- **Supabase** - Backend as a Service (authentification, base de données)
- **CSS3** - Styling moderne et responsive

## 📋 Prérequis

- Node.js (version 18 ou supérieure)
- npm ou yarn
- Un compte Supabase (gratuit)

## 🛠️ Installation

1. **Cloner le repository**
```bash
git clone <votre-repo-url>
cd hook_web
```

2. **Installer les dépendances**
```bash
npm install
```

3. **Configurer les variables d'environnement**

Créer un fichier `.env` à la racine du projet :
```bash
cp .env.example .env
```

Puis remplir les variables avec vos identifiants Supabase :
```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## 📊 Configuration Supabase

### 1. Créer un projet Supabase

1. Aller sur [supabase.com](https://supabase.com)
2. Créer un nouveau projet
3. Récupérer l'URL et la clé API anon dans les paramètres du projet

### 2. Créer les tables nécessaires

Exécuter ces requêtes SQL dans l'éditeur SQL de Supabase :

```sql
-- Table pour les messages de contact
CREATE TABLE contact_messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  company TEXT,
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Activer Row Level Security
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- Politique pour permettre l'insertion de messages
CREATE POLICY "Anyone can insert contact messages"
ON contact_messages FOR INSERT
TO public
WITH CHECK (true);

-- Politique pour permettre aux utilisateurs authentifiés de lire leurs messages
CREATE POLICY "Authenticated users can read all messages"
ON contact_messages FOR SELECT
TO authenticated
USING (true);
```

### 3. Configurer l'authentification

Dans le dashboard Supabase :
1. Aller dans Authentication > Settings
2. Activer Email Provider
3. Configurer les URL de redirection si nécessaire

## 🚀 Lancement du projet

### Mode développement
```bash
npm run dev
```
Le site sera accessible sur `http://localhost:3000`

### Build de production
```bash
npm run build
```

### Prévisualiser le build
```bash
npm run preview
```

## 📁 Structure du Projet

```
hook_web/
├── src/
│   ├── components/        # Composants réutilisables
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   └── ServiceCard.tsx
│   ├── pages/            # Pages de l'application
│   │   ├── Home.tsx
│   │   ├── Services.tsx
│   │   ├── Contact.tsx
│   │   ├── Auth.tsx
│   │   └── Dashboard.tsx
│   ├── lib/              # Utilitaires et configurations
│   │   └── supabase.ts
│   ├── types/            # Définitions TypeScript
│   │   └── index.ts
│   ├── styles/           # Styles CSS
│   │   └── index.css
│   ├── App.tsx           # Composant principal
│   ├── main.tsx          # Point d'entrée
│   └── vite-env.d.ts     # Types Vite
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## 🎯 Fonctionnalités

### Pages Publiques
- **Accueil** - Présentation de l'entreprise et des services
- **Services** - Liste détaillée des services IA proposés
- **Contact** - Formulaire de contact connecté à Supabase

### Authentification
- **Inscription** - Création de compte utilisateur
- **Connexion** - Authentification avec email/mot de passe
- **Déconnexion** - Gestion de session

### Espace Utilisateur
- **Dashboard** - Tableau de bord personnalisé pour les utilisateurs connectés
- Informations du compte
- Accès aux services

## 🔒 Sécurité

- Authentification gérée par Supabase
- Variables d'environnement pour les clés sensibles
- Row Level Security (RLS) sur les tables Supabase
- Validation des formulaires côté client et serveur

## 🎨 Design

- Design moderne et épuré
- Interface responsive (mobile, tablette, desktop)
- Palette de couleurs professionnelle
- Animations et transitions fluides

## 🧪 Tests

Pour ajouter des tests :
```bash
npm install --save-dev vitest @testing-library/react @testing-library/jest-dom
```

## 📦 Déploiement

### Vercel (recommandé)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Puis déployer le dossier dist/
```

### Autres plateformes
Le projet peut être déployé sur n'importe quelle plateforme supportant les applications React statiques.

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à ouvrir une issue ou un pull request.

## 📄 License

Ce projet est privé et appartient à INO Service AI.

## 📞 Support

Pour toute question, contactez-nous via le formulaire de contact sur le site web.

---

Développé avec ❤️ par l'équipe INO Service AI

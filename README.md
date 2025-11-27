# Portfolio Next.js

Un site portfolio moderne et responsive construit avec Next.js 14, TypeScript et CSS Modules.

## Fonctionnalités

- ✅ **Routage basé sur les fichiers** : Utilisation de l'App Router de Next.js
- ✅ **Server-Side Rendering (SSR)** : Rendu côté serveur pour de meilleures performances
- ✅ **Styling avec CSS Modules** : Styles modulaires et isolés par composant
- ✅ **Optimisation d'images** : Utilisation du composant Image de Next.js
- ✅ **Responsive Design** : Interface adaptative pour tous les appareils
- ✅ **TypeScript** : Typage statique pour une meilleure maintenabilité

## Pages

- **/** : Page d'accueil avec présentation et compétences
- **/about** : Page à propos avec parcours et philosophie
- **/projects** : Galerie de projets avec descriptions et technologies
- **/contact** : Formulaire de contact et informations

## Installation

1. Installer les dépendances :
```bash
npm install
```

2. Lancer le serveur de développement :
```bash
npm run dev
```

4. Ouvrir [http://localhost:3000](http://localhost:3000) dans votre navigateur

## Scripts disponibles

- `npm run dev` : Lance le serveur de développement
- `npm run build` : Compile l'application pour la production
- `npm start` : Lance le serveur de production
- `npm run lint` : Vérifie le code avec ESLint

## Déploiement

### Vercel (Recommandé)

1. Pousser votre code sur GitHub
2. Importer le projet sur [Vercel](https://vercel.com)
3. Vercel détectera automatiquement Next.js et configurera le déploiement

### Autres plateformes

Le projet peut être déployé sur :
- **Netlify** : Utilisez la commande `npm run build` et le dossier `.next`
- **AWS Amplify** : Configuration automatique pour Next.js
- **Railway** : Déploiement simple avec détection automatique

## Structure du projet

```
├── app/
│   ├── layout.tsx          # Layout principal
│   ├── page.tsx            # Page d'accueil
│   ├── globals.css         # Styles globaux
│   ├── about/
│   │   ├── page.tsx
│   │   └── page.module.css
│   ├── projects/
│   │   ├── page.tsx
│   │   └── page.module.css
│   └── contact/
│       ├── page.tsx
│       └── page.module.css
├── components/
│   ├── Navigation.tsx
│   ├── Navigation.module.css
│   ├── PlaceholderImage.tsx  # Composant pour les images placeholder
│   └── app/api/contact/route.ts  # API route pour le formulaire de contact
├── public/                 # Images et assets statiques
└── package.json
```

## Personnalisation

- Modifiez les couleurs dans `app/globals.css` (variables CSS)
- Ajoutez vos propres projets dans `app/projects/page.tsx`
- Personnalisez les informations de contact dans `app/contact/page.tsx`
- **Images** : Le site utilise des images placeholder SVG générées automatiquement. Pour utiliser vos propres images :
  1. Placez vos images dans le dossier `public/`
  2. Remplacez `<PlaceholderImage>` par `<Image src="/votre-image.jpg" ... />` dans les composants

## Technologies utilisées

- **Next.js 14** : Framework React avec SSR
- **React 18** : Bibliothèque UI
- **TypeScript** : Typage statique
- **CSS Modules** : Styles modulaires


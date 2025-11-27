# Guide de déploiement

## Déploiement sur Vercel (Recommandé)

1. **Préparer le projet**
   ```bash
   npm install
   npm run build
   ```

2. **Déployer sur Vercel**
   - Allez sur [vercel.com](https://vercel.com)
   - Connectez votre compte GitHub
   - Cliquez sur "New Project"
   - Importez votre dépôt
   - Vercel détectera automatiquement Next.js
   - Cliquez sur "Deploy"

3. **Configuration automatique**
   - Vercel configure automatiquement :
     - Build Command: `npm run build`
     - Output Directory: `.next`
     - Install Command: `npm install`

## Déploiement sur Netlify

1. **Créer un fichier `netlify.toml`** (déjà inclus si nécessaire)
2. **Déployer via Netlify CLI** :
   ```bash
   npm install -g netlify-cli
   netlify deploy --prod
   ```
3. **Ou via l'interface Netlify** :
   - Connectez votre dépôt GitHub
   - Configurez :
     - Build command: `npm run build`
     - Publish directory: `.next`

## Déploiement sur d'autres plateformes

### Railway
- Importez votre dépôt GitHub
- Railway détecte automatiquement Next.js
- Le déploiement se fait automatiquement

### AWS Amplify
- Connectez votre dépôt
- Configurez :
  - Build settings: Détection automatique
  - Build command: `npm run build`

## Variables d'environnement

Si vous utilisez des variables d'environnement, créez un fichier `.env.local` :

```env
# Exemple de variables d'environnement
NEXT_PUBLIC_API_URL=https://api.example.com
```

Ajoutez ces variables dans les paramètres de votre plateforme de déploiement.

## Remplacement des images placeholder

Pour remplacer les images placeholder par vos propres images :

1. Placez vos images dans le dossier `public/`
2. Modifiez les composants pour utiliser vos images :
   - Remplacez `<PlaceholderImage>` par `<Image src="/votre-image.jpg" ... />`
   - Ou modifiez le composant `PlaceholderImage` pour charger vos images

## Optimisation pour la production

- Les images sont automatiquement optimisées par Next.js
- Le SSR est activé par défaut
- Le code est automatiquement minifié lors du build


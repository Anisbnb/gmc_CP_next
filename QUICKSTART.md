# Guide de démarrage rapide

## Installation et lancement

1. **Installer les dépendances**
   ```bash
   npm install
   ```

2. **Lancer le serveur de développement**
   ```bash
   npm run dev
   ```

3. **Ouvrir dans le navigateur**
   - Allez sur [http://localhost:3000](http://localhost:3000)

## Vérification des fonctionnalités

### ✅ Routage basé sur les fichiers
- Naviguez entre les pages via le menu de navigation
- Les routes sont automatiquement créées depuis le dossier `app/`

### ✅ Server-Side Rendering (SSR)
- Les pages sont rendues côté serveur par défaut
- Vérifiez le code source de la page (clic droit > Afficher le code source)
- Le contenu HTML est présent dans le code source

### ✅ Styling avec CSS Modules
- Chaque composant a son propre fichier `.module.css`
- Les styles sont isolés et ne se chevauchent pas

### ✅ Composant Image de Next.js
- Les images sont optimisées automatiquement
- Utilisation du composant `PlaceholderImage` qui génère des SVG
- Vous pouvez remplacer par vos propres images

### ✅ Formulaire de contact
- Testez le formulaire sur `/contact`
- Les données sont envoyées à l'API route `/api/contact`
- Modifiez `app/api/contact/route.ts` pour ajouter l'envoi d'email réel

## Commandes utiles

```bash
# Développement
npm run dev

# Build pour la production
npm run build

# Lancer en mode production
npm start

# Vérifier le code
npm run lint
```

## Prochaines étapes

1. **Personnaliser le contenu**
   - Modifiez les textes dans les pages
   - Ajoutez vos propres projets
   - Mettez à jour les informations de contact

2. **Ajouter vos images**
   - Placez vos images dans `public/`
   - Remplacez `PlaceholderImage` par `Image` de Next.js

3. **Configurer l'email**
   - Intégrez un service d'email (SendGrid, Resend, etc.)
   - Modifiez `app/api/contact/route.ts`

4. **Déployer**
   - Suivez le guide dans `DEPLOYMENT.md`
   - Vercel est recommandé pour Next.js


# Construire l'Application pour PWA sur Android

## Le Problème

Quand vous ajoutez à l'écran d'accueil en mode développement, Chrome peut créer juste un raccourci au lieu d'une vraie PWA standalone.

## Solution: Construire pour la Production

### Étape 1: Construire l'Application

```bash
npm run build
```

Cela créera un dossier `dist/` avec l'application optimisée.

### Étape 2: Tester la Version de Production

```bash
npm run preview
```

Cela démarre un serveur local avec la version de production.

### Étape 3: Configurer ngrok pour la Production

Dans un nouveau terminal:

```bash
ngrok http 4173
```

(4173 est le port par défaut de `npm run preview`)

### Étape 4: Installer depuis la Version de Production

1. Visitez l'URL ngrok sur votre Android
2. Chrome devrait maintenant reconnaître l'app comme une vraie PWA
3. Menu (⋮) → "Install app" devrait apparaître
4. L'app s'ouvrira en mode standalone (sans barre d'adresse)

## Alternative: Déployer sur un Serveur

Pour une meilleure expérience, déployez sur un vrai serveur HTTPS:
- Vercel
- Netlify
- GitHub Pages
- Firebase Hosting

## Pourquoi ça ne marche pas en Dev Mode?

Chrome peut être strict avec les PWAs en mode développement:
- Service workers peuvent ne pas être reconnus correctement
- Le manifeste peut ne pas être validé
- Les conditions PWA peuvent ne pas être remplies

La version de production résout ces problèmes.

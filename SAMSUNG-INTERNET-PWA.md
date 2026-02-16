# Installation PWA sur Samsung Internet

## Le Problème

Samsung Internet peut créer un simple raccourci au lieu d'une vraie PWA standalone, surtout en mode développement.

## Solution: Construire pour la Production

Samsung Internet est **très strict** avec les PWAs. Il faut construire l'application pour la production.

### Étape 1: Construire l'Application

```bash
npm run build
```

### Étape 2: Tester la Version de Production

```bash
npm run preview
```

Cela démarre sur le port **4173**.

### Étape 3: Configurer ngrok

Dans un **nouveau terminal**:

```bash
ngrok http 4173
```

### Étape 4: Installer depuis Samsung Internet

1. **Ouvrez Samsung Internet** (pas Chrome)
2. **Visitez l'URL ngrok**
3. **Attendez que la page se charge complètement**
4. **Menu (⋮)** → **"Add to Home screen"**
5. L'app devrait maintenant s'installer comme une vraie PWA

## Alternative: Utiliser Chrome sur Samsung

Si Samsung Internet ne fonctionne pas:

1. **Installez Chrome** depuis le Play Store
2. **Ouvrez Chrome** (pas Samsung Internet)
3. **Visitez votre site**
4. **Menu (⋮)** → **"Install app"** ou **"Add to Home screen"**
5. Chrome est généralement plus fiable pour les PWAs

## Vérifications Importantes

Pour que Samsung Internet reconnaisse une PWA:

✅ **HTTPS** (ngrok le fournit)
✅ **Manifest valide** (configuré)
✅ **Service Worker actif** (configuré)
✅ **Icons 192x192 et 512x512** (présents)
✅ **display: 'standalone'** (configuré)

## Pourquoi ça ne marche pas en Dev Mode?

Samsung Internet est **très strict**:
- Service workers en dev mode peuvent ne pas être reconnus
- Le manifeste doit être parfait
- L'app doit être servie en production

## Instructions Rapides

1. **Arrêtez le serveur dev** (Ctrl+C)
2. **Construisez**: `npm run build`
3. **Testez**: `npm run preview`
4. **Configurez ngrok**: `ngrok http 4173`
5. **Ouvrez Samsung Internet** sur votre téléphone
6. **Visitez l'URL ngrok**
7. **Menu → Add to Home screen**

## Si ça ne marche toujours pas

Utilisez **Chrome** au lieu de Samsung Internet - Chrome est plus fiable pour les PWAs.

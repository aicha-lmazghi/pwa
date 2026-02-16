# Débogage Page Blanche sur Android

## Étapes de Diagnostic

### 1. Vérifier la Console Chrome (Sur Android)

**Option A: Chrome Remote Debugging**
1. Connectez votre téléphone Android à votre ordinateur via USB
2. Activez le débogage USB sur votre téléphone
3. Sur votre ordinateur, ouvrez Chrome
4. Allez sur: `chrome://inspect`
5. Trouvez votre appareil et cliquez sur "inspect"
6. Regardez l'onglet Console pour les erreurs

**Option B: Voir les Erreurs Directement**
1. Ouvrez Chrome sur Android
2. Visitez votre site
3. Si vous voyez un message d'erreur, notez-le

### 2. Vérifier le Service Worker

1. Ouvrez Chrome DevTools (via USB debugging)
2. Onglet "Application" → "Service Workers"
3. Vérifiez si un service worker est actif
4. Si oui, essayez de le désinscrire
5. Rechargez la page

### 3. Vider le Cache

**Sur Android Chrome:**
1. Menu (⋮) → Paramètres
2. Confidentialité et sécurité
3. Effacer les données de navigation
4. Cochez "Images et fichiers en cache"
5. Effacez

### 4. Vérifier la Connexion

1. Assurez-vous que ngrok est toujours actif
2. Vérifiez que l'URL ngrok est correcte
3. Testez l'URL dans un navigateur desktop d'abord

### 5. Vérifier les Erreurs JavaScript

Les erreurs courantes peuvent être:
- Erreurs d'import de modules
- Erreurs de service worker
- Erreurs de CORS
- Erreurs de chargement de ressources

## Solutions Rapides

### Solution 1: Désactiver le Service Worker Temporairement

1. Ouvrez Chrome DevTools
2. Application → Service Workers
3. Désinscrivez tous les service workers
4. Rechargez la page

### Solution 2: Mode Navigation Privée

1. Ouvrez Chrome en mode navigation privée
2. Visitez votre site
3. Si ça marche, c'est un problème de cache

### Solution 3: Reconstruire l'Application

```bash
# Arrêtez le serveur
# Puis:
npm run build
npm run preview
# Configurez ngrok pour le port 4173
```

### Solution 4: Vérifier les Erreurs dans le Code

Regardez les messages d'erreur dans la console. L'application affiche maintenant des messages d'erreur plus clairs.

## Erreurs Communes

### "Failed to fetch"
- Problème de réseau
- ngrok n'est plus actif
- URL incorrecte

### "Module not found"
- Problème d'import
- Fichier manquant

### "Service Worker registration failed"
- Problème avec le service worker
- Désinscrivez et réinscrivez

## Prochaines Étapes

1. Utilisez Chrome Remote Debugging pour voir les erreurs exactes
2. Partagez les messages d'erreur de la console
3. Vérifiez que le serveur fonctionne correctement

# 🌐 Adresses Importantes - Plastycor Admin

## ✅ Adresse Actuelle du Serveur

Votre serveur Vite tourne actuellement sur :

```
http://localhost:5174
```

**Pourquoi 5174 et pas 5173 ?**  
Le port 5173 était déjà utilisé, donc Vite a automatiquement choisi le port 5174.

---

## 🎯 URLs Principales

### Page d'Accueil
```
http://localhost:5174/
```

### Connexion
```
http://localhost:5174/signin
```

### Panel Admin (après connexion)
```
http://localhost:5174/me/admin
```

### Gestion des Utilisateurs
```
http://localhost:5174/me/manage-users
```

### Gestion des Produits
```
http://localhost:5174/me/manage-products
```

### Gestion des Catégories
```
http://localhost:5174/me/manage-categories
```

### Gestion des Blogs
```
http://localhost:5174/me/manage-blogs
```

### Gestion des Innovations
```
http://localhost:5174/me/manage-innovations
```

---

## 🚀 Accès Rapide

### Pour Ouvrir le Navigateur

**Option 1 : Clic Direct**  
Dans le terminal où Vite tourne, maintenez `Ctrl` et cliquez sur le lien :
```
http://localhost:5174/
```

**Option 2 : Copier-Coller**  
Copiez cette adresse et collez-la dans votre navigateur :
```
http://localhost:5174
```

**Option 3 : Commande PowerShell**  
```powershell
Start-Process "http://localhost:5174"
```

---

## 🔍 Vérifier Que le Serveur Tourne

Dans votre terminal, vous devriez voir :

```
  VITE v6.4.1  ready in xxx ms

  ➜  Local:   http://localhost:5174/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

Si vous voyez ça → **Le serveur est actif** ✅

---

## 🛠️ Si le Serveur N'Est Pas Démarré

### Démarrer le Serveur

```bash
npm run dev
```

Le serveur va démarrer et afficher l'adresse.

### Si le Port Change

Si Vite utilise un autre port (ex: 5175, 5176), **utilisez celui affiché** dans le terminal.

---

## 📱 Tester Rapidement

### 1. Vérifier Page d'Accueil
```
http://localhost:5174/
```
✅ Devrait afficher la page d'accueil de Plastycor

### 2. Se Connecter
```
http://localhost:5174/signin
```
✅ Page de connexion avec formulaire

### 3. Accéder au Panel Admin
```
http://localhost:5174/me/admin
```
✅ Dashboard admin avec menu vertical à gauche

---

## 🎨 Ce Que Vous Devriez Voir

### Page d'Accueil
- Header Plastycor
- Bouton "Se connecter"
- Sections avec images

### Panel Admin (après connexion avec MAIN_ADMIN)
```
┌──────────────────────────────────────┐
│         Plastycor Header             │
├─────────────┬────────────────────────┤
│ Admin Panel │  Tableau de Bord       │
│             │                        │
│ 📊 Dashboard│  [Statistiques]        │
│ 👥 Users    │                        │
│ 📦 Products │                        │
│ ⚡ Innovations                       │
│ 📄 Blogs    │                        │
└─────────────┴────────────────────────┘
```

---

## ⚠️ Problèmes Courants

### Problème 1: "This site can't be reached"

**Cause** : Le serveur n'est pas démarré

**Solution** :
```bash
# Dans le terminal
npm run dev
```

### Problème 2: Page blanche

**Cause** : Erreur JavaScript ou mauvaise route

**Solution** :
1. Ouvrez la Console (F12)
2. Regardez les erreurs
3. Rafraîchissez avec `Ctrl + Shift + R`

### Problème 3: "Cannot GET /me/admin"

**Cause** : Vous n'êtes pas connecté

**Solution** :
1. Allez d'abord sur `/signin`
2. Connectez-vous
3. Puis allez sur `/me/admin`

### Problème 4: Page 404 Not Found

**Cause** : Route invalide ou serveur redémarré

**Solution** :
- Vérifiez l'URL
- Retournez sur `http://localhost:5174/`

---

## 💡 Astuces

### Raccourci Terminal

Dans le terminal Vite, vous pouvez :
- Appuyer sur `r` + Enter → Redémarrer le serveur
- Appuyer sur `h` + Enter → Voir l'aide
- Appuyer sur `q` + Enter → Quitter

### Ouvrir en Navigation Privée

Utile pour tester sans cache :
```
Ctrl + Shift + N (Chrome)
Ctrl + Shift + P (Firefox)
```

Puis collez : `http://localhost:5174`

### Plusieurs Onglets

Vous pouvez ouvrir plusieurs onglets :
- Onglet 1 : Page d'accueil
- Onglet 2 : Panel admin
- Onglet 3 : Gestion des users
- etc.

---

## 📊 Workflow Typique

### Développement

```bash
1. Démarrer le serveur
   npm run dev

2. Voir l'adresse affichée
   ➜  Local: http://localhost:XXXX/
   
3. Ouvrir le navigateur
   Ctrl + Clic sur le lien
   OU
   Start-Process "http://localhost:XXXX"

4. Se connecter
   /signin

5. Accéder à l'admin
   /me/admin

6. Développer avec Hot Reload
   Les changements s'affichent automatiquement
```

---

## 🔥 Si Rien Ne Fonctionne

### Reset Complet

```bash
# 1. Arrêter le serveur
Ctrl + C

# 2. Tuer tous les processus Node
taskkill /F /IM node.exe

# 3. Nettoyer le cache
Remove-Item -Recurse -Force node_modules\.vite -ErrorAction SilentlyContinue

# 4. Redémarrer
npm run dev

# 5. Ouvrir l'adresse affichée
Start-Process "http://localhost:5173"
```

---

## ✅ Checklist de Démarrage

- [ ] Terminal ouvert dans le dossier du projet
- [ ] Commande `npm run dev` exécutée
- [ ] Message "VITE ready" affiché
- [ ] Adresse `http://localhost:XXXX` notée
- [ ] Navigateur ouvert à cette adresse
- [ ] Page d'accueil Plastycor s'affiche
- [ ] Connexion possible via `/signin`
- [ ] Panel admin accessible via `/me/admin`

---

**Adresse actuelle** : `http://localhost:5174`  
**Date** : 23 octobre 2025  
**Status** : ✅ Serveur actif


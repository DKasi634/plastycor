# 🔍 Debug: Authentification et Menu Admin

## Problèmes Rapportés

1. ❌ L'authentification ne fonctionne pas
2. ❌ Aucun menu n'est visible côté admin

---

## 🎯 Diagnostic Rapide

### Étape 1: Vérifier l'État de Redux dans la Console

Ouvrez la console du navigateur (F12) et tapez :

```javascript
// Vérifier si l'utilisateur est connecté
console.log("Current User:", window.__REDUX_DEVTOOLS_EXTENSION__?.store?.getState().auth.currentUser);
```

**Résultats possibles** :

#### Cas A: `currentUser: null`
**Problème** : L'utilisateur n'est pas connecté
**Solution** : Voir Section "Problème d'Authentification"

#### Cas B: `currentUser: { email: "...", adminStatus: null, ... }`
**Problème** : L'utilisateur n'a pas de statut admin
**Solution** : Voir Section "Attribuer Statut Admin"

#### Cas C: `currentUser: { email: "...", adminStatus: "CO_ADMIN", ... }`
**Problème** : L'utilisateur est CO_ADMIN mais le menu nécessite MAIN_ADMIN
**Solution** : Promouvoir l'utilisateur à MAIN_ADMIN dans Firestore

#### Cas D: `currentUser: { email: "...", adminStatus: "MAIN_ADMIN", ... }`
**Problème** : Bug dans le code d'affichage du menu
**Solution** : Vérifier les composants de navigation

---

## 🔧 Solutions par Problème

### ✅ Solution 1: Problème d'Authentification

Si `currentUser` est `null` ou l'authentification échoue :

#### A. Vérifier la Connexion Firebase

1. **Ouvrez la console** (F12)
2. **Onglet Console** - Cherchez des erreurs Firebase
3. **Erreurs communes** :
   ```
   - "Email not verified" → L'email doit être vérifié
   - "User not found" → L'utilisateur n'existe pas dans Firestore
   - "Wrong password" → Mauvais mot de passe
   ```

#### B. Vérifier l'Email Vérifié

Firebase Auth exige que l'email soit vérifié :

```typescript
// Dans auth.sagas.ts ligne 99-101
if(!user.user.emailVerified){
  throw new Error("Desolé, vous devez verifier votre email avant de vous connecter ")
}
```

**Solution** :
1. Vérifiez votre boîte mail
2. Cliquez sur le lien de vérification
3. Reconnectez-vous

#### C. Vérifier que l'Utilisateur Existe dans Firestore

1. **Accédez à Firebase Console** : [https://console.firebase.google.com](https://console.firebase.google.com)
2. **Firestore Database** → Collection `Users`
3. **Vérifiez** qu'un document existe avec votre email comme ID

**Si le document n'existe pas** :
- Le problème est dans la création du compte
- Réinscrivez-vous via `/signup`

---

### ✅ Solution 2: Attribuer le Statut MAIN_ADMIN

Le menu admin n'apparaît que si `adminStatus === "MAIN_ADMIN"`.

#### Méthode A: Via Firebase Console (Recommandé)

1. **Ouvrez Firebase Console** : [https://console.firebase.google.com](https://console.firebase.google.com)
2. **Sélectionnez votre projet**
3. **Firestore Database** dans le menu latéral
4. **Ouvrez la collection** `Users`
5. **Trouvez votre document** (ID = votre email)
6. **Cliquez sur le document**
7. **Éditez le champ** `adminStatus` :
   - Si le champ n'existe pas, cliquez sur "Add field"
   - **Nom du champ** : `adminStatus`
   - **Type** : string
   - **Valeur** : `MAIN_ADMIN` (exactement comme ça, sensible à la casse)
8. **Sauvegardez**
9. **Déconnectez-vous** de l'application
10. **Reconnectez-vous**

#### Méthode B: Via Code (Si vous avez accès admin partiel)

Si vous avez déjà accès à `/me/manage-users` en tant que MAIN_ADMIN, vous pouvez promouvoir d'autres utilisateurs.

---

### ✅ Solution 3: Vérifier les Composants de Navigation

Si l'utilisateur a bien `MAIN_ADMIN` mais le menu n'apparaît pas :

#### A. Vérifier SidebarNav (Desktop)

**Fichier** : `src/routes/user-navigation/side-navbar.component.tsx`

**Code critique** (ligne 22) :
```typescript
if (item.restricted && currentUser?.adminStatus !== ADMIN_STATUS.MAIN_ADMIN) {
  return null;
}
```

**Test** : Ouvrez la console et vérifiez :
```javascript
// Dans la console
console.log("Admin Status:", window.__REDUX_DEVTOOLS_EXTENSION__?.store?.getState().auth.currentUser?.adminStatus);
console.log("Expected:", "MAIN_ADMIN");
```

#### B. Vérifier BottomNav (Mobile)

**Fichier** : `src/routes/user-navigation/bottom-nav.component.tsx`

**Même logique** (ligne 21) :
```typescript
if (item.restricted && currentUser?.adminStatus !== ADMIN_STATUS.MAIN_ADMIN) {
  return null;
}
```

#### C. Vérifier userMenuItems

**Fichier** : `src/constants/data.tsx` (ligne 378-382)

```typescript
export const userMenuItems:MenuItem[] = [
    { label: "Profil", icon: <FiUser />, path:"profile", restricted:false},
    { label: "Innovations", icon: <HiOutlineLightBulb />, path:"innovations", restricted:false },
    { label: "Admin", icon: <FiBarChart />, path:"admin", restricted:true },
];
```

**Vérification** :
- ✅ Le menu "Admin" doit avoir `restricted: true`
- ✅ Le path doit être `"admin"`

---

## 🐛 Debug Avancé

### Ajouter des Logs Temporaires

Pour mieux comprendre le problème, ajoutez des logs temporaires :

**Dans `side-navbar.component.tsx`** :

```typescript
const SidebarNav = ({ className = "" }: SideBarNavProps) => {
  const currentUser = useSelector(selectCurrentUser);
  
  // 🔍 LOG DE DEBUG - À RETIRER APRÈS
  console.log("=== SIDEBAR DEBUG ===");
  console.log("Current User:", currentUser);
  console.log("Admin Status:", currentUser?.adminStatus);
  console.log("Is MAIN_ADMIN:", currentUser?.adminStatus === ADMIN_STATUS.MAIN_ADMIN);
  console.log("Menu Items:", userMenuItems);
  
  return (
    // ... reste du code
  );
};
```

**Résultats attendus** :
```
=== SIDEBAR DEBUG ===
Current User: { email: "your@email.com", adminStatus: "MAIN_ADMIN", ... }
Admin Status: MAIN_ADMIN
Is MAIN_ADMIN: true
Menu Items: [{ label: "Profil", ... }, { label: "Admin", restricted: true, ... }]
```

---

## ✅ Checklist de Vérification

### Avant la Connexion

- [ ] L'utilisateur existe dans Firebase Authentication
- [ ] L'email est vérifié (vérifié dans Firebase Console > Authentication)
- [ ] L'utilisateur existe dans Firestore collection `Users`
- [ ] Le champ `adminStatus` est défini à `"MAIN_ADMIN"`
- [ ] Le champ `disabled` est à `false`

### Après la Connexion

- [ ] Redux contient `currentUser` avec toutes les données
- [ ] `currentUser.adminStatus === "MAIN_ADMIN"`
- [ ] Le menu "Admin" apparaît dans la sidebar (desktop)
- [ ] Le menu "Admin" apparaît dans la bottom nav (mobile)
- [ ] Cliquer sur "Admin" redirige vers `/me/admin`
- [ ] Le Dashboard Admin se charge sans erreur

---

## 🔥 Test Rapide: Créer un Premier Admin

Si vous n'avez **aucun admin** et que vous devez en créer un :

### Étape 1: Créer un Compte

```bash
1. Allez sur http://localhost:5173/signup
2. Remplissez le formulaire
3. Soumettez
4. Vérifiez votre email
5. Cliquez sur le lien de vérification
```

### Étape 2: Définir comme MAIN_ADMIN dans Firestore

```bash
1. Firebase Console > Firestore Database
2. Collection "Users" > Document avec votre email
3. Ajoutez/Modifiez le champ:
   - Champ: adminStatus
   - Type: string
   - Valeur: MAIN_ADMIN
4. Sauvegardez
```

### Étape 3: Se Connecter

```bash
1. Allez sur http://localhost:5173/signin
2. Entrez votre email et mot de passe
3. Connectez-vous
```

### Étape 4: Vérifier le Menu

```bash
1. Vous devriez être redirigé vers /me/profile
2. Dans la sidebar (desktop) ou bottom nav (mobile)
3. Vous devriez voir l'option "Admin"
4. Cliquez dessus
5. Vous devriez voir le Dashboard Admin
```

---

## 🆘 Erreurs Courantes et Solutions

### Erreur 1: "Email not verified"

```
Message: "Desolé, vous devez verifier votre email avant de vous connecter"
```

**Solution** :
1. Vérifiez votre boîte mail (aussi spam)
2. Cliquez sur le lien de vérification
3. Si pas de mail, allez sur `/signup` et recréez le compte

### Erreur 2: "User not found in Firestore"

```
Message: "Utilisateur introuvable"
```

**Solution** :
1. Ouvrez Firebase Console
2. Vérifiez que le document existe dans `Users`
3. Si non, réinscrivez-vous

### Erreur 3: Menu Admin invisible

**Causes possibles** :
- `adminStatus !== "MAIN_ADMIN"` (cas sensible)
- `currentUser` est `null`
- Bug de rendu React

**Solution** :
```javascript
// Dans la console
const user = window.__REDUX_DEVTOOLS_EXTENSION__?.store?.getState().auth.currentUser;
console.log("Status exact:", user?.adminStatus);
console.log("Match:", user?.adminStatus === "MAIN_ADMIN");
```

Si `adminStatus` est différent de `"MAIN_ADMIN"` exactement, modifiez dans Firestore.

### Erreur 4: "Cross-Origin-Opener-Policy"

**Solution** : Déjà résolue dans les fichiers précédents (`netlify.toml` et `vite.config.ts`)

---

## 📞 Si Rien Ne Fonctionne

### Information à Collecter

1. **Capture d'écran de la console** (F12)
2. **Capture d'écran de Redux DevTools** (si installé)
3. **Capture du document Firestore** de l'utilisateur
4. **Message d'erreur exact** (si présent)

### Commandes de Debug

```javascript
// Dans la console du navigateur

// 1. État Redux complet
console.log(window.__REDUX_DEVTOOLS_EXTENSION__?.store?.getState());

// 2. Utilisateur actuel
console.log(window.__REDUX_DEVTOOLS_EXTENSION__?.store?.getState().auth.currentUser);

// 3. Erreurs auth
console.log(window.__REDUX_DEVTOOLS_EXTENSION__?.store?.getState().auth.error);

// 4. Firebase User
import { auth } from './utils/firebase/firebase.config';
console.log(auth.currentUser);
```

---

## ✅ Solution Express (Résumé 30 secondes)

```bash
# 1. Créez un compte et vérifiez l'email

# 2. Firebase Console > Firestore > Users > Votre Email
# Ajoutez: adminStatus = "MAIN_ADMIN" (string)

# 3. Déconnectez-vous et reconnectez-vous

# 4. Le menu "Admin" devrait apparaître

# 5. Cliquez sur "Admin" → Dashboard visible
```

---

**Date de Création** : 23 octobre 2025  
**Status** : Guide de diagnostic complet


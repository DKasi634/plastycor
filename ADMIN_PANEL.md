# 🎛️ Panel Admin - Documentation

## Vue d'ensemble

Le panel admin de Plastycor est une interface complète de gestion permettant aux administrateurs de gérer l'ensemble du contenu dynamique du site.

## 🔐 Système de Permissions

### Niveaux d'accès

1. **MAIN_ADMIN** (Administrateur principal)
   - Accès complet à toutes les fonctionnalités
   - Gestion des utilisateurs et permissions
   - Accès au tableau de bord avec statistiques
   - Gestion des catégories
   - Gestion de tout le contenu

2. **CO_ADMIN** (Co-administrateur)
   - Création et édition de contenu (produits, blogs, innovations)
   - Pas d'accès aux fonctions de gestion système

3. **USER** (Utilisateur standard)
   - Gestion de son profil personnel
   - Publication d'innovations
   - Aucun accès admin

### Routes protégées

```typescript
// Routes MAIN_ADMIN uniquement
/me/admin                    - Dashboard
/me/manage-users            - Gestion utilisateurs
/me/manage-categories       - Gestion catégories
/me/manage-products         - Gestion produits
/me/manage-innovations      - Gestion innovations
/me/manage-blogs            - Gestion blogs

// Routes CO_ADMIN et MAIN_ADMIN
/me/post                    - Créer un produit
/me/edit-product/:id        - Éditer un produit
/me/create-blog             - Créer un blog
/me/edit-blog/:id           - Éditer un blog
```

## 📊 Fonctionnalités

### 1. Dashboard Admin (`/me/admin`)

**Statistiques en temps réel :**
- Nombre total d'utilisateurs
- Nombre total de produits
- Nombre total d'innovations
- Nombre total d'articles de blog
- Nombre total de catégories

**Accès rapide :**
- Liens vers toutes les pages de gestion

### 2. Gestion des Utilisateurs (`/me/manage-users`)

**Fonctionnalités :**
- Liste paginée avec infinite scroll
- Activation/Désactivation de comptes
- Promotion au statut CO_ADMIN
- Rétrogradation de CO_ADMIN à USER
- Filtrage par statut admin

### 3. Gestion des Catégories (`/me/manage-categories`)

**Fonctionnalités :**
- Créer de nouvelles catégories
- Modifier les catégories existantes
- Activer/Désactiver des catégories
- Voir la date de création

### 4. Gestion des Produits (`/me/manage-products`)

**Fonctionnalités :**
- Liste paginée avec infinite scroll
- **Recherche** par nom, description ou propriétaire
- **Filtres** : Tous / Actifs / Désactivés
- Créer de nouveaux produits
- Éditer les produits existants
- Activer/Désactiver des produits
- Affichage du propriétaire et de la catégorie

### 5. Gestion des Innovations (`/me/manage-innovations`)

**Fonctionnalités :**
- Liste des innovations avec filtres
- Vue admin complète
- Gestion du statut

### 6. Gestion des Blogs (`/me/manage-blogs`)

**Fonctionnalités :**
- Liste paginée avec infinite scroll
- **Recherche** par titre, contenu ou auteur
- **Filtres** : Tous / Actifs / Désactivés
- Créer de nouveaux articles
- Éditer les articles existants
- Activer/Désactiver des articles
- Compteur de vues
- Aperçu de l'image et du contenu

## 🛠️ Composants Réutilisables

### StatsCard
Carte de statistique pour le dashboard
```tsx
<StatsCard 
  title="Utilisateurs" 
  value={stats.users} 
  icon={<FiUsers />} 
  loading={loading}
/>
```

### SearchFilter
Barre de recherche avec effacement rapide
```tsx
<SearchFilter
  searchTerm={searchTerm}
  onSearchChange={setSearchTerm}
  placeholder="Rechercher..."
  className="flex-1"
/>
```

### StatusFilter
Filtres de statut (Tous/Actifs/Désactivés)
```tsx
<StatusFilter
  currentStatus={statusFilter}
  onStatusChange={setStatusFilter}
/>
```

### AdminBlogCard
Carte d'article de blog pour l'admin
```tsx
<AdminBlogCard
  blog={blog}
  onDisable={handleDisable}
  onEnable={handleEnable}
  loading={actionLoading === blog.id}
/>
```

### AdminProductCard
Carte de produit pour l'admin
```tsx
<AdminProductCard
  product={product}
  className="max-w-full"
/>
```

## 📝 Firestore Collections

### Users
```typescript
{
  email: string,
  firstName: string,
  lastName: string,
  adminStatus: ADMIN_STATUS | null,
  createdAt: string,
  phoneNumber: string,
  disabled: boolean,
  // ... autres champs
}
```

### Products
```typescript
{
  id: string,
  ownerEmail: string,
  categoryId: string,
  name: string,
  createdAt: string,
  images: string[],
  description: string,
  price: number,
  disabled: boolean
}
```

### Blogs
```typescript
{
  id: string,
  publisherEmail: string,
  title: string,
  content: string,
  image: string,
  createdAt: string,
  disabled: boolean,
  views: number
}
```

### Innovations
```typescript
{
  id: string,
  categoryId: string,
  ownerEmail: string,
  name: string,
  description: string,
  images: string[],
  likes: number,
  views: number,
  location: string,
  disabled: boolean,
  createdAt: string
}
```

### Categories
```typescript
{
  categoryId: string,
  categoryName: string,
  disabled: boolean,
  createdAt: string
}
```

## 🔧 Fonctions Utilitaires

### Permissions (`src/utils/permissions.utils.ts`)

```typescript
// Vérifier si utilisateur est MAIN_ADMIN
isMainAdmin(user);

// Vérifier si utilisateur est CO_ADMIN
isCoAdmin(user);

// Vérifier si utilisateur a n'importe quel statut admin
isAdmin(user);

// Vérifier permissions spécifiques
hasPermission(user, ADMIN_STATUS.MAIN_ADMIN);

// Obtenir le label de permission
getPermissionLabel(user); // "Administrateur principal"
```

### Firestore (`src/utils/firebase/firestore.utils.ts`)

```typescript
// Statistiques
getTotalUsersCount();
getTotalProductsCount();
getTotalInnovationsCount();
getTotalBlogsCount();
getTotalCategoriesCount();

// Gestion utilisateurs
upgradeUserToCoAdmin(user);
downgradeCoAdminUser(user);
disableFirebaseUser(user);
enableFirebaseUser(user);

// Gestion produits
createOrUpdateProduct(product);
disableFirestoreProduct(product);
enableFirestoreProduct(product);
fetchFirestoreProductsByChunk(limit, categoryId, lastDoc);

// Gestion blogs
createOrUpdateBlog(blog);
disableFirestoreBlog(blog);
enableFirestoreBlog(blog);
fetchFirestoreBlogsByChunk(limit, adminView, lastDoc);
```

## 🚀 Développement

### Ajouter une nouvelle fonctionnalité admin

1. **Créer la page** dans `src/pages/admin-pages/`
2. **Ajouter la route** dans `src/App.tsx`
3. **Ajouter au dashboard** dans `src/constants/data.tsx` (adminDashboardRoutes)
4. **Protéger avec** `AdminProtectedRoute` et le bon niveau de permission
5. **Créer les composants** nécessaires dans `src/components/admin-components/`

### Structure recommandée pour une page admin

```typescript
import { useState, useRef, useEffect, useMemo } from 'react';
import SearchFilter from '@/components/admin-components/search-filter.component';
import StatusFilter, { FilterStatus } from '@/components/admin-components/status-filter.component';
import BaseButton from '@/components/base-button/base-button.component';
import LoaderItem from '@/components/loader/loader.component';

const ManageXPage = () => {
  const [items, setItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<FilterStatus>('all');
  const [isLoading, setIsLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  
  // Filtrage
  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      if (statusFilter === 'active' && item.disabled) return false;
      if (statusFilter === 'disabled' && !item.disabled) return false;
      
      if (searchTerm) {
        return item.name.toLowerCase().includes(searchTerm.toLowerCase());
      }
      
      return true;
    });
  }, [items, searchTerm, statusFilter]);
  
  return (
    <div className="flex flex-col mx-auto py-4 px-4">
      {/* Header avec titre et bouton */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-dark">
          Gérer X
        </h2>
        <BaseButton onClick={handleCreate}>Créer</BaseButton>
      </div>
      
      {/* Recherche et filtres */}
      <div className="flex gap-4 mb-6">
        <SearchFilter
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          placeholder="Rechercher..."
          className="flex-1"
        />
        <StatusFilter
          currentStatus={statusFilter}
          onStatusChange={setStatusFilter}
        />
      </div>
      
      {/* Contenu */}
      {/* ... */}
    </div>
  );
};
```

## 📌 Notes importantes

- Les fichiers `.env.local` ne sont jamais commités
- Les règles Firestore doivent être configurées pour la sécurité
- Les images sont stockées dans Firebase Storage
- Infinite scroll avec IntersectionObserver pour les performances
- Redux pour la gestion d'état globale
- Redux-Saga pour les effets asynchrones

## 🔒 Sécurité

### Règles Firestore

Les règles sont définies dans `firestore.rules` et protègent :
- La collection Users : lecture auth, écriture propriétaire uniquement
- Les autres collections : lecture publique, écriture auth

### Protection des routes

Toutes les routes admin sont protégées par :
- `AuthProtectedRoute` : vérifie l'authentification
- `AdminProtectedRoute` : vérifie le niveau admin requis

## 📚 Ressources

- [Firebase Documentation](https://firebase.google.com/docs)
- [React Router v6](https://reactrouter.com/)
- [Redux Toolkit](https://redux-toolkit.js.org/)
- [Tailwind CSS](https://tailwindcss.com/)


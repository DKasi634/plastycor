import { ADMIN_STATUS, IUser } from "@/api/types";

/**
 * Utilitaires de gestion des permissions administrateur
 * 
 * Hiérarchie des permissions :
 * - MAIN_ADMIN : Accès complet à toutes les fonctionnalités admin
 * - CO_ADMIN : Peut créer et gérer du contenu (produits, blogs, innovations)
 * - USER : Utilisateur standard sans privilèges admin
 */

/**
 * Vérifie si un utilisateur a le statut d'administrateur principal
 */
export const isMainAdmin = (user: IUser | null): boolean => {
  return user?.adminStatus === ADMIN_STATUS.MAIN_ADMIN;
};

/**
 * Vérifie si un utilisateur a le statut de co-administrateur
 */
export const isCoAdmin = (user: IUser | null): boolean => {
  return user?.adminStatus === ADMIN_STATUS.CO_ADMIN;
};

/**
 * Vérifie si un utilisateur a au moins le niveau co-administrateur
 */
export const isAdmin = (user: IUser | null): boolean => {
  return user?.adminStatus === ADMIN_STATUS.MAIN_ADMIN || 
         user?.adminStatus === ADMIN_STATUS.CO_ADMIN;
};

/**
 * Vérifie si un utilisateur a les permissions requises pour une action
 * @param user L'utilisateur à vérifier
 * @param requiredStatus Le statut minimal requis
 * @returns true si l'utilisateur a les permissions requises
 */
export const hasPermission = (
  user: IUser | null, 
  requiredStatus: ADMIN_STATUS
): boolean => {
  if (!user || !user.adminStatus) return false;
  
  // MAIN_ADMIN a accès à tout
  if (user.adminStatus === ADMIN_STATUS.MAIN_ADMIN) return true;
  
  // CO_ADMIN a accès seulement si le statut requis est CO_ADMIN
  if (user.adminStatus === ADMIN_STATUS.CO_ADMIN && requiredStatus === ADMIN_STATUS.CO_ADMIN) {
    return true;
  }
  
  return false;
};

/**
 * Retourne les permissions d'un utilisateur sous forme lisible
 */
export const getPermissionLabel = (user: IUser | null): string => {
  if (!user || !user.adminStatus) return "Utilisateur";
  
  switch (user.adminStatus) {
    case ADMIN_STATUS.MAIN_ADMIN:
      return "Administrateur principal";
    case ADMIN_STATUS.CO_ADMIN:
      return "Co-administrateur";
    default:
      return "Utilisateur";
  }
};

/**
 * Liste des actions disponibles par niveau de permission
 */
export const PERMISSIONS_MAP = {
  [ADMIN_STATUS.MAIN_ADMIN]: [
    'Accès au tableau de bord admin',
    'Gestion des utilisateurs',
    'Gestion des catégories',
    'Gestion des produits',
    'Gestion des innovations',
    'Gestion des blogs',
    'Création et édition de contenu',
    'Activation/Désactivation de comptes'
  ],
  [ADMIN_STATUS.CO_ADMIN]: [
    'Création de produits',
    'Édition de produits',
    'Création d\'articles de blog',
    'Édition d\'articles de blog',
    'Création d\'innovations',
    'Édition d\'innovations'
  ]
} as const;


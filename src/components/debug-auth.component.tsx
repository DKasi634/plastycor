/**
 * 🔍 COMPOSANT DE DEBUG TEMPORAIRE
 * 
 * Ce composant affiche l'état de l'authentification en temps réel
 * pour diagnostiquer les problèmes d'admin.
 * 
 * À RETIRER EN PRODUCTION !
 */

import { useSelector } from 'react-redux';
import { selectCurrentUser } from '@/store/auth/auth.selector';
import { ADMIN_STATUS } from '@/api/types';
import { useState } from 'react';

const DebugAuth = () => {
  const currentUser = useSelector(selectCurrentUser);
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) {
    return (
      <button
        onClick={() => setIsVisible(true)}
        className="fixed bottom-4 right-4 bg-red-500 text-white px-4 py-2 rounded-full shadow-lg hover:bg-red-600 z-50"
      >
        🔍 Debug Auth
      </button>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 bg-gray-900 text-white p-4 rounded-lg shadow-2xl max-w-md z-50 text-xs font-mono">
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-lg font-bold">🔍 Auth Debug</h3>
        <button
          onClick={() => setIsVisible(false)}
          className="text-red-400 hover:text-red-300 font-bold"
        >
          ✕
        </button>
      </div>

      <div className="space-y-2">
        {/* État de Connexion */}
        <div className="border-b border-gray-700 pb-2">
          <p className="text-gray-400">État:</p>
          <p className={`font-bold ${currentUser ? 'text-green-400' : 'text-red-400'}`}>
            {currentUser ? '✅ Connecté' : '❌ Non connecté'}
          </p>
        </div>

        {/* Email */}
        {currentUser && (
          <div className="border-b border-gray-700 pb-2">
            <p className="text-gray-400">Email:</p>
            <p className="font-bold text-blue-400 break-all">{currentUser.email}</p>
          </div>
        )}

        {/* Admin Status */}
        <div className="border-b border-gray-700 pb-2">
          <p className="text-gray-400">Admin Status:</p>
          <p className="font-bold">
            {currentUser?.adminStatus || <span className="text-yellow-400">null (pas admin)</span>}
          </p>
        </div>

        {/* Vérifications */}
        <div className="border-b border-gray-700 pb-2">
          <p className="text-gray-400 mb-1">Vérifications:</p>
          <div className="space-y-1">
            <p className={currentUser?.adminStatus === ADMIN_STATUS.MAIN_ADMIN ? 'text-green-400' : 'text-red-400'}>
              {currentUser?.adminStatus === ADMIN_STATUS.MAIN_ADMIN ? '✅' : '❌'} Est MAIN_ADMIN
            </p>
            <p className={currentUser?.adminStatus === ADMIN_STATUS.CO_ADMIN ? 'text-green-400' : 'text-red-400'}>
              {currentUser?.adminStatus === ADMIN_STATUS.CO_ADMIN ? '✅' : '❌'} Est CO_ADMIN
            </p>
            <p className={!currentUser?.disabled ? 'text-green-400' : 'text-red-400'}>
              {!currentUser?.disabled ? '✅' : '❌'} Compte actif
            </p>
          </div>
        </div>

        {/* Accès aux Fonctionnalités */}
        <div className="pb-2">
          <p className="text-gray-400 mb-1">Accès:</p>
          <div className="space-y-1">
            <p className={currentUser?.adminStatus === ADMIN_STATUS.MAIN_ADMIN ? 'text-green-400' : 'text-orange-400'}>
              {currentUser?.adminStatus === ADMIN_STATUS.MAIN_ADMIN ? '✅' : '❌'} Dashboard Admin
            </p>
            <p className={currentUser?.adminStatus === ADMIN_STATUS.MAIN_ADMIN ? 'text-green-400' : 'text-orange-400'}>
              {currentUser?.adminStatus === ADMIN_STATUS.MAIN_ADMIN ? '✅' : '❌'} Gérer Utilisateurs
            </p>
            <p className={currentUser?.adminStatus ? 'text-green-400' : 'text-orange-400'}>
              {currentUser?.adminStatus ? '✅' : '❌'} Créer Contenu
            </p>
          </div>
        </div>

        {/* Actions Suggérées */}
        {!currentUser && (
          <div className="bg-red-900/30 p-2 rounded">
            <p className="text-red-300 font-bold">⚠️ Non connecté</p>
            <p className="text-xs text-gray-300 mt-1">
              Connectez-vous via <a href="/signin" className="underline">/signin</a>
            </p>
          </div>
        )}

        {currentUser && !currentUser.adminStatus && (
          <div className="bg-yellow-900/30 p-2 rounded">
            <p className="text-yellow-300 font-bold">⚠️ Pas de statut admin</p>
            <p className="text-xs text-gray-300 mt-1">
              Ajoutez <code className="bg-gray-800 px-1">adminStatus: "MAIN_ADMIN"</code> dans Firestore
            </p>
          </div>
        )}

        {currentUser?.adminStatus === ADMIN_STATUS.CO_ADMIN && (
          <div className="bg-orange-900/30 p-2 rounded">
            <p className="text-orange-300 font-bold">⚠️ CO_ADMIN uniquement</p>
            <p className="text-xs text-gray-300 mt-1">
              Changez en <code className="bg-gray-800 px-1">"MAIN_ADMIN"</code> pour accès complet
            </p>
          </div>
        )}

        {currentUser?.adminStatus === ADMIN_STATUS.MAIN_ADMIN && (
          <div className="bg-green-900/30 p-2 rounded">
            <p className="text-green-300 font-bold">✅ Accès Admin Complet</p>
            <p className="text-xs text-gray-300 mt-1">
              Le menu "Admin" devrait être visible
            </p>
          </div>
        )}

        {/* Données Complètes */}
        <details className="mt-2">
          <summary className="cursor-pointer text-gray-400 hover:text-white">
            Voir données complètes
          </summary>
          <pre className="mt-2 bg-black p-2 rounded overflow-auto max-h-40 text-xs">
            {JSON.stringify(currentUser, null, 2)}
          </pre>
        </details>
      </div>

      <p className="text-xs text-gray-500 mt-3 text-center">
        ⚠️ À retirer en production
      </p>
    </div>
  );
};

export default DebugAuth;


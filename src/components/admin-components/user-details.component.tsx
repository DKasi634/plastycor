/**
 * Composant de Détails d'un Utilisateur
 * Affiche toutes les informations détaillées d'un utilisateur avec actions admin
 */

import { IUser, ADMIN_STATUS } from '@/api/types';
import React from 'react';
import { 
  FiX, 
  FiMail, 
  FiPhone, 
  FiCalendar, 
  FiMapPin,
  FiUser,
  FiCheckCircle,
  FiXCircle,
  FiShield,
  FiArrowUp,
  FiArrowDown
} from 'react-icons/fi';
import BaseButton, { buttonType } from '../base-button/base-button.component';

interface UserDetailsProps {
  user: IUser;
  onClose: () => void;
  onPromote?: (user: IUser) => void;
  onDemote?: (user: IUser) => void;
  onToggleStatus?: (user: IUser) => void;
  loading?: boolean;
}

const UserDetails: React.FC<UserDetailsProps> = ({
  user,
  onClose,
  onPromote,
  onDemote,
  onToggleStatus,
  loading = false,
}) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getAdminBadge = (status: ADMIN_STATUS | null) => {
    if (!status) {
      return (
        <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
          Utilisateur Standard
        </span>
      );
    }

    if (status === ADMIN_STATUS.MAIN_ADMIN) {
      return (
        <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium flex items-center gap-1">
          <FiShield className="w-4 h-4" />
          Administrateur Principal
        </span>
      );
    }

    return (
      <span className="px-3 py-1 bg-blue/20 text-blue rounded-full text-sm font-medium flex items-center gap-1">
        <FiShield className="w-4 h-4" />
        Co-Administrateur
      </span>
    );
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-900">Détails de l'Utilisateur</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition-colors"
            title="Fermer"
            aria-label="Fermer"
          >
            <FiX className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Profile Picture & Name */}
          <div className="flex items-center gap-4">
            <img
              src={user.profilePicture}
              alt={`${user.firstName} ${user.lastName}`}
              className="w-20 h-20 rounded-full object-cover border-2 border-gray-200"
            />
            <div>
              <h3 className="text-2xl font-bold text-gray-900">
                {user.firstName} {user.lastName}
              </h3>
              <div className="mt-2">
                {getAdminBadge(user.adminStatus)}
              </div>
            </div>
          </div>

          {/* Info Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Email */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-gray-600">
                <FiMail className="w-4 h-4" />
                <span className="text-sm font-medium">Email</span>
              </div>
              <p className="text-gray-900 break-all">{user.email}</p>
            </div>

            {/* Téléphone */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-gray-600">
                <FiPhone className="w-4 h-4" />
                <span className="text-sm font-medium">Téléphone</span>
              </div>
              <p className="text-gray-900">{user.phoneNumber || 'Non renseigné'}</p>
            </div>

            {/* Localisation */}
            {user.location && (
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-gray-600">
                  <FiMapPin className="w-4 h-4" />
                  <span className="text-sm font-medium">Localisation</span>
                </div>
                <p className="text-gray-900">
                  {user.location.city}, {user.location.country}
                </p>
              </div>
            )}

            {/* Organisation */}
            {user.organisation && (
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-gray-600">
                  <FiUser className="w-4 h-4" />
                  <span className="text-sm font-medium">Organisation</span>
                </div>
                <p className="text-gray-900">{user.organisation}</p>
              </div>
            )}

            {/* Date de création */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-gray-600">
                <FiCalendar className="w-4 h-4" />
                <span className="text-sm font-medium">Membre depuis</span>
              </div>
              <p className="text-gray-900">{formatDate(user.createdAt)}</p>
            </div>

            {/* Statut du compte */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-gray-600">
                {user.disabled ? <FiXCircle className="w-4 h-4" /> : <FiCheckCircle className="w-4 h-4" />}
                <span className="text-sm font-medium">Statut du Compte</span>
              </div>
              <div>
                <span
                  className={`
                    px-3 py-1 rounded-full text-sm font-medium
                    ${user.disabled ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}
                  `}
                >
                  {user.disabled ? 'Désactivé' : 'Actif'}
                </span>
              </div>
            </div>
          </div>

          {/* Bio */}
          {user.bio && (
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-gray-900">Bio</h3>
              <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                {user.bio}
              </p>
            </div>
          )}

          {/* Tags */}
          {user.tags && user.tags.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-gray-900">Compétences / Tags</h3>
              <div className="flex flex-wrap gap-2">
                {user.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-blue/10 text-blue rounded-full text-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 px-6 py-4 flex flex-wrap gap-3 justify-end">
          <BaseButton
            type={buttonType.default}
            clickHandler={onClose}
            disabled={loading}
          >
            Fermer
          </BaseButton>

          {onToggleStatus && (
            <BaseButton
              type={user.disabled ? buttonType.green : buttonType.default}
              clickHandler={() => onToggleStatus(user)}
              disabled={loading}
              className="flex items-center gap-2"
            >
              {user.disabled ? (
                <>
                  <FiCheckCircle className="w-4 h-4" />
                  Activer le Compte
                </>
              ) : (
                <>
                  <FiXCircle className="w-4 h-4" />
                  Désactiver le Compte
                </>
              )}
            </BaseButton>
          )}

          {onDemote && user.adminStatus === ADMIN_STATUS.CO_ADMIN && (
            <BaseButton
              type={buttonType.default}
              clickHandler={() => onDemote(user)}
              disabled={loading}
              className="flex items-center gap-2"
            >
              <FiArrowDown className="w-4 h-4" />
              Rétrograder
            </BaseButton>
          )}

          {onPromote && !user.adminStatus && (
            <BaseButton
              type={buttonType.green}
              clickHandler={() => onPromote(user)}
              disabled={loading}
              className="flex items-center gap-2"
            >
              <FiArrowUp className="w-4 h-4" />
              Promouvoir CO_ADMIN
            </BaseButton>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserDetails;


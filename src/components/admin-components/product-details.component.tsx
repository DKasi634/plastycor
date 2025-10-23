/**
 * Composant de Détails d'un Produit
 * Affiche toutes les informations détaillées d'un produit
 */

import { ApiProduct } from '@/api/types';
import React from 'react';
import { FiX, FiEdit, FiTrash2, FiCheckCircle, FiXCircle, FiUser, FiTag, FiDollarSign, FiCalendar } from 'react-icons/fi';
import BaseButton, { buttonType } from '../base-button/base-button.component';
import { useNavigate } from 'react-router-dom';

interface ProductDetailsProps {
  product: ApiProduct;
  onClose: () => void;
  onEdit?: (product: ApiProduct) => void;
  onDelete?: (product: ApiProduct) => void;
  onToggleStatus?: (product: ApiProduct) => void;
  loading?: boolean;
}

const ProductDetails: React.FC<ProductDetailsProps> = ({
  product,
  onClose,
  onEdit,
  onDelete,
  onToggleStatus,
  loading = false,
}) => {
  const navigate = useNavigate();

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-900">Détails du Produit</h2>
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
          {/* Images Gallery */}
          {product.images && product.images.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-gray-900">Images</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {product.images.map((image, index) => (
                  <img
                    key={index}
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-48 object-cover rounded-lg border border-gray-200"
                  />
                ))}
              </div>
            </div>
          )}

          {/* Info Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Nom */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-gray-600">
                <FiTag className="w-4 h-4" />
                <span className="text-sm font-medium">Nom du Produit</span>
              </div>
              <p className="text-lg font-semibold text-gray-900">{product.name}</p>
            </div>

            {/* Prix */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-gray-600">
                <FiDollarSign className="w-4 h-4" />
                <span className="text-sm font-medium">Prix</span>
              </div>
              <p className="text-lg font-semibold text-green-600">${product.price}</p>
            </div>

            {/* Propriétaire */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-gray-600">
                <FiUser className="w-4 h-4" />
                <span className="text-sm font-medium">Propriétaire</span>
              </div>
              <p className="text-gray-900">{product.ownerEmail}</p>
            </div>

            {/* Catégorie */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-gray-600">
                <FiTag className="w-4 h-4" />
                <span className="text-sm font-medium">Catégorie</span>
              </div>
              <p className="text-gray-900">{product.categoryId}</p>
            </div>

            {/* Date de création */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-gray-600">
                <FiCalendar className="w-4 h-4" />
                <span className="text-sm font-medium">Créé le</span>
              </div>
              <p className="text-gray-900">{formatDate(product.createdAt)}</p>
            </div>

            {/* Statut */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-gray-600">
                {product.disabled ? <FiXCircle className="w-4 h-4" /> : <FiCheckCircle className="w-4 h-4" />}
                <span className="text-sm font-medium">Statut</span>
              </div>
              <div>
                <span
                  className={`
                    px-3 py-1 rounded-full text-sm font-medium
                    ${product.disabled ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}
                  `}
                >
                  {product.disabled ? 'Désactivé' : 'Actif'}
                </span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-gray-900">Description</h3>
            <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
              {product.description}
            </p>
          </div>

          {/* ID */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-xs text-gray-500">ID: {product.id}</p>
          </div>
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

          {onEdit && (
            <BaseButton
              type={buttonType.green}
              clickHandler={() => navigate(`/me/edit-product/${product.id}`)}
              disabled={loading}
              className="flex items-center gap-2"
            >
              <FiEdit className="w-4 h-4" />
              Éditer
            </BaseButton>
          )}

          {onToggleStatus && (
            <BaseButton
              type={product.disabled ? buttonType.green : buttonType.default}
              clickHandler={() => onToggleStatus(product)}
              disabled={loading}
              className="flex items-center gap-2"
            >
              {product.disabled ? (
                <>
                  <FiCheckCircle className="w-4 h-4" />
                  Activer
                </>
              ) : (
                <>
                  <FiXCircle className="w-4 h-4" />
                  Désactiver
                </>
              )}
            </BaseButton>
          )}

          {onDelete && (
            <BaseButton
              type={buttonType.danger}
              clickHandler={() => onDelete(product)}
              disabled={loading}
              className="flex items-center gap-2"
            >
              <FiTrash2 className="w-4 h-4" />
              Supprimer
            </BaseButton>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;


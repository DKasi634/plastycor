/**
 * Composant de Table de Données Générique pour l'Admin
 * Affiche les données de manière tabulaire avec pagination et actions
 */

import React, { ReactNode } from 'react';
import BaseButton from '../base-button/base-button.component';
import LoaderItem from '../loader/loader.component';
import { FiEye, FiEdit, FiTrash2, FiCheckCircle, FiXCircle } from 'react-icons/fi';

export interface TableColumn<T> {
  key: string;
  label: string;
  render?: (item: T) => ReactNode;
  width?: string; // ex: "200px" ou "20%"
}

export interface TableAction<T> {
  icon: ReactNode;
  label: string;
  onClick: (item: T) => void;
  variant?: 'primary' | 'secondary' | 'danger' | 'success';
  show?: (item: T) => boolean; // Condition pour afficher l'action
}

interface DataTableProps<T> {
  data: T[];
  columns: TableColumn<T>[];
  actions?: TableAction<T>[];
  loading?: boolean;
  emptyMessage?: string;
  onRowClick?: (item: T) => void;
  selectedRow?: T | null;
  keyExtractor: (item: T) => string;
}

const DataTable = <T,>({
  data,
  columns,
  actions = [],
  loading = false,
  emptyMessage = "Aucune donnée disponible",
  onRowClick,
  selectedRow,
  keyExtractor,
}: DataTableProps<T>) => {
  
  const getActionVariantClass = (variant?: string) => {
    switch (variant) {
      case 'danger':
        return 'text-red-600 hover:bg-red-50';
      case 'success':
        return 'text-green-600 hover:bg-green-50';
      case 'secondary':
        return 'text-gray-600 hover:bg-gray-50';
      default:
        return 'text-blue hover:bg-blue/10';
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <LoaderItem />
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="w-full overflow-x-auto bg-white rounded-lg shadow-sm border border-gray-200">
      <table className="w-full">
        <thead className="bg-gray-50 border-b border-gray-200">
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider"
                style={column.width ? { width: column.width } : undefined}
              >
                {column.label}
              </th>
            ))}
            {actions.length > 0 && (
              <th className="px-6 py-4 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Actions
              </th>
            )}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {data.map((item) => {
            const isSelected = selectedRow && keyExtractor(selectedRow) === keyExtractor(item);
            return (
              <tr
                key={keyExtractor(item)}
                onClick={() => onRowClick?.(item)}
                className={`
                  ${onRowClick ? 'cursor-pointer hover:bg-blue/5' : ''}
                  ${isSelected ? 'bg-blue/10' : 'bg-white'}
                  transition-colors duration-150
                `}
              >
                {columns.map((column) => (
                  <td key={column.key} className="px-6 py-4 text-sm text-gray-900">
                    {column.render ? column.render(item) : (item as any)[column.key]}
                  </td>
                ))}
                {actions.length > 0 && (
                  <td className="px-6 py-4">
                    <div className="flex justify-end gap-2">
                      {actions.map((action, index) => {
                        // Vérifier si l'action doit être affichée
                        if (action.show && !action.show(item)) {
                          return null;
                        }
                        
                        return (
                          <button
                            key={index}
                            onClick={(e) => {
                              e.stopPropagation(); // Empêcher onRowClick
                              action.onClick(item);
                            }}
                            className={`
                              p-2 rounded-lg transition-all duration-200
                              ${getActionVariantClass(action.variant)}
                            `}
                            title={action.label}
                          >
                            {action.icon}
                          </button>
                        );
                      })}
                    </div>
                  </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

// Composants d'icônes d'actions communes
export const TableActions = {
  View: <FiEye className="w-4 h-4" />,
  Edit: <FiEdit className="w-4 h-4" />,
  Delete: <FiTrash2 className="w-4 h-4" />,
  Enable: <FiCheckCircle className="w-4 h-4" />,
  Disable: <FiXCircle className="w-4 h-4" />,
};

export default DataTable;


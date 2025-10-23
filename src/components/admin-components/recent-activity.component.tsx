/**
 * Composant Activités Récentes
 * Affiche les dernières actions effectuées sur la plateforme
 */

import React from 'react';
import { 
  FiUsers, 
  FiPackage, 
  FiFileText, 
  FiZap, 
  FiClock 
} from 'react-icons/fi';

interface Activity {
  id: string;
  type: 'user' | 'product' | 'blog' | 'innovation';
  action: string;
  description: string;
  time: string;
  icon: React.ReactNode;
  color: string;
  bgColor: string;
}

// Données simulées - À remplacer par de vraies données
const recentActivities: Activity[] = [
  {
    id: '1',
    type: 'user',
    action: 'Nouvel utilisateur',
    description: 'Jean Martin s\'est inscrit',
    time: 'Il y a 5 minutes',
    icon: <FiUsers className="w-4 h-4" />,
    color: 'text-blue-600',
    bgColor: 'bg-blue-100',
  },
  {
    id: '2',
    type: 'product',
    action: 'Produit ajouté',
    description: 'Sac en plastique recyclé',
    time: 'Il y a 12 minutes',
    icon: <FiPackage className="w-4 h-4" />,
    color: 'text-green-600',
    bgColor: 'bg-green-100',
  },
  {
    id: '3',
    type: 'blog',
    action: 'Article publié',
    description: 'Guide du recyclage plastique',
    time: 'Il y a 1 heure',
    icon: <FiFileText className="w-4 h-4" />,
    color: 'text-purple-600',
    bgColor: 'bg-purple-100',
  },
  {
    id: '4',
    type: 'innovation',
    action: 'Innovation ajoutée',
    description: 'Nouvelle technique de tri',
    time: 'Il y a 2 heures',
    icon: <FiZap className="w-4 h-4" />,
    color: 'text-orange-600',
    bgColor: 'bg-orange-100',
  },
  {
    id: '5',
    type: 'product',
    action: 'Produit modifié',
    description: 'Table en palettes - Prix mis à jour',
    time: 'Il y a 3 heures',
    icon: <FiPackage className="w-4 h-4" />,
    color: 'text-green-600',
    bgColor: 'bg-green-100',
  },
];

const RecentActivity: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-blue/10 rounded-lg">
            <FiClock className="w-5 h-5 text-blue" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Activités Récentes</h2>
            <p className="text-sm text-gray-600">Dernières actions sur la plateforme</p>
          </div>
        </div>
        <button className="text-sm text-blue hover:text-blue/80 font-medium transition-colors">
          Voir tout
        </button>
      </div>

      <div className="space-y-3">
        {recentActivities.map((activity, index) => (
          <div
            key={activity.id}
            className="group relative flex items-start gap-4 p-4 rounded-xl bg-gradient-to-r from-gray-50 to-white border border-gray-100 hover:border-blue/30 hover:shadow-md transition-all duration-200"
          >
            {/* Ligne de connexion (sauf pour le dernier) */}
            {index < recentActivities.length - 1 && (
              <div className="absolute left-8 top-14 bottom-0 w-px bg-gradient-to-b from-gray-200 to-transparent"></div>
            )}

            {/* Icône */}
            <div className={`
              relative z-10 ${activity.bgColor} ${activity.color} 
              p-3 rounded-xl flex-shrink-0
              group-hover:scale-110 transition-transform duration-200
            `}>
              {activity.icon}
            </div>

            {/* Contenu */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2 mb-1">
                <h3 className="font-semibold text-gray-900 text-sm group-hover:text-blue transition-colors">
                  {activity.action}
                </h3>
                <span className="text-xs text-gray-500 flex items-center gap-1 flex-shrink-0">
                  <FiClock className="w-3 h-3" />
                  {activity.time}
                </span>
              </div>
              <p className="text-sm text-gray-600 truncate">
                {activity.description}
              </p>
            </div>

            {/* Indicateur hover */}
            <div className="absolute right-3 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="w-2 h-2 rounded-full bg-blue animate-pulse"></div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-4 pt-4 border-t border-gray-100">
        <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
            <span>Système actif</span>
          </div>
          <span className="text-gray-400">•</span>
          <span>Dernière mise à jour : il y a 1 minute</span>
        </div>
      </div>
    </div>
  );
};

export default RecentActivity;


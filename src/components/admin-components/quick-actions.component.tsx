/**
 * Composant Actions Rapides pour le Dashboard Admin
 * Liens rapides vers les actions courantes
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FiPlus, 
  FiUsers, 
  FiPackage, 
  FiFileText, 
  FiZap,
  FiArrowRight 
} from 'react-icons/fi';
import { ADMIN_ROUTE_PATHS } from '@/constants/data';

interface QuickAction {
  title: string;
  description: string;
  icon: React.ReactNode;
  link: string;
  color: string;
  bgColor: string;
}

const quickActions: QuickAction[] = [
  {
    title: 'Ajouter un Produit',
    description: 'Créer un nouveau produit',
    icon: <FiPackage className="w-5 h-5" />,
    link: '/me/post',
    color: 'text-green-600',
    bgColor: 'bg-green-100',
  },
  {
    title: 'Nouveau Blog',
    description: 'Rédiger un article',
    icon: <FiFileText className="w-5 h-5" />,
    link: '/me/create-blog',
    color: 'text-purple-600',
    bgColor: 'bg-purple-100',
  },
  {
    title: 'Gérer Utilisateurs',
    description: 'Voir tous les utilisateurs',
    icon: <FiUsers className="w-5 h-5" />,
    link: ADMIN_ROUTE_PATHS.MANAGE_USERS,
    color: 'text-blue-600',
    bgColor: 'bg-blue-100',
  },
  {
    title: 'Ajouter Innovation',
    description: 'Créer une innovation',
    icon: <FiZap className="w-5 h-5" />,
    link: '/univartize/create',
    color: 'text-orange-600',
    bgColor: 'bg-orange-100',
  },
];

const QuickActions: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-blue/10 rounded-lg">
            <FiPlus className="w-5 h-5 text-blue" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Actions Rapides</h2>
            <p className="text-sm text-gray-600">Accès direct aux fonctionnalités</p>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {quickActions.map((action, index) => (
          <Link
            key={index}
            to={action.link}
            className="group relative bg-gradient-to-br from-gray-50 to-white rounded-xl p-4 border border-gray-200/80 hover:border-blue/30 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
          >
            {/* Décoration */}
            <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-blue/5 to-transparent rounded-full -mr-8 -mt-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            
            <div className="relative flex flex-col h-full">
              <div className={`${action.bgColor} ${action.color} p-3 rounded-xl w-fit mb-3 group-hover:scale-110 transition-transform duration-300`}>
                {action.icon}
              </div>
              
              <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-blue transition-colors">
                {action.title}
              </h3>
              
              <p className="text-sm text-gray-600 mb-3 flex-1">
                {action.description}
              </p>
              
              <div className="flex items-center gap-1 text-sm text-blue font-medium group-hover:gap-2 transition-all">
                <span>Accéder</span>
                <FiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;


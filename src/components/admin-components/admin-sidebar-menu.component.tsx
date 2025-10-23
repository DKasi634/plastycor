/**
 * Menu de Navigation Latéral pour l'Admin
 * Menu avec sous-menus déroulants organisés par catégories
 */

import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { ADMIN_ROUTE_PATHS } from '@/constants/data';
import { 
  FiUsers, 
  FiList, 
  FiPackage, 
  FiZap, 
  FiFileText,
  FiHome,
  FiChevronDown,
  FiChevronRight,
  FiBarChart2,
  FiLayers,
  FiActivity
} from 'react-icons/fi';

interface SubMenuItem {
  label: string;
  path: string;
  icon: React.ReactNode;
  description: string;
}

interface AdminMenuItem {
  label: string;
  path?: string;
  icon: React.ReactNode;
  description: string;
  subItems?: SubMenuItem[];
}

const adminMenuItems: AdminMenuItem[] = [
  {
    label: 'Tableau de Bord',
    path: '/me/admin',
    icon: <FiHome className="w-5 h-5" />,
    description: 'Vue d\'ensemble',
  },
  {
    label: 'Gestion du Contenu',
    icon: <FiLayers className="w-5 h-5" />,
    description: 'Gérer tout le contenu',
    subItems: [
      {
        label: 'Produits',
        path: ADMIN_ROUTE_PATHS.MANAGE_PRODUCTS,
        icon: <FiPackage className="w-4 h-4" />,
        description: 'Gérer les produits',
      },
      {
        label: 'Innovations',
        path: ADMIN_ROUTE_PATHS.MANAGE_INNOVATIONS,
        icon: <FiZap className="w-4 h-4" />,
        description: 'Gérer les innovations',
      },
      {
        label: 'Articles Blog',
        path: ADMIN_ROUTE_PATHS.MANAGE_BLOGS,
        icon: <FiFileText className="w-4 h-4" />,
        description: 'Créer et gérer les articles',
      },
      {
        label: 'Catégories',
        path: ADMIN_ROUTE_PATHS.MANAGE_CATEGORIES,
        icon: <FiList className="w-4 h-4" />,
        description: 'Gérer les catégories',
      },
    ],
  },
  {
    label: 'Utilisateurs',
    path: ADMIN_ROUTE_PATHS.MANAGE_USERS,
    icon: <FiUsers className="w-5 h-5" />,
    description: 'Gérer les profils',
  },
  {
    label: 'Statistiques',
    icon: <FiBarChart2 className="w-5 h-5" />,
    description: 'Analyses et rapports',
    subItems: [
      {
        label: 'Vue d\'ensemble',
        path: '/me/admin',
        icon: <FiActivity className="w-4 h-4" />,
        description: 'Statistiques globales',
      },
    ],
  },
];

const AdminSidebarMenu: React.FC = () => {
  const [openMenus, setOpenMenus] = useState<{ [key: string]: boolean }>({
    'Gestion du Contenu': true, // Ouvert par défaut
  });

  const toggleMenu = (label: string) => {
    setOpenMenus(prev => ({
      ...prev,
      [label]: !prev[label]
    }));
  };

  const renderMenuItem = (item: AdminMenuItem, index: number) => {
    const hasSubItems = item.subItems && item.subItems.length > 0;
    const isOpen = openMenus[item.label];

    if (hasSubItems) {
      return (
        <div key={index} className="mb-1">
          {/* Menu Parent avec sous-menus */}
          <button
            onClick={() => toggleMenu(item.label)}
            className={`
              w-full flex items-center justify-between px-4 py-3 rounded-xl
              transition-all duration-200 group relative overflow-hidden
              ${isOpen 
                ? 'bg-gradient-to-r from-blue/10 to-blue/5 text-blue' 
                : 'text-gray-700 hover:bg-blue/5 hover:text-blue'
              }
            `}
          >
            <div className="flex items-center gap-3 flex-1">
              <div className={`
                p-2 rounded-lg transition-all duration-200
                ${isOpen ? 'bg-blue/20 text-blue' : 'bg-blue/10 text-blue group-hover:bg-blue/20'}
              `}>
                {item.icon}
              </div>
              <div className="flex flex-col items-start">
                <span className="font-semibold text-sm">
                  {item.label}
                </span>
                <span className="text-xs mt-0.5 text-gray-500 group-hover:text-blue/70">
                  {item.description}
                </span>
              </div>
            </div>
            <FiChevronDown
              className={`
                w-4 h-4 transition-transform duration-300
                ${isOpen ? 'rotate-180 text-blue' : 'text-gray-400 group-hover:text-blue'}
              `}
            />
          </button>

          {/* Sous-menus avec animation */}
          <div 
            className={`
              overflow-hidden transition-all duration-300 ease-in-out
              ${isOpen ? 'max-h-96 opacity-100 mt-1' : 'max-h-0 opacity-0'}
            `}
          >
            <div className="ml-4 space-y-1 border-l-2 border-blue/20 pl-3">
              {item.subItems?.map((subItem, subIndex) => (
                <NavLink
                  key={subIndex}
                  to={subItem.path}
                  className={({ isActive }) =>
                    `
                    flex items-center justify-between px-3 py-2.5 rounded-lg
                    transition-all duration-200 group relative overflow-hidden
                    ${
                      isActive
                        ? 'bg-gradient-to-r from-blue to-blue/90 text-white shadow-md shadow-blue/20'
                        : 'text-gray-600 hover:bg-blue/5 hover:text-blue'
                    }
                  `
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-white rounded-r-full" />
                      )}
                      
                      <div className="flex items-center gap-2.5 flex-1">
                        <div className={`
                          p-1.5 rounded-md transition-all duration-200
                          ${isActive ? 'bg-white/20 text-white' : 'bg-blue/10 text-blue group-hover:bg-blue/15'}
                        `}>
                          {subItem.icon}
                        </div>
                        <div className="flex flex-col">
                          <span className={`font-medium text-xs ${isActive ? 'text-white' : ''}`}>
                            {subItem.label}
                          </span>
                          <span
                            className={`
                              text-[10px] mt-0.5
                              ${isActive ? 'text-white/70' : 'text-gray-500 group-hover:text-blue/70'}
                            `}
                          >
                            {subItem.description}
                          </span>
                        </div>
                      </div>
                      <FiChevronRight
                        className={`
                          w-3 h-3 transition-transform duration-200
                          ${isActive ? 'translate-x-1 text-white' : 'text-gray-400 group-hover:translate-x-1 group-hover:text-blue'}
                        `}
                      />
                    </>
                  )}
                </NavLink>
              ))}
            </div>
          </div>
        </div>
      );
    }

    // Menu simple sans sous-menus
    return (
      <NavLink
        key={index}
        to={item.path!}
        end={item.path === '/me/admin'}
        className={({ isActive }) =>
          `
          flex items-center justify-between px-4 py-3 rounded-xl mb-1
          transition-all duration-200 group relative overflow-hidden
          ${
            isActive
              ? 'bg-gradient-to-r from-blue to-blue/90 text-white shadow-lg shadow-blue/30'
              : 'text-gray-700 hover:bg-blue/5 hover:text-blue'
          }
        `
        }
      >
        {({ isActive }) => (
          <>
            {isActive && (
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-white rounded-r-full" />
            )}
            
            <div className="flex items-center gap-3 flex-1">
              <div className={`
                p-2 rounded-lg transition-all duration-200
                ${isActive ? 'bg-white/20' : 'bg-blue/10 group-hover:bg-blue/20'}
                ${isActive ? 'text-white' : 'text-blue'}
              `}>
                {item.icon}
              </div>
              <div className="flex flex-col">
                <span className={`font-semibold text-sm ${isActive ? 'text-white' : ''}`}>
                  {item.label}
                </span>
                <span
                  className={`
                    text-xs mt-0.5
                    ${isActive ? 'text-white/70' : 'text-gray-500 group-hover:text-blue/70'}
                  `}
                >
                  {item.description}
                </span>
              </div>
            </div>
            <FiChevronRight
              className={`
                w-4 h-4 transition-transform duration-200
                ${isActive ? 'translate-x-1 text-white' : 'text-gray-400 group-hover:translate-x-1 group-hover:text-blue'}
              `}
            />
          </>
        )}
      </NavLink>
    );
  };

  return (
    <nav className="w-full space-y-1">
      {adminMenuItems.map((item, index) => renderMenuItem(item, index))}
    </nav>
  );
};

export default AdminSidebarMenu;

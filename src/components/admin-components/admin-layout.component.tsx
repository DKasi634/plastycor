/**
 * Layout pour les Pages Admin
 * Layout complet avec header, sidebar et contenu
 */

import React, { ReactNode, useState } from 'react';
import AdminSidebarMenu from './admin-sidebar-menu.component';
import TopNavbar from '../top-navbar/top-navbar.component';
import { FiMenu, FiX, FiSettings, FiLogOut } from 'react-icons/fi';
import { useSelector } from 'react-redux';
import { selectCurrentUser } from '@/store/auth/auth.selector';

interface AdminLayoutProps {
  children: ReactNode;
}

const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const currentUser = useSelector(selectCurrentUser);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-purple-50/30">
      {/* Top Navigation Bar */}
      <TopNavbar />

      <div className="flex mt-[3rem]">
        {/* Mobile Menu Button - Fixed */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="lg:hidden fixed top-20 right-4 z-50 p-3 bg-gradient-to-r from-blue to-blue/90 text-white rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200"
          aria-label="Toggle menu"
          title={sidebarOpen ? "Fermer le menu" : "Ouvrir le menu"}
        >
          {sidebarOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
        </button>

      {/* Sidebar - Toujours Visible sur Desktop */}
      <aside
        className={`
          fixed lg:static top-0 left-0 h-screen bg-white border-r border-gray-200/80
          transition-transform duration-300 ease-in-out z-40 overflow-y-auto
          w-80 flex flex-col shadow-xl lg:shadow-none
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Header avec gradient */}
        <div className="relative bg-gradient-to-br from-blue via-blue/95 to-blue/90 p-6 border-b border-white/10">
          {/* Décoration en arrière-plan */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full -ml-12 -mb-12"></div>
          
          <div className="relative">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2.5 bg-white/20 backdrop-blur-sm rounded-xl border border-white/30">
                <FiSettings className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white tracking-tight">Admin Panel</h1>
                <p className="text-sm text-white/80 mt-0.5">Panneau de Gestion</p>
              </div>
            </div>
            
            {/* User Info */}
            {currentUser && (
              <div className="mt-4 pt-4 border-t border-white/20">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30">
                    <span className="text-white font-semibold text-sm">
                      {currentUser.displayName?.charAt(0).toUpperCase() || currentUser.email?.charAt(0).toUpperCase() || 'A'}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white truncate">
                      {currentUser.displayName || 'Administrateur'}
                    </p>
                    <p className="text-xs text-white/70 truncate">
                      {currentUser.email}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Menu Navigation */}
        <div className="flex-1 p-4 overflow-y-auto">
          <AdminSidebarMenu />
        </div>

        {/* Footer Info */}
        <div className="p-4 border-t border-gray-100 bg-gradient-to-br from-gray-50 to-white">
          <div className="bg-gradient-to-r from-blue/10 to-purple-50 rounded-xl p-4 border border-blue/20">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-blue/10 rounded-lg">
                <FiSettings className="w-4 h-4 text-blue" />
              </div>
              <div>
                <p className="text-xs font-semibold text-blue mb-1 flex items-center gap-1">
                  <span>✓</span> Accès Admin Complet
                </p>
                <p className="text-xs text-gray-600">
                  Toutes les fonctionnalités disponibles
                </p>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-30"
          onClick={() => setSidebarOpen(false)}
          aria-label="Fermer le menu"
        />
      )}

        {/* Main Content Area */}
        <main className="flex-1 overflow-x-hidden">
          <div className="p-4 lg:p-8 max-w-7xl mx-auto w-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;

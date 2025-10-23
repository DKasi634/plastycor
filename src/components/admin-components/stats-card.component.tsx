import React from 'react';
import { FiTrendingUp } from 'react-icons/fi';

interface StatsCardProps {
  title: string;
  value: number | string;
  icon: React.ReactNode;
  loading?: boolean;
  className?: string;
  trend?: number; // Pourcentage de changement (optionnel)
  color?: string; // Couleur personnalisée
}

const StatsCard: React.FC<StatsCardProps> = ({ 
  title, 
  value, 
  icon, 
  loading = false,
  className = "",
  trend,
  color = "blue"
}) => {
  const colorClasses = {
    blue: 'from-blue to-blue/80',
    green: 'from-green-500 to-green-600',
    orange: 'from-orange-500 to-orange-600',
    purple: 'from-purple-500 to-purple-600',
    pink: 'from-pink-500 to-pink-600',
  };

  const bgColorClasses = {
    blue: 'bg-blue/10',
    green: 'bg-green-100',
    orange: 'bg-orange-100',
    purple: 'bg-purple-100',
    pink: 'bg-pink-100',
  };

  const textColorClasses = {
    blue: 'text-blue',
    green: 'text-green-600',
    orange: 'text-orange-600',
    purple: 'text-purple-600',
    pink: 'text-pink-600',
  };

  const gradientClass = colorClasses[color as keyof typeof colorClasses] || colorClasses.blue;
  const bgClass = bgColorClasses[color as keyof typeof bgColorClasses] || bgColorClasses.blue;
  const textClass = textColorClasses[color as keyof typeof textColorClasses] || textColorClasses.blue;

  return (
    <div className={`
      group relative bg-white rounded-2xl shadow-sm border border-gray-200/80 
      p-6 transition-all duration-300 overflow-hidden
      hover:shadow-xl hover:border-${color}/30 hover:-translate-y-1
      ${className}
    `}>
      {/* Décoration en arrière-plan */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br opacity-5 rounded-full -mr-12 -mt-12 transition-transform duration-300 group-hover:scale-150"></div>
      
      <div className="relative flex items-start justify-between">
        <div className="flex-1">
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
            {title}
          </h3>
          {loading ? (
            <div className="space-y-2">
              <div className="h-10 w-24 bg-gray-200 animate-pulse rounded-lg"></div>
              {trend !== undefined && (
                <div className="h-4 w-16 bg-gray-200 animate-pulse rounded"></div>
              )}
            </div>
          ) : (
            <>
              <p className="text-4xl font-bold text-gray-900 mb-2">
                {typeof value === 'number' ? value.toLocaleString('fr-FR') : value}
              </p>
              {trend !== undefined && (
                <div className={`
                  flex items-center gap-1 text-sm font-medium
                  ${trend >= 0 ? 'text-green-600' : 'text-red-600'}
                `}>
                  <FiTrendingUp className={`w-4 h-4 ${trend < 0 ? 'rotate-180' : ''}`} />
                  <span>{Math.abs(trend)}%</span>
                  <span className="text-gray-500 text-xs ml-1">vs mois dernier</span>
                </div>
              )}
            </>
          )}
        </div>
        
        {/* Icône avec gradient */}
        <div className={`
          relative flex items-center justify-center 
          w-16 h-16 rounded-2xl text-white text-2xl
          bg-gradient-to-br ${gradientClass}
          shadow-lg shadow-${color}/30
          transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3
        `}>
          {icon}
          {/* Effet de brillance */}
          <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 rounded-2xl transition-opacity duration-300"></div>
        </div>
      </div>

      {/* Barre de progression en bas (optionnel, décoratif) */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-100 overflow-hidden">
        <div className={`h-full bg-gradient-to-r ${gradientClass} transition-all duration-1000 ease-out ${loading ? 'w-0' : 'w-full'}`}></div>
      </div>
    </div>
  );
};

export default StatsCard;

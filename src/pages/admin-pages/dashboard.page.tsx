
import AdminLayout from '@/components/admin-components/admin-layout.component';
import StatsCard from '@/components/admin-components/stats-card.component';
import QuickActions from '@/components/admin-components/quick-actions.component';
import RecentActivity from '@/components/admin-components/recent-activity.component';
import React, { useEffect, useState } from 'react';
import { 
  getTotalUsersCount, 
  getTotalProductsCount, 
  getTotalInnovationsCount, 
  getTotalBlogsCount, 
  getTotalCategoriesCount 
} from '@/utils/firebase/firestore.utils';
import { FiUsers, FiTrendingUp, FiActivity } from 'react-icons/fi';
import { AiOutlineInbox, AiOutlineUnorderedList } from 'react-icons/ai';
import { HiOutlineLightBulb } from 'react-icons/hi';
import { BsFileText } from 'react-icons/bs';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line
} from 'recharts';

interface DashboardStats {
  users: number;
  products: number;
  innovations: number;
  blogs: number;
  categories: number;
}

const DashboardPage: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats>({
    users: 0,
    products: 0,
    innovations: 0,
    blogs: 0,
    categories: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true);
      try {
        const [usersCount, productsCount, innovationsCount, blogsCount, categoriesCount] = await Promise.all([
          getTotalUsersCount(),
          getTotalProductsCount(),
          getTotalInnovationsCount(),
          getTotalBlogsCount(),
          getTotalCategoriesCount()
        ]);

        setStats({
          users: usersCount,
          products: productsCount,
          innovations: innovationsCount,
          blogs: blogsCount,
          categories: categoriesCount
        });
      } catch (error) {
        console.error('Erreur lors du chargement des statistiques:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  // Données pour les graphiques
  const pieChartData = [
    { name: 'Produits', value: stats.products, color: '#3B82F6' },
    { name: 'Innovations', value: stats.innovations, color: '#10B981' },
    { name: 'Articles', value: stats.blogs, color: '#F59E0B' },
    { name: 'Catégories', value: stats.categories, color: '#8B5CF6' },
  ];

  const barChartData = [
    { name: 'Utilisateurs', valeur: stats.users, color: '#3B82F6' },
    { name: 'Produits', valeur: stats.products, color: '#10B981' },
    { name: 'Innovations', valeur: stats.innovations, color: '#F59E0B' },
    { name: 'Blogs', valeur: stats.blogs, color: '#8B5CF6' },
    { name: 'Catégories', valeur: stats.categories, color: '#EC4899' },
  ];

  // Données d'activité simulées (vous pouvez les remplacer par de vraies données)
  const activityData = [
    { mois: 'Jan', utilisateurs: 12, produits: 8, blogs: 5 },
    { mois: 'Fév', utilisateurs: 19, produits: 12, blogs: 8 },
    { mois: 'Mar', utilisateurs: 25, produits: 15, blogs: 12 },
    { mois: 'Avr', utilisateurs: 32, produits: 20, blogs: 15 },
    { mois: 'Mai', utilisateurs: stats.users, produits: stats.products, blogs: stats.blogs },
  ];

  const trendData = [
    { semaine: 'S1', valeur: 40 },
    { semaine: 'S2', valeur: 65 },
    { semaine: 'S3', valeur: 52 },
    { semaine: 'S4', valeur: 78 },
    { semaine: 'S5', valeur: 95 },
  ];

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue to-blue/90 rounded-2xl shadow-lg p-8 text-white">
          <div className="flex items-center gap-3 mb-2">
            <FiActivity className="w-8 h-8" />
            <h1 className="text-3xl md:text-4xl font-bold">
              Tableau de Bord
            </h1>
          </div>
          <p className="text-white/90 mt-2">
            Vue d'ensemble des statistiques et de l'activité de la plateforme
          </p>
        </div>

        {/* Statistics Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          <StatsCard 
            title="Utilisateurs" 
            value={stats.users} 
            icon={<FiUsers />} 
            loading={loading}
            color="blue"
            trend={12.5}
          />
          <StatsCard 
            title="Produits" 
            value={stats.products} 
            icon={<AiOutlineInbox />} 
            loading={loading}
            color="green"
            trend={8.2}
          />
          <StatsCard 
            title="Innovations" 
            value={stats.innovations} 
            icon={<HiOutlineLightBulb />} 
            loading={loading}
            color="orange"
            trend={15.7}
          />
          <StatsCard 
            title="Articles Blog" 
            value={stats.blogs} 
            icon={<BsFileText />} 
            loading={loading}
            color="purple"
            trend={5.3}
          />
          <StatsCard 
            title="Catégories" 
            value={stats.categories} 
            icon={<AiOutlineUnorderedList />} 
            loading={loading}
            color="pink"
            trend={3.1}
          />
        </div>

        {/* Graphiques - 2 colonnes */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Graphique à barres */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-2 mb-6">
              <div className="p-2 bg-blue/10 rounded-lg">
                <FiActivity className="w-5 h-5 text-blue" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-900">Vue d'ensemble</h2>
                <p className="text-sm text-gray-600">Répartition du contenu</p>
              </div>
            </div>
            {loading ? (
              <div className="h-80 flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue"></div>
              </div>
            ) : (
              <ResponsiveContainer width="100%" height={320}>
                <BarChart data={barChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="name" stroke="#6B7280" style={{ fontSize: '12px' }} />
                  <YAxis stroke="#6B7280" style={{ fontSize: '12px' }} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#fff', 
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                    }}
                  />
                  <Bar dataKey="valeur" fill="#3B82F6" radius={[8, 8, 0, 0]}>
                    {barChartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>

          {/* Graphique circulaire */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-2 mb-6">
              <div className="p-2 bg-purple-100 rounded-lg">
                <AiOutlineUnorderedList className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-900">Distribution du Contenu</h2>
                <p className="text-sm text-gray-600">Répartition par type</p>
              </div>
            </div>
            {loading ? (
              <div className="h-80 flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
              </div>
            ) : (
              <ResponsiveContainer width="100%" height={320}>
                <PieChart>
                  <Pie
                    data={pieChartData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {pieChartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#fff', 
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Graphiques d'activité - Pleine largeur */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Graphique de tendance */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-2 mb-6">
              <div className="p-2 bg-green-100 rounded-lg">
                <FiTrendingUp className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-900">Tendance d'Activité</h2>
                <p className="text-sm text-gray-600">Évolution hebdomadaire</p>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="colorTrend" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="semaine" stroke="#6B7280" style={{ fontSize: '12px' }} />
                <YAxis stroke="#6B7280" style={{ fontSize: '12px' }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="valeur" 
                  stroke="#10B981" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorTrend)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Graphique d'activité mensuelle */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-2 mb-6">
              <div className="p-2 bg-orange-100 rounded-lg">
                <FiActivity className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-900">Activité Mensuelle</h2>
                <p className="text-sm text-gray-600">Croissance sur 5 mois</p>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={activityData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="mois" stroke="#6B7280" style={{ fontSize: '12px' }} />
                <YAxis stroke="#6B7280" style={{ fontSize: '12px' }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }}
                />
                <Legend />
                <Line type="monotone" dataKey="utilisateurs" stroke="#3B82F6" strokeWidth={2} />
                <Line type="monotone" dataKey="produits" stroke="#10B981" strokeWidth={2} />
                <Line type="monotone" dataKey="blogs" stroke="#F59E0B" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Actions Rapides et Activités Récentes */}
        <div className="grid gap-6 lg:grid-cols-2">
          <QuickActions />
          <RecentActivity />
        </div>

        {/* Quick Info */}
        <div className="bg-gradient-to-r from-blue/5 to-purple-50 rounded-xl border border-blue/20 p-6">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-blue/10 rounded-lg">
              <FiActivity className="w-6 h-6 text-blue" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Navigation</h2>
              <p className="text-gray-600 mb-3">
                Utilisez le menu de navigation à gauche pour accéder aux différentes sections de gestion. Tous les menus sont organisés par catégories avec des sous-menus déroulants.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-blue/10 text-blue text-sm rounded-full font-medium">
                  Gestion du Contenu
                </span>
                <span className="px-3 py-1 bg-purple-100 text-purple-700 text-sm rounded-full font-medium">
                  Utilisateurs
                </span>
                <span className="px-3 py-1 bg-green-100 text-green-700 text-sm rounded-full font-medium">
                  Statistiques
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default DashboardPage;

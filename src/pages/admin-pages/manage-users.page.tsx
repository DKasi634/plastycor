/**
 * Page de Gestion des Utilisateurs - Design Professionnel avec Table
 * Affiche tous les utilisateurs dans une table avec filtres et actions admin
 */

import { IUser, ADMIN_STATUS } from "@/api/types";
import AdminLayout from "@/components/admin-components/admin-layout.component";
import DataTable, { TableColumn, TableAction, TableActions } from "@/components/admin-components/data-table.component";
import UserDetails from "@/components/admin-components/user-details.component";
import SearchFilter from "@/components/admin-components/search-filter.component";
import { 
  fetchFirestoreUsersByChunk, 
  upgradeUserToCoAdmin, 
  downgradeUserFromCoAdmin,
  disableFirebaseUser,
  enableFirebaseUser
} from "@/utils/firebase/firestore.utils";
import { useState, useRef, useEffect, useMemo } from "react";
import { setErrorToast, setSuccessToast } from "@/store/toast/toast.actions";
import { useDispatch, useSelector } from "react-redux";
import { selectCurrentUser } from "@/store/auth/auth.selector";
import { FiShield, FiUser } from "react-icons/fi";

type UserFilterType = 'all' | 'admins' | 'users';

const ManageUsersPage = () => {
    const dispatch = useDispatch();
    const currentUser = useSelector(selectCurrentUser);

    const [users, setUsers] = useState<IUser[]>([]);
    const [hasMore, setHasMore] = useState(true);
    const [isLoading, setIsLoading] = useState(false);
    const [lastEmail, setLastEmail] = useState<string | undefined>(undefined);
    const [searchTerm, setSearchTerm] = useState('');
    const [userFilter, setUserFilter] = useState<UserFilterType>('all');
    const [selectedUser, setSelectedUser] = useState<IUser | null>(null);
    const [actionLoading, setActionLoading] = useState<string | null>(null);

    const observerRef = useRef<HTMLDivElement | null>(null);
    const queryLimit = 20;

    // Fetch users from Firestore
    const fetchUsers = async () => {
        if (!hasMore) return;
        setIsLoading(true);
        try {
            const newUsers = await fetchFirestoreUsersByChunk(queryLimit, lastEmail);
            
            if (newUsers.length < queryLimit) setHasMore(false);
            
            if (newUsers.length > 0) {
                setLastEmail(newUsers[newUsers.length - 1].email);
                // Filter out current user and duplicates
                const filteredUsers = newUsers.filter(user => 
                    user.email !== currentUser?.email && 
                    !users.some(u => u.email === user.email)
                );
                setUsers(prev => [...prev, ...filteredUsers]);
            }
        } catch (error) {
            dispatch(setErrorToast("Erreur lors du chargement des utilisateurs"));
        } finally {
            setIsLoading(false);
        }
    };

    // Infinite scroll observer
    useEffect(() => {
        if (isLoading) return;

        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && hasMore) {
                fetchUsers();
            }
        });

        if (observerRef.current) {
            observer.observe(observerRef.current);
        }

        return () => {
            if (observerRef.current) {
                observer.unobserve(observerRef.current);
            }
        };
    }, [isLoading, hasMore, lastEmail]);

    // Initial fetch
    useEffect(() => {
        fetchUsers();
    }, []);

    // Filter users
    const filteredUsers = useMemo(() => {
        return users.filter((user) => {
            // User type filter
            if (userFilter === 'admins' && !user.adminStatus) return false;
            if (userFilter === 'users' && user.adminStatus) return false;

            // Search filter
            if (searchTerm) {
                const search = searchTerm.toLowerCase();
                return (
                    user.firstName.toLowerCase().includes(search) ||
                    user.lastName.toLowerCase().includes(search) ||
                    user.email.toLowerCase().includes(search) ||
                    (user.organisation && user.organisation.toLowerCase().includes(search))
                );
            }

            return true;
        });
    }, [users, searchTerm, userFilter]);

    // Table columns definition
    const columns: TableColumn<IUser>[] = [
        {
            key: 'name',
            label: 'Nom',
            width: '25%',
            render: (user) => (
                <div className="flex items-center gap-3">
                    <img
                        src={user.profilePicture}
                        alt={`${user.firstName} ${user.lastName}`}
                        className="w-10 h-10 rounded-full object-cover border border-gray-200"
                    />
                    <div>
                        <p className="font-medium text-gray-900">
                            {user.firstName} {user.lastName}
                        </p>
                        {user.organisation && (
                            <p className="text-xs text-gray-500">{user.organisation}</p>
                        )}
                    </div>
                </div>
            ),
        },
        {
            key: 'email',
            label: 'Email',
            width: '25%',
            render: (user) => (
                <span className="text-gray-600 text-sm">{user.email}</span>
            ),
        },
        {
            key: 'phoneNumber',
            label: 'Téléphone',
            width: '15%',
            render: (user) => (
                <span className="text-gray-600 text-sm">{user.phoneNumber || 'N/A'}</span>
            ),
        },
        {
            key: 'adminStatus',
            label: 'Rôle',
            width: '15%',
            render: (user) => {
                if (user.adminStatus === ADMIN_STATUS.MAIN_ADMIN) {
                    return (
                        <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium flex items-center gap-1 w-fit">
                            <FiShield className="w-3 h-3" />
                            Main Admin
                        </span>
                    );
                }
                if (user.adminStatus === ADMIN_STATUS.CO_ADMIN) {
                    return (
                        <span className="px-2 py-1 bg-blue/20 text-blue rounded-full text-xs font-medium flex items-center gap-1 w-fit">
                            <FiShield className="w-3 h-3" />
                            Co-Admin
                        </span>
                    );
                }
                return (
                    <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium flex items-center gap-1 w-fit">
                        <FiUser className="w-3 h-3" />
                        User
                    </span>
                );
            },
        },
        {
            key: 'createdAt',
            label: 'Membre depuis',
            width: '15%',
            render: (user) => (
                <span className="text-gray-600 text-sm">
                    {new Date(user.createdAt).toLocaleDateString('fr-FR')}
                </span>
            ),
        },
        {
            key: 'disabled',
            label: 'Statut',
            width: '10%',
            render: (user) => (
                <span
                    className={`
                        px-2 py-1 rounded-full text-xs font-medium
                        ${user.disabled ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}
                    `}
                >
                    {user.disabled ? 'Désactivé' : 'Actif'}
                </span>
            ),
        },
    ];

    // Action handlers
    const handlePromote = async (user: IUser) => {
        setActionLoading(user.email);
        try {
            const updated = await upgradeUserToCoAdmin(user);
            if (updated) {
                setUsers(prev => prev.map(u => (u.email === user.email ? updated : u)));
                dispatch(setSuccessToast(`${user.firstName} promu au rôle CO_ADMIN`));
                if (selectedUser?.email === user.email) {
                    setSelectedUser(updated);
                }
            } else {
                throw new Error("Échec de la promotion");
            }
        } catch (error) {
            dispatch(setErrorToast("Erreur lors de la promotion de l'utilisateur"));
        } finally {
            setActionLoading(null);
        }
    };

    const handleDemote = async (user: IUser) => {
        setActionLoading(user.email);
        try {
            const updated = await downgradeUserFromCoAdmin(user);
            if (updated) {
                setUsers(prev => prev.map(u => (u.email === user.email ? updated : u)));
                dispatch(setSuccessToast(`${user.firstName} rétrogradé au rôle USER`));
                if (selectedUser?.email === user.email) {
                    setSelectedUser(updated);
                }
            } else {
                throw new Error("Échec de la rétrogradation");
            }
        } catch (error) {
            dispatch(setErrorToast("Erreur lors de la rétrogradation de l'utilisateur"));
        } finally {
            setActionLoading(null);
        }
    };

    const handleToggleStatus = async (user: IUser) => {
        setActionLoading(user.email);
        try {
            const updated = user.disabled
                ? await enableFirebaseUser(user)
                : await disableFirebaseUser(user);

            if (updated) {
                setUsers(prev => prev.map(u => (u.email === user.email ? updated : u)));
                dispatch(setSuccessToast(
                    `Compte ${updated.disabled ? 'désactivé' : 'activé'} avec succès`
                ));
                if (selectedUser?.email === user.email) {
                    setSelectedUser(updated);
                }
            } else {
                throw new Error("Échec de la mise à jour");
            }
        } catch (error) {
            dispatch(setErrorToast("Erreur lors de la mise à jour du statut"));
        } finally {
            setActionLoading(null);
        }
    };

    const actions: TableAction<IUser>[] = [
        {
            icon: TableActions.View,
            label: 'Voir les détails',
            onClick: (user) => setSelectedUser(user),
            variant: 'primary',
        },
        {
            icon: user => user.disabled ? TableActions.Enable : TableActions.Disable,
            label: 'Activer/Désactiver',
            onClick: handleToggleStatus,
            variant: user => user.disabled ? 'success' : 'secondary',
        },
    ];

    return (
        <AdminLayout>
            <div className="space-y-6">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                            Gestion des Utilisateurs
                        </h2>
                        <p className="text-gray-600 mt-1">
                            {filteredUsers.length} utilisateur{filteredUsers.length > 1 ? 's' : ''}
                        </p>
                    </div>
                </div>

                {/* Filters */}
                <div className="flex flex-col md:flex-row gap-4">
                    <SearchFilter
                        searchTerm={searchTerm}
                        onSearchChange={setSearchTerm}
                        placeholder="Rechercher par nom, email ou organisation..."
                        className="flex-1"
                    />
                    
                    {/* User Type Filter */}
                    <div className="flex gap-2 bg-white rounded-lg border border-gray-200 p-1">
                        <button
                            onClick={() => setUserFilter('all')}
                            className={`
                                px-4 py-2 rounded-md text-sm font-medium transition-colors
                                ${userFilter === 'all' 
                                    ? 'bg-blue text-white' 
                                    : 'text-gray-700 hover:bg-gray-100'
                                }
                            `}
                        >
                            Tous
                        </button>
                        <button
                            onClick={() => setUserFilter('admins')}
                            className={`
                                px-4 py-2 rounded-md text-sm font-medium transition-colors
                                ${userFilter === 'admins' 
                                    ? 'bg-blue text-white' 
                                    : 'text-gray-700 hover:bg-gray-100'
                                }
                            `}
                        >
                            Admins
                        </button>
                        <button
                            onClick={() => setUserFilter('users')}
                            className={`
                                px-4 py-2 rounded-md text-sm font-medium transition-colors
                                ${userFilter === 'users' 
                                    ? 'bg-blue text-white' 
                                    : 'text-gray-700 hover:bg-gray-100'
                                }
                            `}
                        >
                            Utilisateurs
                        </button>
                    </div>
                </div>

                {/* Data Table */}
                <DataTable
                    data={filteredUsers}
                    columns={columns}
                    actions={actions}
                    loading={isLoading && users.length === 0}
                    emptyMessage="Aucun utilisateur trouvé"
                    onRowClick={(user) => setSelectedUser(user)}
                    selectedRow={selectedUser}
                    keyExtractor={(user) => user.email}
                />

                {/* Infinite Scroll Trigger */}
                {hasMore && (
                    <div ref={observerRef} className="py-8 flex justify-center">
                        {isLoading && <div className="text-gray-500">Chargement...</div>}
                    </div>
                )}

                {/* User Details Modal */}
                {selectedUser && (
                    <UserDetails
                        user={selectedUser}
                        onClose={() => setSelectedUser(null)}
                        onPromote={handlePromote}
                        onDemote={handleDemote}
                        onToggleStatus={handleToggleStatus}
                        loading={actionLoading === selectedUser.email}
                    />
                )}
            </div>
        </AdminLayout>
    );
};

export default ManageUsersPage;

/**
 * Page de Gestion des Produits - Nouveau Design avec Table
 * Affiche les produits dans une table avec possibilité de voir les détails
 */

import { ApiProduct } from "@/api/types";
import AdminLayout from "@/components/admin-components/admin-layout.component";
import DataTable, { TableColumn, TableAction, TableActions } from "@/components/admin-components/data-table.component";
import ProductDetails from "@/components/admin-components/product-details.component";
import BaseButton from "@/components/base-button/base-button.component";
import SearchFilter from "@/components/admin-components/search-filter.component";
import StatusFilter, { FilterStatus } from "@/components/admin-components/status-filter.component";
import { fetchFirestoreProductsByChunk, disableFirestoreProduct, enableFirestoreProduct } from "@/utils/firebase/firestore.utils";
import { QueryDocumentSnapshot, DocumentData } from "firebase/firestore";
import { useState, useRef, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { FiPlus } from "react-icons/fi";
import { setErrorToast, setSuccessToast } from "@/store/toast/toast.actions";
import { useDispatch } from "react-redux";

const ManageProductsPage = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [products, setProducts] = useState<ApiProduct[]>([]);
    const [hasMore, setHasMore] = useState(true);
    const [isLoading, setIsLoading] = useState(false);
    const [lastDoc, setLastDoc] = useState<QueryDocumentSnapshot<DocumentData, DocumentData> | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState<FilterStatus>('all');
    const [selectedProduct, setSelectedProduct] = useState<ApiProduct | null>(null);
    const [actionLoading, setActionLoading] = useState<string | null>(null);

    const observerRef = useRef<HTMLDivElement | null>(null);
    const queryLimit = 20;

    // Fetch products from Firestore
    const fetchProducts = async () => {
        if (!hasMore) return;
        setIsLoading(true);
        try {
            const resultDocs = await fetchFirestoreProductsByChunk(queryLimit, null, lastDoc);
            if (resultDocs.length < queryLimit) setHasMore(false);
            if (resultDocs.length) {
                setLastDoc(resultDocs[resultDocs.length - 1]);
                const newProducts = resultDocs.map(doc => doc.data() as ApiProduct);
                setProducts(prev => [...prev, ...newProducts]);
            }
        } catch (error) {
            dispatch(setErrorToast("Erreur lors du chargement des produits"));
        } finally {
            setIsLoading(false);
        }
    };

    // Infinite scroll observer
    useEffect(() => {
        if (isLoading) return;

        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && hasMore) {
                fetchProducts();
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
    }, [isLoading, hasMore, lastDoc]);

    // Initial fetch
    useEffect(() => {
        fetchProducts();
    }, []);

    // Filter products
    const filteredProducts = useMemo(() => {
        return products.filter((product) => {
            // Status filter
            if (statusFilter === 'active' && product.disabled) return false;
            if (statusFilter === 'disabled' && !product.disabled) return false;

            // Search filter
            if (searchTerm) {
                const search = searchTerm.toLowerCase();
                return (
                    product.name.toLowerCase().includes(search) ||
                    product.description.toLowerCase().includes(search) ||
                    product.ownerEmail.toLowerCase().includes(search)
                );
            }

            return true;
        });
    }, [products, searchTerm, statusFilter]);

    // Table columns definition
    const columns: TableColumn<ApiProduct>[] = [
        {
            key: 'name',
            label: 'Nom',
            width: '25%',
            render: (product) => (
                <div className="flex items-center gap-3">
                    {product.images && product.images[0] && (
                        <img
                            src={product.images[0]}
                            alt={product.name}
                            className="w-12 h-12 object-cover rounded-lg"
                        />
                    )}
                    <span className="font-medium">{product.name}</span>
                </div>
            ),
        },
        {
            key: 'ownerEmail',
            label: 'Propriétaire',
            width: '20%',
            render: (product) => (
                <span className="text-gray-600">{product.ownerEmail}</span>
            ),
        },
        {
            key: 'price',
            label: 'Prix',
            width: '15%',
            render: (product) => (
                <span className="font-semibold text-green-600">${product.price}</span>
            ),
        },
        {
            key: 'categoryId',
            label: 'Catégorie',
            width: '15%',
        },
        {
            key: 'createdAt',
            label: 'Date',
            width: '15%',
            render: (product) => (
                <span className="text-gray-600">
                    {new Date(product.createdAt).toLocaleDateString('fr-FR')}
                </span>
            ),
        },
        {
            key: 'disabled',
            label: 'Statut',
            width: '10%',
            render: (product) => (
                <span
                    className={`
                        px-2 py-1 rounded-full text-xs font-medium
                        ${product.disabled ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}
                    `}
                >
                    {product.disabled ? 'Désactivé' : 'Actif'}
                </span>
            ),
        },
    ];

    // Table actions
    const handleToggleStatus = async (product: ApiProduct) => {
        setActionLoading(product.id);
        try {
            const updated = product.disabled
                ? await enableFirestoreProduct(product)
                : await disableFirestoreProduct(product);

            if (updated) {
                setProducts(prev =>
                    prev.map(p => (p.id === product.id ? updated : p))
                );
                dispatch(setSuccessToast(
                    `Produit ${updated.disabled ? 'désactivé' : 'activé'} avec succès`
                ));
                // Update selected product if it's the same
                if (selectedProduct?.id === product.id) {
                    setSelectedProduct(updated);
                }
            } else {
                throw new Error("Échec de la mise à jour");
            }
        } catch (error) {
            dispatch(setErrorToast("Erreur lors de la mise à jour du produit"));
        } finally {
            setActionLoading(null);
        }
    };

    const actions: TableAction<ApiProduct>[] = [
        {
            icon: TableActions.View,
            label: 'Voir les détails',
            onClick: (product) => setSelectedProduct(product),
            variant: 'primary',
        },
        {
            icon: TableActions.Edit,
            label: 'Éditer',
            onClick: (product) => navigate(`/me/edit-product/${product.id}`),
            variant: 'secondary',
        },
        {
            icon: product => product.disabled ? TableActions.Enable : TableActions.Disable,
            label: 'Activer/Désactiver',
            onClick: handleToggleStatus,
            variant: product => product.disabled ? 'success' : 'secondary',
        },
    ];

    return (
        <AdminLayout>
            <div className="space-y-6">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                            Gestion des Produits
                        </h2>
                        <p className="text-gray-600 mt-1">
                            {filteredProducts.length} produit{filteredProducts.length > 1 ? 's' : ''}
                        </p>
                    </div>
                    <BaseButton
                        clickHandler={() => navigate('/me/post')}
                        className="flex items-center gap-2"
                    >
                        <FiPlus className="w-5 h-5" />
                        Nouveau Produit
                    </BaseButton>
                </div>

                {/* Filters */}
                <div className="flex flex-col md:flex-row gap-4">
                    <SearchFilter
                        searchTerm={searchTerm}
                        onSearchChange={setSearchTerm}
                        placeholder="Rechercher par nom, description ou propriétaire..."
                        className="flex-1"
                    />
                    <StatusFilter
                        currentStatus={statusFilter}
                        onStatusChange={setStatusFilter}
                    />
                </div>

                {/* Data Table */}
                <DataTable
                    data={filteredProducts}
                    columns={columns}
                    actions={actions}
                    loading={isLoading && products.length === 0}
                    emptyMessage="Aucun produit trouvé"
                    onRowClick={(product) => setSelectedProduct(product)}
                    selectedRow={selectedProduct}
                    keyExtractor={(product) => product.id}
                />

                {/* Infinite Scroll Trigger */}
                {hasMore && (
                    <div ref={observerRef} className="py-8 flex justify-center">
                        {isLoading && <div className="text-gray-500">Chargement...</div>}
                    </div>
                )}

                {/* Product Details Modal */}
                {selectedProduct && (
                    <ProductDetails
                        product={selectedProduct}
                        onClose={() => setSelectedProduct(null)}
                        onEdit={(product) => {
                            navigate(`/me/edit-product/${product.id}`);
                        }}
                        onToggleStatus={handleToggleStatus}
                        loading={actionLoading === selectedProduct.id}
                    />
                )}
            </div>
        </AdminLayout>
    );
};

export default ManageProductsPage;

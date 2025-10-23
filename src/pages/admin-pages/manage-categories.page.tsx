
import React, { useState, ChangeEvent, FormEvent } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  createCategoryStart,
  updateCategoryStart
} from "@/store/categories/categories.actions";
import { Category } from "@/api/types";
import { selectCategories, selectCategoriesLoading } from "@/store/categories/categories.selector";
import AdminLayout from "@/components/admin-components/admin-layout.component";
import BaseButton, { buttonType } from "@/components/base-button/base-button.component";
import GenericInput from "@/components/generic-input/generic-input.component";
import LoaderLayout from "@/components/loader/loader-layout.component";
import { setErrorToast } from "@/store/toast/toast.actions";
import { FiPlus, FiEdit, FiCheckCircle, FiXCircle } from "react-icons/fi";

type FormState = {
  categoryName: string;
  disabled: boolean;
};

const ManageCategoriesPage: React.FC = () => {
  const dispatch = useDispatch();
  // Assumes that your Redux state has a "categories" slice with a "data" array.
  const categories = useSelector(selectCategories);
  const categoriesLoading = useSelector(selectCategoriesLoading);

  // State for modal visibility and whether we’re creating or editing.
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [formData, setFormData] = useState<FormState>({
    categoryName: "",
    disabled: false,
  });



  const handleNameChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    setFormData((prev) => ({
      ...prev,
      categoryName: value,
    }));
  };

  const openCreateModal = () => {
    setFormData({ categoryName: "", disabled: false });
    setIsEditing(false);
    setSelectedCategory(null);
    setIsEditModalOpen(true);
  };

  const openEditModal = (category: Category) => {
    setSelectedCategory(category);
    setFormData({ categoryName: category.categoryName, disabled: category.disabled });
    setIsEditing(true);
    setIsEditModalOpen(true);
  };

  const closeDeleteModal = () => {
    setIsDeleteModalOpen(false)
    setSelectedCategory(null);
  }

  const openDeleteModal = (category: Category) => {
    setIsDeleteModalOpen(true)
    setSelectedCategory(category);
  }

  const closeEditModal = () => {
    setSelectedCategory(null)
    setIsEditModalOpen(false);
  };

  const handleEnableCategory = (category: Category) => {
    dispatch(updateCategoryStart({ ...category, disabled: false } as Category));
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.categoryName) {
      dispatch(setErrorToast("Le nom de catégories ne peut rester vide !"))
        ; return
    }
    if (isEditing && selectedCategory) {
      // For editing, send the complete category.
      const updatedCategory: Category = {
        ...selectedCategory,
        categoryName: formData.categoryName,
        disabled: formData.disabled,
      };
      dispatch(updateCategoryStart(updatedCategory));
    } else {
      // For creation, saga will set createdAt and categoryId.
      const newCategory: Category = {
        categoryId: "", // will be set by the saga
        categoryName: formData.categoryName,
        disabled: formData.disabled,
        createdAt: "", // will be set by the saga
      };
      dispatch(createCategoryStart(newCategory));
    }
    setIsEditModalOpen(false);
  };

  const handleDelete = (category: Category) => {
    setSelectedCategory(null)
    setIsDeleteModalOpen(false)
    dispatch(updateCategoryStart({ ...category, disabled: true } as Category));
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
              Gestion des Catégories
            </h2>
            <p className="text-gray-600 mt-1">
              {categories?.length || 0} catégorie{categories && categories.length > 1 ? 's' : ''}
            </p>
          </div>
          <BaseButton
            clickHandler={openCreateModal}
            className="flex items-center gap-2"
          >
            <FiPlus className="w-5 h-5" />
            Créer une Catégorie
          </BaseButton>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories && categories.length > 0 ? (
            categories.map((category) => (
              <div
                key={category.categoryId}
                className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow duration-200"
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-semibold text-gray-900">
                    {category.categoryName}
                  </h3>
                  <span
                    className={`
                      px-2 py-1 rounded-full text-xs font-medium
                      ${category.disabled ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}
                    `}
                  >
                    {category.disabled ? 'Désactivé' : 'Actif'}
                  </span>
                </div>

                <p className="text-sm text-gray-600 mb-4">
                  Créée le {new Date(category.createdAt).toLocaleDateString('fr-FR', {
                    day: '2-digit',
                    month: 'long',
                    year: 'numeric'
                  })}
                </p>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => openEditModal(category)}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue text-white rounded-lg hover:bg-blue/90 transition-colors"
                  >
                    <FiEdit className="w-4 h-4" />
                    Modifier
                  </button>
                  {!category.disabled ? (
                    <button
                      onClick={() => openDeleteModal(category)}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                    >
                      <FiXCircle className="w-4 h-4" />
                      Désactiver
                    </button>
                  ) : (
                    <button
                      onClick={() => handleEnableCategory(category)}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                    >
                      <FiCheckCircle className="w-4 h-4" />
                      Activer
                    </button>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-gray-500 text-lg">Aucune catégorie disponible</p>
              <p className="text-gray-400 text-sm mt-2">Créez votre première catégorie pour commencer</p>
            </div>
          )}
        </div>
      </div>

      {/* Modal for Create/Edit Category */}
      {isEditModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50 p-4">
          <div className="bg-white rounded-lg shadow-2xl w-full max-w-md">
            <div className="border-b border-gray-200 px-6 py-4">
              <h2 className="text-2xl font-bold text-gray-900">
                {isEditing ? "Modifier la Catégorie" : "Créer une Catégorie"}
              </h2>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6">
              <GenericInput
                label="Nom de la Catégorie"
                type="text"
                id="categoryName"
                name="categoryName"
                value={formData.categoryName}
                onChange={handleNameChange}
              />

              <div className="flex items-center justify-end gap-3 mt-6">
                <BaseButton
                  clickHandler={closeEditModal}
                  type={buttonType.default}
                  submitType="button"
                >
                  Annuler
                </BaseButton>
                <BaseButton submitType="submit" type={buttonType.green}>
                  {isEditing ? "Mettre à Jour" : "Créer"}
                </BaseButton>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {(isDeleteModalOpen && selectedCategory) && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50 p-4">
          <div className="bg-white rounded-lg shadow-2xl w-full max-w-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Confirmer la Désactivation
            </h2>
            <p className="text-gray-600 mb-6">
              Voulez-vous vraiment désactiver la catégorie{' '}
              <span className="font-bold text-gray-900">{selectedCategory.categoryName}</span> ?
            </p>
            <div className="flex items-center justify-end gap-3">
              <BaseButton
                clickHandler={closeDeleteModal}
                type={buttonType.default}
                submitType="button"
              >
                Annuler
              </BaseButton>
              <BaseButton
                clickHandler={() => handleDelete(selectedCategory)}
                type={buttonType.danger}
              >
                Confirmer
              </BaseButton>
            </div>
          </div>
        </div>
      )}

      {categoriesLoading && <LoaderLayout />}
    </AdminLayout>
  );
};

export default ManageCategoriesPage;

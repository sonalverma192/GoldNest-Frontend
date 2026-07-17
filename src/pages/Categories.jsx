import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { CategoryContext } from '../context/CategoryContext';
import { categoryService } from '../services/categoryService';
import PageHeader from '../components/common/PageHeader';
import CategoryCard from '../components/categories/CategoryCard';
import CategoryGrid from '../components/categories/CategoryGrid';
import CategorySearch from '../components/categories/CategorySearch';
import CategoryFilter from '../components/categories/CategoryFilter';
import CategoryPagination from '../components/categories/CategoryPagination';
import CategorySkeleton from '../components/categories/CategorySkeleton';
import EmptyCategory from '../components/categories/EmptyCategory';
import CategoryModal from '../components/categories/CategoryModal';
import EditCategoryModal from '../components/categories/EditCategoryModal';
import DeleteCategoryModal from '../components/categories/DeleteCategoryModal';
import ManageCategoriesModal from '../components/categories/ManageCategoriesModal';
import { FiPlus } from 'react-icons/fi';
import { toast } from 'react-toastify';

const Categories = () => {
  const { user } = useContext(AuthContext);
  const {
    categories,
    loading,
    search,
    sort,
    pagination,
    fetchCategories,
    handleSearchChange,
    handleSortChange,
    handlePageChange,
  } = useContext(CategoryContext);

  const navigate = useNavigate();
  const isAdmin = user?.role === 'admin';

  // Modal open states
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isManageOpen, setIsManageOpen] = useState(false);

  // Active category select states
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const handleEditClick = (cat) => {
    setSelectedCategory(cat);
    setIsEditOpen(true);
  };

  const handleDeleteClick = (id) => {
    setDeleteId(id);
    setIsDeleteOpen(true);
  };

  const handleToggleStatus = async (cat) => {
    try {
      const res = await categoryService.toggleCategoryStatus(cat._id);
      if (res.success) {
        toast.success(res.message);
        fetchCategories();
      }
    } catch (error) {
      toast.error(error.message || 'Failed to toggle category active status');
    }
  };

  const handleCategoryClick = (cat) => {
    const prefix = isAdmin ? '/admin' : '';
    navigate(`${prefix}/category/${cat._id}/products`);
  };

  return (
    <div>
      {/* Page Header */}
      <PageHeader
        title="Categories"
        description="A trusted place where beautiful gold jewellery is collected and available."
        action={
          isAdmin && (
            <div className="d-flex gap-2">
              <button
                onClick={() => setIsManageOpen(true)}
                className="btn btn-outline-secondary px-4 py-2.5 d-flex align-items-center gap-2 text-white border-secondary"
                style={{ backgroundColor: 'rgba(255,255,255,0.03)' }}
              >
                <span>Manage Categories</span>
              </button>
              <button
                onClick={() => setIsAddOpen(true)}
                className="btn btn-gradient d-flex align-items-center gap-2 px-4 py-2.5"
              >
                <FiPlus size={16} />
                <span>Add Category</span>
              </button>
            </div>
          )
        }
      />

      {/* Filter and Search Panel */}
      <div className="glass-card p-4 mb-4 d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3">
        <CategorySearch value={search} onChange={handleSearchChange} />
        <CategoryFilter value={sort} onChange={handleSortChange} />
      </div>

      {/* Grid Content */}
      {loading ? (
        <CategorySkeleton count={6} />
      ) : categories.length === 0 ? (
        <EmptyCategory />
      ) : (
        <>
          <CategoryGrid>
            {categories.map((category) => (
              <CategoryCard
                key={category._id}
                category={category}
                isAdmin={isAdmin}
                onEdit={handleEditClick}
                onDelete={handleDeleteClick}
                onToggleStatus={handleToggleStatus}
                onClick={() => handleCategoryClick(category)}
              />
            ))}
          </CategoryGrid>

          {/* Pagination Controls */}
          <CategoryPagination pagination={pagination} onPageChange={handlePageChange} />
        </>
      )}

      {/* Modals Dialogs overlays */}
      <CategoryModal
        isOpen={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        onRefresh={fetchCategories}
      />

      <EditCategoryModal
        isOpen={isEditOpen}
        onClose={() => {
          setIsEditOpen(false);
          setSelectedCategory(null);
        }}
        onRefresh={fetchCategories}
        category={selectedCategory}
      />

      <DeleteCategoryModal
        isOpen={isDeleteOpen}
        onClose={() => {
          setIsDeleteOpen(false);
          setDeleteId(null);
        }}
        onRefresh={fetchCategories}
        categoryId={deleteId}
        category={categories.find((c) => c._id === deleteId)}
      />

      <ManageCategoriesModal
        isOpen={isManageOpen}
        onClose={() => setIsManageOpen(false)}
        onRefresh={fetchCategories}
        categories={categories}
      />
    </div>
  );
};

export default Categories;

import React, { useEffect, useState, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, Link } from 'react-router-dom';
import { fetchProducts, deleteProduct, addProduct, updateProduct, resetOperationStatus, clearError } from '../features/products/productSlice';
import ProductCard from '../components/ProductCard';
import { Trash2, Plus, Edit2, Image as ImageIcon } from 'lucide-react';
import axios from 'axios';
import { API_BASE_URL } from '../lib/api';
import Swal from 'sweetalert2';

const Products = () => {
  const dispatch = useDispatch();
  const { category: categoryParam } = useParams();
  const { items, status, error, operationStatus } = useSelector((state) => state.products);
  const { user } = useSelector((state) => state.auth);
  const isSuperAdmin = user?.role === 'superadmin';

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    description: '',
    category: '',
    image: ''
  });

  // Category Images State
  const [categoryImages, setCategoryImages] = useState({});
  const [isCategoryImageModalOpen, setIsCategoryImageModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [categoryImageUrl, setCategoryImageUrl] = useState('');

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);

  // Fetch category images from backend
  useEffect(() => {
    const fetchCategoryImages = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/api/categories/images`);
        setCategoryImages(response.data);
      } catch (error) {
        console.error('Error fetching category images:', error);
        // Use default images if fetch fails
        setCategoryImages({
          'Cricket': 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=800&q=80',
          'Football': 'https://images.unsplash.com/photo-1579952363873-27f3bde9be2e?w=800&q=80',
          'Badminton': 'https://images.unsplash.com/photo-1626224583764-8478ab2e0585?w=800&q=80',
          'Basketball': 'https://images.unsplash.com/photo-1519861531473-920026393112?w=800&q=80',
          'Tennis': 'https://images.unsplash.com/photo-1617083934555-563404543793?w=800&q=80',
          'Fitness': 'https://images.unsplash.com/photo-1592815713029-18b65d823cb8?w=800&q=80',
          'Sports Jersey': 'https://images.unsplash.com/photo-1551958219-acbc608c6377?w=800&q=80',
        });
      }
    };
    fetchCategoryImages();
  }, []);

  // Get all unique categories from products
  const categories = useMemo(() => {
    const uniqueCategories = [...new Set(items.map(product => product.category))];
    return uniqueCategories.sort();
  }, [items]);

  // Open category image edit modal
  const openCategoryImageModal = (category, e) => {
    e.preventDefault();
    e.stopPropagation();
    setEditingCategory(category);
    setCategoryImageUrl(categoryImages[category] || '');
    setIsCategoryImageModalOpen(true);
  };

  // Close category image modal
  const closeCategoryImageModal = () => {
    setIsCategoryImageModalOpen(false);
    setEditingCategory(null);
    setCategoryImageUrl('');
  };

  // Update category image
  const handleUpdateCategoryImage = async (e) => {
    e.preventDefault();
    
    if (!categoryImageUrl || categoryImageUrl.trim() === '') {
      Swal.fire({
        icon: 'error',
        title: 'Invalid Image URL',
        text: 'Please provide a valid image URL.',
        background: '#064e3b',
        color: '#ffffff',
        confirmButtonColor: '#f59e0b'
      });
      return;
    }

    try {
      await axios.put(`${API_BASE_URL}/api/categories/images/${encodeURIComponent(editingCategory)}`, {
        imageUrl: categoryImageUrl.trim()
      });
      
      // Update local state
      setCategoryImages(prev => ({
        ...prev,
        [editingCategory]: categoryImageUrl.trim()
      }));
      
      closeCategoryImageModal();
      Swal.fire({
        icon: 'success',
        title: 'Category image updated successfully!',
        background: '#064e3b',
        color: '#ffffff',
        confirmButtonColor: '#f59e0b'
      });
    } catch (error) {
      console.error('Error updating category image:', error);
      Swal.fire({
        icon: 'error',
        title: 'Update Failed',
        text: `${error.response?.data?.message || error.message}`,
        background: '#064e3b',
        color: '#ffffff',
        confirmButtonColor: '#f59e0b'
      });
    }
  };

  // Decode category from URL
  const decodedCategory = categoryParam ? decodeURIComponent(categoryParam) : null;

  // Filter products by category
  const filteredProducts = useMemo(() => {
    if (!decodedCategory) {
      return []; // Don't show all products mixed - require category selection
    }
    return items.filter(product => 
      product.category.toLowerCase() === decodedCategory.toLowerCase()
    );
  }, [items, decodedCategory]);

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: 'Delete product?',
      text: 'This action cannot be undone.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#6b7280',
      confirmButtonText: 'Delete',
      background: '#0b1f1a',
      color: '#ffffff'
    });
    if (!result.isConfirmed) return;
    try {
      await dispatch(deleteProduct(id)).unwrap();
      // Re-fetch products to ensure UI is in sync
      dispatch(fetchProducts());
      await Swal.fire({
        icon: 'success',
        title: 'Product deleted',
        background: '#064e3b',
        color: '#ffffff',
        confirmButtonColor: '#f59e0b'
      });
    } catch (error) {
      await Swal.fire({
        icon: 'error',
        title: 'Delete failed',
        text: `${error}`,
        background: '#064e3b',
        color: '#ffffff',
        confirmButtonColor: '#f59e0b'
      });
    }
  };

  const openModal = (product = null) => {
    if (product) {
      setEditingProduct(product);
      setFormData({ ...product });
    } else {
      setEditingProduct(null);
      setFormData({
        name: '',
        price: '',
        description: '',
        category: '',
        image: 'https://images.unsplash.com/photo-1592815713029-18b65d823cb8?w=500&q=80' // Default image
      });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingProduct(null);
    dispatch(clearError());
    dispatch(resetOperationStatus());
    setFormData({
      name: '',
      price: '',
      description: '',
      category: '',
      image: ''
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: name === 'price' ? parseFloat(value) : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate all required fields
    if (!formData.name || !formData.price || !formData.description || !formData.image || !formData.category) {
      Swal.fire({
        icon: 'error',
        title: 'Missing Fields',
        text: 'Please fill in all fields.',
        background: '#064e3b',
        color: '#ffffff',
        confirmButtonColor: '#f59e0b'
      });
      return;
    }

    // Validate image URL
    if (!formData.image || formData.image.trim() === '') {
      Swal.fire({
        icon: 'error',
        title: 'Invalid Image URL',
        text: 'Please provide a valid image URL.',
        background: '#064e3b',
        color: '#ffffff',
        confirmButtonColor: '#f59e0b'
      });
      return;
    }

    // Validate price is a number
    const price = parseFloat(formData.price);
    if (isNaN(price) || price <= 0) {
      Swal.fire({
        icon: 'error',
        title: 'Invalid Price',
        text: 'Please enter a valid positive price.',
        background: '#064e3b',
        color: '#ffffff',
        confirmButtonColor: '#f59e0b'
      });
      return;
    }

    try {
      if (editingProduct) {
        // Update existing product
        console.log('Updating product with ID:', editingProduct.id);
        console.log('Update data:', {
          name: formData.name.trim(),
          price: price,
          description: formData.description.trim(),
          image: formData.image.trim(),
          category: formData.category.trim()
        });

        const result = await dispatch(updateProduct({ 
          id: String(editingProduct.id), // Ensure ID is string
          updatedProduct: {
            name: formData.name.trim(),
            price: price,
            description: formData.description.trim(),
            image: formData.image.trim(),
            category: formData.category.trim()
          }
        })).unwrap();

        console.log('Update successful:', result);
      } else {
        // Add new product
        await dispatch(addProduct({
          name: formData.name.trim(),
          price: price,
          description: formData.description.trim(),
          image: formData.image.trim(),
          category: formData.category.trim()
        })).unwrap();
      }
      
      // Re-fetch products to ensure UI reflects latest data
      await dispatch(fetchProducts());
      
      // Reset operation status and close modal
      dispatch(resetOperationStatus());
      closeModal();
    } catch (error) {
      console.error('Product operation error:', error);
      const errorMessage = typeof error === 'string' ? error : error?.message || 'Unknown error occurred';
      Swal.fire({
        icon: 'error',
        title: editingProduct ? 'Update Failed' : 'Add Failed',
        text: `${errorMessage}`,
        background: '#064e3b',
        color: '#ffffff',
        confirmButtonColor: '#f59e0b'
      });
    }
  };

  if (status === 'loading') {
    return <div className="text-center py-20 text-xl">Loading products...</div>;
  }

  if (status === 'failed') {
    return <div className="text-center py-20 text-red-500 text-xl">Error: {error}</div>;
  }

  // If no category selected, show category selection
  if (!categoryParam) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-emerald-900">Browse by Category</h1>
            <p className="text-gray-600 mt-2">Explore premium sports equipment across popular disciplines.</p>
          </div>
          {isSuperAdmin && (
            <button
              onClick={() => openModal()}
              className="flex items-center bg-emerald-900 text-white px-4 py-2 rounded-md hover:bg-emerald-800 transition-colors shadow"
            >
              <Plus className="h-5 w-5 mr-2" />
              Add Product
            </button>
          )}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {categories.map((category) => {
            const categoryProducts = items.filter(p => p.category === category);
            const bgImage = categoryImages[category] || 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80';
            return (
              <div key={category} className="relative group">
                <Link
                  to={`/products/category/${encodeURIComponent(category.toLowerCase())}`}
                  className="relative block overflow-hidden rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 h-64"
                >
                  {/* Background Image */}
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundImage: `url(${bgImage})` }}
                  >
                    {/* Overlay Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-emerald-900/60 to-emerald-900/30 group-hover:from-black/60 group-hover:via-emerald-900/70 group-hover:to-emerald-900/40 transition-all duration-300"></div>
                  </div>
                  
                  {/* Content */}
                  <div className="relative h-full flex flex-col justify-end p-6 text-white">
                    <h3 className="text-2xl font-bold mb-1 drop-shadow-lg">{category}</h3>
                    <p className="text-amber-400 font-semibold text-sm">
                      {categoryProducts.length} {categoryProducts.length === 1 ? 'product' : 'products'} available
                    </p>
                  </div>
                </Link>
                
                {/* Edit Category Image Button (Super Admin Only) */}
                {isSuperAdmin && (
                  <button
                    onClick={(e) => openCategoryImageModal(category, e)}
                    className="absolute top-2 right-2 bg-emerald-900 text-white p-2 rounded-full hover:bg-emerald-800 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity z-10"
                    title="Change Category Image"
                  >
                    <ImageIcon className="h-4 w-4" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
        {isModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-8 rounded-lg w-full max-w-md border-t-4 border-amber-400 max-h-[90vh] overflow-y-auto">
              <h2 className="text-2xl font-bold mb-4 text-emerald-900">{editingProduct ? 'Edit Product' : 'Add New Product'}</h2>
              {error && (
                <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
                  {error}
                </div>
              )}
              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <label className="block text-gray-700 text-sm font-bold mb-2">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    required
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-gray-700 text-sm font-bold mb-2">Price (₹)</label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    required
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-gray-700 text-sm font-bold mb-2">Category</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    required
                  >
                    <option value="">Select Category</option>
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                <div className="mb-4">
                  <label className="block text-gray-700 text-sm font-bold mb-2">Image URL</label>
                  <input
                    type="url"
                    name="image"
                    value={formData.image}
                    onChange={handleInputChange}
                    placeholder="https://example.com/image.jpg"
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    required
                  />
                  {formData.image && (
                    <div className="mt-2">
                      <p className="text-xs text-gray-600 mb-1">Image Preview:</p>
                      <img
                        src={formData.image}
                        alt="Preview"
                        className="w-full h-32 object-cover rounded border"
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/400x300?text=Invalid+Image+URL';
                        }}
                      />
                    </div>
                  )}
                </div>
                <div className="mb-4">
                  <label className="block text-gray-700 text-sm font-bold mb-2">Description</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    rows="3"
                    required
                  ></textarea>
                </div>
                <div className="flex justify-end space-x-4">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={operationStatus === 'loading'}
                    className="px-4 py-2 bg-emerald-900 text-white rounded-lg hover:bg-emerald-800 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {operationStatus === 'loading' 
                      ? (editingProduct ? 'Updating...' : 'Adding...') 
                      : (editingProduct ? 'Update' : 'Add')
                    }
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Category Image Edit Modal */}
        {isCategoryImageModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-8 rounded-lg w-full max-w-md border-t-4 border-amber-400">
              <h2 className="text-2xl font-bold mb-4 text-emerald-900">
                Change Category Image: {editingCategory}
              </h2>
              <form onSubmit={handleUpdateCategoryImage}>
                <div className="mb-4">
                  <label className="block text-gray-700 text-sm font-bold mb-2">Image URL</label>
                  <input
                    type="url"
                    value={categoryImageUrl}
                    onChange={(e) => setCategoryImageUrl(e.target.value)}
                    placeholder="https://example.com/image.jpg"
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    required
                  />
                  {categoryImageUrl && (
                    <div className="mt-2">
                      <p className="text-xs text-gray-600 mb-1">Image Preview:</p>
                      <img
                        src={categoryImageUrl}
                        alt="Preview"
                        className="w-full h-32 object-cover rounded border"
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/400x300?text=Invalid+Image+URL';
                        }}
                      />
                    </div>
                  )}
                </div>
                <div className="flex justify-end space-x-4">
                  <button
                    type="button"
                    onClick={closeCategoryImageModal}
                    className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-emerald-900 text-white rounded-lg hover:bg-emerald-800"
                  >
                    Update Image
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      {/* Category Navigation Tabs */}
      <div className="mb-6">
        <div className="flex flex-wrap gap-2 border-b-2 border-gray-200 pb-4">
          <Link
            to="/products"
            className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-emerald-900 hover:border-b-2 hover:border-emerald-900 transition-colors"
          >
            All Categories
          </Link>
          {categories.map((category) => {
            const isActive = decodedCategory?.toLowerCase() === category.toLowerCase();
            return (
              <Link
                key={category}
                to={`/products/category/${encodeURIComponent(category.toLowerCase())}`}
                className={`px-4 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-emerald-900 border-b-2 border-emerald-900 font-bold'
                    : 'text-gray-600 hover:text-emerald-900 hover:border-b-2 hover:border-emerald-900'
                }`}
              >
                {category}
              </Link>
            );
          })}
        </div>
      </div>

      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-emerald-900 capitalize">{decodedCategory} Products</h1>
          <p className="text-gray-600 mt-1">{filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'} found</p>
        </div>
        {isSuperAdmin && (
          <button
            onClick={() => openModal()}
            className="flex items-center bg-emerald-900 text-white px-4 py-2 rounded-md hover:bg-emerald-800 transition-colors shadow"
          >
            <Plus className="h-5 w-5 mr-2" />
            Add Product
          </button>
        )}
      </div>

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div key={product.id} className="relative group">
              <ProductCard product={product} />
              {isSuperAdmin && (
                <div className="absolute top-2 right-2 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => openModal(product)}
                    className="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 shadow-lg"
                    title="Edit Product"
                  >
                    <Edit2 className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(product.id)}
                    className="bg-red-600 text-white p-2 rounded-full hover:bg-red-700 shadow-lg"
                    title="Delete Product"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-gray-500 text-xl mb-4">No products found in this category.</p>
          <Link
            to="/products"
            className="text-emerald-900 hover:text-emerald-800 font-medium"
          >
            Browse all categories
          </Link>
        </div>
      )}

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-lg w-full max-w-md border-t-4 border-amber-400 max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold mb-4 text-emerald-900">{editingProduct ? 'Edit Product' : 'Add New Product'}</h2>
            {error && (
              <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
                {error}
              </div>
            )}
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">Price (₹)</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">Category</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                >
                  <option value="">Select Category</option>
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">Image URL</label>
                <input
                  type="url"
                  name="image"
                  value={formData.image}
                  onChange={handleInputChange}
                  placeholder="https://example.com/image.jpg"
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
                {formData.image && (
                  <div className="mt-2">
                    <p className="text-xs text-gray-600 mb-1">Image Preview:</p>
                    <img
                      src={formData.image}
                      alt="Preview"
                      className="w-full h-32 object-cover rounded border"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/400x300?text=Invalid+Image+URL';
                      }}
                    />
                  </div>
                )}
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  rows="3"
                  required
                ></textarea>
              </div>
              <div className="flex justify-end space-x-4">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={operationStatus === 'loading'}
                  className="px-4 py-2 bg-emerald-900 text-white rounded-lg hover:bg-emerald-800 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {operationStatus === 'loading' 
                    ? (editingProduct ? 'Updating...' : 'Adding...') 
                    : (editingProduct ? 'Update' : 'Add')
                  }
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Category Image Edit Modal */}
      {isCategoryImageModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-lg w-full max-w-md border-t-4 border-amber-400">
            <h2 className="text-2xl font-bold mb-4 text-emerald-900">
              Change Category Image: {editingCategory}
            </h2>
            <form onSubmit={handleUpdateCategoryImage}>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">Image URL</label>
                <input
                  type="url"
                  value={categoryImageUrl}
                  onChange={(e) => setCategoryImageUrl(e.target.value)}
                  placeholder="https://example.com/image.jpg"
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
                {categoryImageUrl && (
                  <div className="mt-2">
                    <p className="text-xs text-gray-600 mb-1">Image Preview:</p>
                    <img
                      src={categoryImageUrl}
                      alt="Preview"
                      className="w-full h-32 object-cover rounded border"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/400x300?text=Invalid+Image+URL';
                      }}
                    />
                  </div>
                )}
              </div>
              <div className="flex justify-end space-x-4">
                <button
                  type="button"
                  onClick={closeCategoryImageModal}
                  className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400"
                >
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 bg-emerald-900 text-white rounded-lg hover:bg-emerald-800">
                  Update Image
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Products;

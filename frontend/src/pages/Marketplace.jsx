import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { productsAPI } from '../utils/api';
import FarmerButton from '../components/common/FarmerButton';

const Marketplace = () => {
  const { t } = useTranslation();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    millet_type: '',
    min_price: '',
    max_price: '',
    sort_by: 'created_at',
    order: 'DESC'
  });

  useEffect(() => {
    fetchProducts();
  }, [filters]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await productsAPI.getAll(filters);
      setProducts(response.data.products || []);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      millet_type: '',
      min_price: '',
      max_price: '',
      sort_by: 'created_at',
      order: 'DESC'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-green-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-lg text-gray-700">{t('loading')}...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {t('marketplace')}
          </h1>
          <p className="text-gray-600">
            Discover quality millets from verified farmers
          </p>
        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('search')}
              </label>
              <input
                type="text"
                value={filters.search}
                onChange={(e) => handleFilterChange('search', e.target.value)}
                placeholder={t('searchProducts')}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            {/* Millet Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('milletType')}
              </label>
              <select
                value={filters.millet_type}
                onChange={(e) => handleFilterChange('millet_type', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="">All Types</option>
                <option value="ragi">{t('milletTypes.ragi')}</option>
                <option value="jowar">{t('milletTypes.jowar')}</option>
                <option value="bajra">{t('milletTypes.bajra')}</option>
                <option value="foxtail">{t('milletTypes.foxtail')}</option>
              </select>
            </div>

            {/* Price Range */}
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Min Price
                </label>
                <input
                  type="number"
                  value={filters.min_price}
                  onChange={(e) => handleFilterChange('min_price', e.target.value)}
                  placeholder="Min"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Max Price
                </label>
                <input
                  type="number"
                  value={filters.max_price}
                  onChange={(e) => handleFilterChange('max_price', e.target.value)}
                  placeholder="Max"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
            </div>

            {/* Sort */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('sortBy')}
              </label>
              <select
                value={`${filters.sort_by}-${filters.order}`}
                onChange={(e) => {
                  const [sort_by, order] = e.target.value.split('-');
                  handleFilterChange('sort_by', sort_by);
                  handleFilterChange('order', order);
                }}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="created_at-DESC">{t('newest')}</option>
                <option value="price-ASC">{t('priceLowHigh')}</option>
                <option value="price-DESC">{t('priceHighLow')}</option>
                <option value="rating-DESC">{t('rating')}</option>
              </select>
            </div>
          </div>

          {/* Clear Filters */}
          <div className="flex justify-end mt-4">
            <button
              onClick={clearFilters}
              className="text-green-600 hover:text-green-700 font-medium"
            >
              Clear Filters
            </button>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow farmer-card">
              {/* Product Image */}
              <div className="h-48 bg-gradient-to-br from-green-100 to-yellow-100 flex items-center justify-center">
                {product.images && product.images.length > 0 ? (
                  <img 
                    src={`http://localhost:5000${product.images.split(',')[0]}`} 
                    alt={product.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="text-4xl">🌾</span>
                )}
              </div>

              {/* Product Info */}
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-gray-900 text-lg">
                    {product.name}
                  </h3>
                  {product.is_verified && (
                    <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                      Verified
                    </span>
                  )}
                </div>

                <p className="text-gray-600 text-sm mb-3">
                  {t(`milletTypes.${product.millet_type}`)}
                </p>

                <p className="text-gray-700 text-sm mb-4 line-clamp-2">
                  {product.description}
                </p>

                <div className="flex justify-between items-center mb-4">
                  <div>
                    <span className="text-2xl font-bold text-green-600">
                      ₹{product.price}
                    </span>
                    <span className="text-gray-500 text-sm ml-1">/{product.unit}</span>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center text-yellow-500">
                      <span>⭐</span>
                      <span className="ml-1 text-sm text-gray-600">
                        {product.rating} ({product.review_count})
                      </span>
                    </div>
                    <div className="text-sm text-gray-500">
                      Stock: {product.quantity} {product.unit}
                    </div>
                  </div>
                </div>

                <div className="flex justify-between items-center text-sm text-gray-500 mb-4">
                  <span>By: {product.farmer_name}</span>
                  <span>{product.farmer_location}</span>
                </div>

                <div className="flex space-x-2">
                  <FarmerButton size="small" className="flex-1">
                    View Details
                  </FarmerButton>
                  <button className="p-2 text-gray-400 hover:text-red-500 transition-colors">
                    ♡
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {products.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🌾</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No products found
            </h3>
            <p className="text-gray-600 mb-6">
              Try adjusting your filters or search terms
            </p>
            <FarmerButton onClick={clearFilters}>
              Clear Filters
            </FarmerButton>
          </div>
        )}
      </div>
    </div>
  );
};

export default Marketplace;
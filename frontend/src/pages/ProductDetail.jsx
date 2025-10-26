import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { productsAPI, ordersAPI } from '../utils/api';
import { useAuth } from '../contexts/AuthContext';
import FarmerButton from '../components/common/FarmerButton';

const ProductDetail = () => {
  const { t } = useTranslation();
  const { id } = useParams();
  const { user } = useAuth();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [orderQuantity, setOrderQuantity] = useState(1);
  const [showOrderForm, setShowOrderForm] = useState(false);
  const [orderData, setOrderData] = useState({
    delivery_address: ''
  });

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const response = await productsAPI.getById(id);
      setProduct(response.data.product);
    } catch (error) {
      console.error('Error fetching product:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleOrder = async (e) => {
    e.preventDefault();
    if (!user) {
      alert('Please login to place an order');
      return;
    }

    try {
      await ordersAPI.create({
        product_id: id,
        quantity: orderQuantity,
        delivery_address: orderData.delivery_address
      });
      alert('Order placed successfully!');
      setShowOrderForm(false);
      setOrderData({ delivery_address: '' });
    } catch (error) {
      alert(error.response?.data?.error || 'Failed to place order');
    }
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

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Product not found</h2>
          <p className="text-gray-600">The product you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
            {/* Product Images */}
            <div>
              <div className="bg-gradient-to-br from-green-100 to-yellow-100 rounded-lg h-96 flex items-center justify-center mb-4">
                {product.images && product.images.length > 0 ? (
                  <img 
                    src={`http://localhost:5000${product.images[0]}`} 
                    alt={product.name}
                    className="h-full w-full object-cover rounded-lg"
                  />
                ) : (
                  <span className="text-6xl">🌾</span>
                )}
              </div>
              
              {/* Additional Images */}
              {product.images && product.images.length > 1 && (
                <div className="grid grid-cols-4 gap-2">
                  {product.images.slice(1).map((image, index) => (
                    <img
                      key={index}
                      src={`http://localhost:5000${image}`}
                      alt={`${product.name} ${index + 1}`}
                      className="h-20 w-full object-cover rounded cursor-pointer hover:opacity-75"
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div>
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">
                    {product.name}
                  </h1>
                  <div className="flex items-center space-x-4 mb-4">
                    {product.is_verified && (
                      <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                        ✓ Verified Product
                      </span>
                    )}
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                      {t(`milletTypes.${product.millet_type}`)}
                    </span>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="text-3xl font-bold text-green-600">
                    ₹{product.price}
                    <span className="text-lg text-gray-500">/{product.unit}</span>
                  </div>
                  <div className="text-sm text-gray-500 mt-1">
                    Stock: {product.quantity} {product.unit}
                  </div>
                </div>
              </div>

              <p className="text-gray-700 text-lg mb-6">
                {product.description}
              </p>

              {/* Farmer Info */}
              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <h3 className="font-semibold text-gray-900 mb-2">Sold by</h3>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">👨‍🌾</span>
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">{product.farmer_name}</div>
                    <div className="text-sm text-gray-500">{product.farmer_location}</div>
                  </div>
                </div>
              </div>

              {/* Rating */}
              <div className="flex items-center space-x-4 mb-6">
                <div className="flex items-center">
                  <span className="text-2xl text-yellow-500">⭐</span>
                  <span className="ml-2 text-lg font-semibold">{product.rating}</span>
                  <span className="ml-1 text-gray-500">({product.review_count} reviews)</span>
                </div>
              </div>

              {/* Order Section */}
              {user && user.role === 'customer' && (
                <div className="border-t pt-6">
                  {!showOrderForm ? (
                    <div className="space-y-4">
                      <div className="flex items-center space-x-4">
                        <label className="text-lg font-semibold">Quantity:</label>
                        <select
                          value={orderQuantity}
                          onChange={(e) => setOrderQuantity(parseInt(e.target.value))}
                          className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                        >
                          {[...Array(Math.min(10, product.quantity))].map((_, i) => (
                            <option key={i + 1} value={i + 1}>
                              {i + 1} {product.unit}
                            </option>
                          ))}
                        </select>
                      </div>
                      
                      <div className="text-xl font-semibold">
                        Total: ₹{(product.price * orderQuantity).toFixed(2)}
                      </div>

                      <FarmerButton 
                        onClick={() => setShowOrderForm(true)}
                        disabled={product.quantity === 0}
                      >
                        {product.quantity === 0 ? t('outOfStock') : 'Place Order'}
                      </FarmerButton>
                    </div>
                  ) : (
                    <form onSubmit={handleOrder} className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Delivery Address
                        </label>
                        <textarea
                          value={orderData.delivery_address}
                          onChange={(e) => setOrderData({ delivery_address: e.target.value })}
                          required
                          rows="3"
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                          placeholder="Enter your complete delivery address"
                        />
                      </div>
                      
                      <div className="flex space-x-4">
                        <FarmerButton type="submit">
                          Confirm Order
                        </FarmerButton>
                        <FarmerButton 
                          type="button" 
                          variant="outline"
                          onClick={() => setShowOrderForm(false)}
                        >
                          Cancel
                        </FarmerButton>
                      </div>
                    </form>
                  )}
                </div>
              )}

              {(!user || user.role !== 'customer') && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <p className="text-yellow-800">
                    {!user 
                      ? 'Please login as a customer to place an order' 
                      : 'Only customers can place orders'
                    }
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Reviews Section */}
          {product.reviews && product.reviews.length > 0 && (
            <div className="border-t px-8 py-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Customer Reviews</h3>
              <div className="space-y-4">
                {product.reviews.map((review) => (
                  <div key={review.id} className="border-b pb-4 last:border-b-0">
                    <div className="flex justify-between items-start mb-2">
                      <div className="font-semibold text-gray-900">{review.user_name}</div>
                      <div className="flex items-center">
                        <span className="text-yellow-500">⭐</span>
                        <span className="ml-1 text-gray-600">{review.rating}/5</span>
                      </div>
                    </div>
                    <p className="text-gray-700">{review.comment}</p>
                    <div className="text-sm text-gray-500 mt-2">
                      {new Date(review.created_at).toLocaleDateString()}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
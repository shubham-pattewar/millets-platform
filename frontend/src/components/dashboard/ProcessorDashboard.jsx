import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { usersAPI, ordersAPI } from '../../utils/api';
import FarmerButton from '../common/FarmerButton';

const ProcessorDashboard = () => {
  const { t } = useTranslation();
  const [stats, setStats] = useState({
    orders: 0,
    products: 0,
    revenue: 0
  });
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [statsResponse, ordersResponse] = await Promise.all([
        usersAPI.getDashboard(),
        ordersAPI.getMyOrders()
      ]);

      setStats(statsResponse.data.stats);
      setOrders(ordersResponse.data.orders || []);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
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

  const dashboardStats = [
    { 
      label: 'Processing Orders', 
      value: stats.orders, 
      color: 'blue',
      icon: '🏭'
    },
    { 
      label: 'Products Available', 
      value: stats.products, 
      color: 'green',
      icon: '📦'
    },
    { 
      label: 'Total Revenue', 
      value: `₹${stats.revenue.toLocaleString()}`, 
      color: 'yellow',
      icon: '💰'
    },
    { 
      label: t('notifications'), 
      value: '4', 
      color: 'red',
      icon: '🔔'
    }
  ];

  const getStatusColor = (status) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-800',
      confirmed: 'bg-blue-100 text-blue-800',
      shipped: 'bg-purple-100 text-purple-800',
      delivered: 'bg-green-100 text-green-800',
      cancelled: 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              {t('processorDashboard')}
            </h1>
            <p className="text-gray-600 mt-2">
              Manage processing orders and inventory
            </p>
          </div>
          <FarmerButton onClick={() => window.location.href = '/marketplace'}>
            Source Raw Materials
          </FarmerButton>
        </div>
        
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {dashboardStats.map((stat, index) => (
            <div 
              key={index} 
              className="bg-white p-6 rounded-xl shadow-md border-l-4 border-green-500 fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl">{stat.icon}</span>
                <span className={`text-3xl font-bold text-${stat.color}-600`}>
                  {stat.value}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-gray-700">
                {stat.label}
              </h3>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Quick Actions */}
          <div className="bg-white p-6 rounded-xl shadow-md">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">
              {t('quickActions')}
            </h2>
            <div className="flex flex-col space-y-4">
              <FarmerButton onClick={() => window.location.href = '/marketplace'}>
                Source Raw Materials
              </FarmerButton>
              <FarmerButton variant="secondary" onClick={() => window.location.href = '/profile'}>
                {t('updateProfile')}
              </FarmerButton>
              <FarmerButton variant="outline" onClick={() => window.location.href = '/marketplace?category=processed'}>
                View Processed Products
              </FarmerButton>
            </div>
          </div>

          {/* Recent Processing Orders */}
          <div className="bg-white p-6 rounded-xl shadow-md">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">
              Recent Processing Orders
            </h2>
            <div className="space-y-4">
              {orders.slice(0, 3).map((order) => (
                <div key={order.id} className="flex justify-between items-center p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                  <div>
                    <h3 className="font-semibold text-gray-800">{order.product_name}</h3>
                    <p className="text-gray-600 text-sm">
                      From: {order.customer_name} • Qty: {order.quantity}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-green-600">₹{order.total_amount}</p>
                    <span className={`inline-block px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(order.status)}`}>
                      {t(order.status)}
                    </span>
                  </div>
                </div>
              ))}
              
              {orders.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  <p className="text-lg mb-2">No processing orders yet</p>
                  <p className="text-sm">Orders will appear here when customers place them</p>
                </div>
              )}

              {orders.length > 3 && (
                <div className="text-center pt-4">
                  <button className="text-green-600 hover:text-green-700 font-semibold">
                    View All Orders →
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProcessorDashboard;
import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../contexts/AuthContext';
import FarmerButton from '../components/common/FarmerButton';

const Home = () => {
  const { t } = useTranslation();
  const { user } = useAuth();

  const features = [
    {
      icon: '👨‍🌾',
      title: 'For Farmers',
      description: 'Sell your millet produce directly to processors and customers',
      benefits: ['Better prices', 'Direct market access', 'Quality recognition']
    },
    {
      icon: '🏭',
      title: 'For Processors',
      description: 'Source quality millets directly from verified farmers',
      benefits: ['Quality assurance', 'Direct sourcing', 'Supply chain transparency']
    },
    {
      icon: '🛒',
      title: 'For Customers',
      description: 'Buy authentic, quality millets directly from source',
      benefits: ['Authentic products', 'Competitive prices', 'Health benefits']
    }
  ];

  const milletTypes = [
    { name: t('milletTypes.ragi'), color: 'bg-orange-100 text-orange-800' },
    { name: t('milletTypes.jowar'), color: 'bg-yellow-100 text-yellow-800' },
    { name: t('milletTypes.bajra'), color: 'bg-gray-100 text-gray-800' },
    { name: t('milletTypes.foxtail'), color: 'bg-green-100 text-green-800' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-50 to-yellow-50 py-20 millet-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 fade-in">
              {t('welcome')}
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Connecting farmers, processors, and customers in the millets value chain. 
              Promoting healthy eating and sustainable farming.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              {user ? (
                <Link to="/dashboard">
                  <FarmerButton size="large">
                    Go to Dashboard
                  </FarmerButton>
                </Link>
              ) : (
                <>
                  <Link to="/signup">
                    <FarmerButton size="large">
                      Get Started
                    </FarmerButton>
                  </Link>
                  <Link to="/marketplace">
                    <FarmerButton variant="outline" size="large">
                      Browse Marketplace
                    </FarmerButton>
                  </Link>
                </>
              )}
            </div>

            {/* Millet Types */}
            <div className="flex flex-wrap justify-center gap-3 mb-8">
              {milletTypes.map((millet, index) => (
                <span
                  key={index}
                  className={`px-4 py-2 rounded-full font-semibold ${millet.color} fade-in`}
                  style={{ animationDelay: `${0.5 + index * 0.1}s` }}
                >
                  {millet.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A complete ecosystem for millets from farm to table
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="bg-gray-50 rounded-2xl p-8 text-center farmer-card bounce-in"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 mb-6">
                  {feature.description}
                </p>
                <ul className="space-y-2">
                  {feature.benefits.map((benefit, benefitIndex) => (
                    <li key={benefitIndex} className="flex items-center text-green-700">
                      <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-green-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Join the Millets Revolution?
          </h2>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Whether you're a farmer, processor, or health-conscious customer, 
            our platform connects you directly in the millets value chain.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {!user && (
              <Link to="/signup">
                <FarmerButton variant="secondary" size="large">
                  Sign Up Free
                </FarmerButton>
              </Link>
            )}
            <Link to="/marketplace">
              <FarmerButton variant="outline" size="large" className="bg-transparent border-white text-white hover:bg-white hover:text-green-600">
                Explore Marketplace
              </FarmerButton>
            </Link>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Why Choose Millets?
              </h2>
              <div className="space-y-4">
                {[
                  'Rich in nutrients and antioxidants',
                  'Gluten-free and easily digestible',
                  'Environmentally sustainable crop',
                  'Supports local farming communities',
                  'Promotes food security and diversity'
                ].map((benefit, index) => (
                  <div key={index} className="flex items-center">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-4">
                      <span className="text-green-600 font-bold">✓</span>
                    </div>
                    <span className="text-lg text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-white rounded-2xl p-8 farmer-card">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Platform Benefits
              </h3>
              <div className="space-y-3">
                {[
                  'Direct farmer-to-consumer connection',
                  'Quality verification and certification',
                  'Multi-language support',
                  'Mobile-friendly interface',
                  'Secure transactions'
                ].map((feature, index) => (
                  <div key={index} className="flex items-center text-gray-700">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                    {feature}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
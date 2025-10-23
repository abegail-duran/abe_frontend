import React from 'react';
import Navbar from '../../components/Navbar';
import PrimaryButton from '../../components/PrimaryButton';

const LandingPage = ({ onExplore, onOrder }) => {
  const [activeTab, setActiveTab] = React.useState('all');

  const features = [
    {
      icon: "🚀",
      title: "Instant Delivery",
      description: "Get your dream car delivered within 48 hours with our express service.",
    },
    {
      icon: "🛡️",
      title: "5-Year Warranty",
      description: "Comprehensive coverage with 24/7 roadside assistance included.",
    },
    {
      icon: "💳",
      title: "Flexible Financing",
      description: "0% APR available with customizable payment plans.",
    },
    {
      icon: "🔧",
      title: "Tech Ready",
      description: "Latest connectivity and smart features pre-installed.",
    },
    {
      icon: "🌱",
      title: "Eco Friendly",
      description: "Hybrid and electric options with carbon offset programs.",
    },
    {
      icon: "⭐",
      title: "Elite Service",
      description: "Dedicated concierge and priority maintenance scheduling.",
    }
  ];

  const brands = [
    { name: "Tesla", logo: "⚡", models: "12 models" },
    { name: "BMW", logo: "🔷", models: "8 models" },
    { name: "Mercedes", logo: "⭐", models: "10 models" },
    { name: "Audi", logo: "🔶", models: "6 models" },
    { name: "Ford", logo: "🔵", models: "15 models" },
    { name: "Toyota", logo: "🔴", models: "9 models" }
  ];

  const categories = [
    { id: 'all', name: 'All Vehicles', count: '50+', color: 'from-purple-500 to-pink-500' },
    { id: 'electric', name: 'Electric', count: '18', color: 'from-green-500 to-teal-500' },
    { id: 'luxury', name: 'Luxury', count: '15', color: 'from-amber-500 to-orange-500' },
    { id: 'suv', name: 'SUV', count: '12', color: 'from-blue-500 to-cyan-500' },
    { id: 'sports', name: 'Sports', count: '8', color: 'from-red-500 to-rose-500' }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar onGetStarted={onExplore} />
      
      {/* Hero Section - Modern Split Layout */}
      <section className="w-full min-h-screen flex flex-col lg:flex-row">
        {/* Left Content */}
        <div className="flex-1 flex items-center justify-center px-6 lg:px-12 py-12 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
          <div className="max-w-2xl text-white">
            <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-lg px-4 py-2 rounded-full border border-white/20 mb-8">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium">10,000+ Happy Customers</span>
            </div>

            <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Drive Your
              <span className="block bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mt-2">
                Dream
              </span>
            </h1>

            <p className="text-xl text-slate-300 mb-8 leading-relaxed">
              Experience the future of car buying. Premium vehicles, transparent pricing, and exceptional service all in one place.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <PrimaryButton 
                label="Explore Collection" 
                onClick={onExplore}
                size="large"
                className="bg-cyan-500 hover:bg-cyan-600 text-white shadow-2xl shadow-cyan-500/25"
              />
              <PrimaryButton 
                label="Virtual Tour" 
                onClick={onOrder}
                type="outline"
                size="large"
                className="border-2 border-white text-white hover:bg-white/10"
              />
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              {[
                { number: "50+", label: "Models" },
                { number: "24h", label: "Delivery" },
                { number: "4.9", label: "Rating" }
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl font-bold text-cyan-400">{stat.number}</div>
                  <div className="text-sm text-slate-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Visual */}
        <div className="flex-1 bg-gradient-to-br from-cyan-50 to-blue-100 flex items-center justify-center p-12">
          <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 transform rotate-2 hover:rotate-0 transition-transform duration-500">
            <div className="text-center mb-6">
              <div className="w-20 h-20 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl flex items-center justify-center text-white text-2xl mx-auto mb-4">
                🚗
              </div>
              <h3 className="text-2xl font-bold text-slate-800">Premium Selection</h3>
              <p className="text-slate-600 mt-2">Curated luxury and performance vehicles</p>
            </div>
            
            <div className="space-y-4">
              {['Luxury Sedans', 'Sports Cars', 'Electric Vehicles', 'Family SUVs'].map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                  <span className="text-slate-700 font-medium">{item}</span>
                  <span className="text-cyan-600 font-bold">→</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section - Cards with Icons */}
      <section className="w-full py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Why Choose Us?</h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">We're redefining the car buying experience with premium service and innovative solutions</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.slice(0, 3).map((feature, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group">
                <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl flex items-center justify-center text-white text-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-4">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Category Showcase - Modern Grid */}
      <section className="w-full py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Find Your Perfect Match</h2>
            <p className="text-slate-600 text-lg">Browse our carefully curated vehicle categories</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category) => (
              <div
                key={category.id}
                className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-800 to-slate-900 p-8 cursor-pointer transform hover:scale-105 transition-all duration-500"
              >
                <div className="relative z-10">
                  <div className="text-4xl mb-4">🚗</div>
                  <h3 className="text-2xl font-bold text-white mb-2">{category.name}</h3>
                  <p className="text-slate-300">{category.count} vehicles available</p>
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brands Section - Minimal */}
      <section className="w-full py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Trusted Brands</h2>
            <p className="text-slate-400 text-lg">Partnering with the world's leading automotive manufacturers</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {brands.map((brand, index) => (
              <div
                key={index}
                className="text-center group p-6 rounded-2xl hover:bg-slate-800 transition-all duration-300 cursor-pointer"
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {brand.logo}
                </div>
                <div className="font-bold text-white text-lg mb-1">{brand.name}</div>
                <div className="text-sm text-slate-400">{brand.models}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Modern */}
      <section className="w-full py-24 bg-gradient-to-r from-cyan-600 to-blue-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-white/10 rounded-full"></div>
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-white/10 rounded-full"></div>
        
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Start Your Journey Today
          </h2>
          <p className="text-cyan-100 text-xl mb-12 max-w-2xl mx-auto">
            Your dream car is just a click away. Experience premium service and find the perfect vehicle for your lifestyle.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <PrimaryButton 
              label="Browse Inventory" 
              onClick={onExplore}
              type="secondary"
              size="large"
              className="bg-white text-cyan-600 hover:bg-slate-100 font-bold"
            />
            <PrimaryButton 
              label="Book Consultation" 
              onClick={onOrder}
              type="outline"
              size="large"
              className="border-2 border-white text-white hover:bg-white/10 font-bold"
            />
          </div>
        </div>
      </section>

      {/* Footer - Modern */}
      <footer className="w-full bg-slate-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Brand */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold">SC</span>
                </div>
                <span className="text-2xl font-bold">SpeedLab Customs</span>
              </div>
              <p className="text-slate-400 text-lg leading-relaxed max-w-md">
                Redefining car buying with transparency, quality, and exceptional service.
              </p>
            </div>
            
            {/* Links */}
            {[
              {
                title: "Explore",
                items: ['All Vehicles', 'Electric Cars', 'Luxury Collection', 'SUVs', 'Sports Cars']
              },
              {
                title: "Company",
                items: ['About Us', 'Careers', 'Press', 'Sustainability', 'Contact']
              }
            ].map((column, colIndex) => (
              <div key={colIndex}>
                <h4 className="font-bold text-white text-lg mb-6">{column.title}</h4>
                <ul className="space-y-3">
                  {column.items.map((item, itemIndex) => (
                    <li key={itemIndex}>
                      <a href="#" className="text-slate-400 hover:text-white transition-colors duration-300 hover:underline">
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          
          <div className="border-t border-slate-700 mt-12 pt-8 text-center">
            <p className="text-slate-400">
              © 2024 SpeedLab Customs. Crafting exceptional driving experiences.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
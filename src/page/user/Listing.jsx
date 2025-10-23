import React, { useState } from 'react';
import PrimaryButton from '../../components/PrimaryButton';

const Listing = ({ onOrder, onBack }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [priceRange, setPriceRange] = useState([0, 100000]);
  const [selectedYear, setSelectedYear] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [favoriteCars, setFavoriteCars] = useState(new Set());
  const [quickViewCar, setQuickViewCar] = useState(null);
  const carsPerPage = 6;

  const cars = [
    {
      id: 1,
      model: "Honda Civic Turbo",
      brand: "Honda",
      image: "https://images.unsplash.com/photo-1550355291-bbee04a92027?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      description: "Sporty compact sedan with turbocharged engine and advanced safety features.",
      price: 25500,
      originalPrice: 27500,
      category: "sedan",
      features: ["Turbo Engine", "LED Headlights", "Apple CarPlay", "Safety Sense", "Push Start", "Dual Zone Climate"],
      rating: 4.8,
      reviews: 124,
      year: 2024,
      mileage: "32 MPG",
      transmission: "CVT",
      color: "Crystal Black Pearl",
      engine: "1.5L Turbo",
      horsepower: "180 HP",
      acceleration: "7.2s 0-60",
      availability: "In Stock",
      discount: 8
    },
    {
      id: 2,
      model: "Toyota Camry Hybrid",
      brand: "Toyota",
      image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      description: "Fuel-efficient midsize sedan with premium interior and smooth hybrid drive.",
      price: 31200,
      originalPrice: 33200,
      category: "sedan",
      features: ["Hybrid", "Leather Seats", "Sunroof", "JBL Audio", "Wireless Charging", "Bird's Eye View"],
      rating: 4.7,
      reviews: 89,
      year: 2024,
      mileage: "52 MPG",
      transmission: "eCVT",
      color: "Midnight Gray",
      engine: "2.5L Hybrid",
      horsepower: "208 HP",
      acceleration: "7.9s 0-60",
      availability: "In Stock",
      discount: 6
    },
    {
      id: 3,
      model: "Ford Mustang GT",
      brand: "Ford",
      image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      description: "Iconic American muscle car with 5.0L V8 engine and aggressive styling.",
      price: 42800,
      originalPrice: 44800,
      category: "sports",
      features: ["5.0L V8", "Sport Suspension", "Premium Sound", "Track Apps", "Launch Control", "Active Exhaust"],
      rating: 4.9,
      reviews: 156,
      year: 2024,
      mileage: "18 MPG",
      transmission: "10-Speed Auto",
      color: "Rapid Red",
      engine: "5.0L V8",
      horsepower: "450 HP",
      acceleration: "4.3s 0-60",
      availability: "Limited Stock",
      discount: 5
    },
    {
      id: 4,
      model: "BMW 3 Series",
      brand: "BMW",
      image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      description: "Luxury sports sedan with precision handling and premium technology.",
      price: 45500,
      originalPrice: 48500,
      category: "luxury",
      features: ["M Sport Package", "Heated Seats", "Head-Up Display", "Parking Assist", "Gesture Control", "Harman Kardon"],
      rating: 4.8,
      reviews: 203,
      year: 2024,
      mileage: "30 MPG",
      transmission: "8-Speed Auto",
      color: "Mineral White",
      engine: "2.0L Turbo",
      horsepower: "255 HP",
      acceleration: "5.6s 0-60",
      availability: "In Stock",
      discount: 7
    },
    {
      id: 5,
      model: "Audi A4 Quattro",
      brand: "Audi",
      image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      description: "Sophisticated luxury compact with legendary quattro all-wheel drive.",
      price: 43900,
      originalPrice: 46900,
      category: "luxury",
      features: ["Quattro AWD", "Virtual Cockpit", "Bang & Olufsen", "Driver Assistance", "Matrix LED", "Sport Seats"],
      rating: 4.7,
      reviews: 178,
      year: 2024,
      mileage: "29 MPG",
      transmission: "7-Speed Auto",
      color: "Navarra Blue",
      engine: "2.0L Turbo",
      horsepower: "261 HP",
      acceleration: "5.2s 0-60",
      availability: "In Stock",
      discount: 7
    },
    {
      id: 6,
      model: "Mercedes C-Class",
      brand: "Mercedes",
      image: "https://images.unsplash.com/photo-1563720223485-41b7d82daaf2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      description: "Elegant luxury sedan with cutting-edge technology and premium comfort.",
      price: 48200,
      originalPrice: 51200,
      category: "luxury",
      features: ["MBUX System", "Ambient Lighting", "Burmester Audio", "Active Safety", "Air Suspension", "Memory Seats"],
      rating: 4.9,
      reviews: 234,
      year: 2024,
      mileage: "28 MPG",
      transmission: "9-Speed Auto",
      color: "Obsidian Black",
      engine: "2.0L Turbo",
      horsepower: "255 HP",
      acceleration: "5.9s 0-60",
      availability: "Limited Stock",
      discount: 6
    },
    {
      id: 7,
      model: "Tesla Model 3",
      brand: "Tesla",
      image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      description: "All-electric sedan with autopilot and instant acceleration.",
      price: 44000,
      originalPrice: 46000,
      category: "electric",
      features: ["Autopilot", "Supercharging", "Glass Roof", "Premium Interior", "Sentry Mode", "Dog Mode"],
      rating: 4.8,
      reviews: 312,
      year: 2024,
      mileage: "134 MPGe",
      transmission: "Single-Speed",
      color: "Pearl White",
      engine: "Dual Motor",
      horsepower: "346 HP",
      acceleration: "4.2s 0-60",
      availability: "In Stock",
      discount: 5
    },
    {
      id: 8,
      model: "Hyundai Tucson Hybrid",
      brand: "Hyundai",
      image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      description: "Modern SUV with hybrid efficiency and spacious, tech-filled interior.",
      price: 34800,
      originalPrice: 36800,
      category: "suv",
      features: ["Hybrid AWD", "Panoramic Sunroof", "Smart Sense", "Wireless Charging", "Ventilated Seats", "Digital Key"],
      rating: 4.6,
      reviews: 167,
      year: 2024,
      mileage: "38 MPG",
      transmission: "6-Speed Auto",
      color: "Phantom Black",
      engine: "1.6L Hybrid",
      horsepower: "226 HP",
      acceleration: "8.2s 0-60",
      availability: "In Stock",
      discount: 6
    },
    {
      id: 9,
      model: "Chevrolet Tahoe RST",
      brand: "Chevrolet",
      image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      description: "Full-size SUV with powerful V8 and premium towing capabilities.",
      price: 68500,
      originalPrice: 72500,
      category: "suv",
      features: ["6.2L V8", "Magnetic Ride", "Premium Package", "Towing Package", "Rear Camera Mirror", "Super Cruise"],
      rating: 4.7,
      reviews: 145,
      year: 2024,
      mileage: "17 MPG",
      transmission: "10-Speed Auto",
      color: "Dark Ash",
      engine: "6.2L V8",
      horsepower: "420 HP",
      acceleration: "5.7s 0-60",
      availability: "Limited Stock",
      discount: 6
    }
  ];

  const categories = [
    { id: 'all', name: 'All Vehicles', icon: '🚗', count: cars.length },
    { id: 'sedan', name: 'Sedans', icon: '🚙', count: cars.filter(car => car.category === 'sedan').length },
    { id: 'suv', name: 'SUVs', icon: '🚘', count: cars.filter(car => car.category === 'suv').length },
    { id: 'sports', name: 'Sports', icon: '🏎️', count: cars.filter(car => car.category === 'sports').length },
    { id: 'luxury', name: 'Luxury', icon: '💎', count: cars.filter(car => car.category === 'luxury').length },
    { id: 'electric', name: 'Electric', icon: '⚡', count: cars.filter(car => car.category === 'electric').length }
  ];

  const sortOptions = [
    { id: 'featured', name: 'Featured' },
    { id: 'price-low', name: 'Price: Low to High' },
    { id: 'price-high', name: 'Price: High to Low' },
    { id: 'year', name: 'Newest First' },
    { id: 'rating', name: 'Top Rated' },
    { id: 'discount', name: 'Best Deals' }
  ];

  const years = ['all', '2024', '2023', '2022', '2021'];
  const brands = [...new Set(cars.map(car => car.brand))];

  const toggleFavorite = (carId) => {
    const newFavorites = new Set(favoriteCars);
    if (newFavorites.has(carId)) {
      newFavorites.delete(carId);
    } else {
      newFavorites.add(carId);
    }
    setFavoriteCars(newFavorites);
  };

  const filteredCars = cars.filter(car => {
    const matchesSearch = car.model.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         car.brand.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || car.category === selectedCategory;
    const matchesPrice = car.price >= priceRange[0] && car.price <= priceRange[1];
    const matchesYear = selectedYear === 'all' || car.year.toString() === selectedYear;
    
    return matchesSearch && matchesCategory && matchesPrice && matchesYear;
  });

  const sortedCars = [...filteredCars].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'year':
        return b.year - a.year;
      case 'rating':
        return b.rating - a.rating;
      case 'discount':
        return (b.originalPrice - b.price) - (a.originalPrice - a.price);
      default:
        return 0;
    }
  });

  const indexOfLastCar = currentPage * carsPerPage;
  const indexOfFirstCar = indexOfLastCar - carsPerPage;
  const currentCars = sortedCars.slice(indexOfFirstCar, indexOfLastCar);
  const totalPages = Math.ceil(sortedCars.length / carsPerPage);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-100/30">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-lg border-b border-slate-200/60 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-slate-700 hover:text-slate-900 font-medium transition-colors duration-200 group"
            >
              <span className="text-lg group-hover:-translate-x-1 transition-transform">←</span>
              Back to Home
            </button>
            
            <div className="text-center">
              <h1 className="text-2xl font-bold text-slate-900">Premium Collection</h1>
              <p className="text-slate-600 text-sm">{filteredCars.length} vehicles available</p>
            </div>
            
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
              >
                <span>⚙️</span>
                <span className="hidden sm:inline">Filters</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Enhanced Search and Filter Bar */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 border border-slate-200/60">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 items-end">
            {/* Search */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Search Vehicles</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="text-slate-400">🔍</span>
                </div>
                <input
                  type="text"
                  placeholder="Model, brand, features..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                />
              </div>
            </div>

            {/* Price Range */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Price Range: {formatPrice(priceRange[0])} - {formatPrice(priceRange[1])}
              </label>
              <input
                type="range"
                min="0"
                max="100000"
                step="5000"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>

            {/* Sort */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white"
              >
                {sortOptions.map(option => (
                  <option key={option.id} value={option.id}>{option.name}</option>
                ))}
              </select>
            </div>

            {/* Year Filter */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Year</label>
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white"
              >
                <option value="all">All Years</option>
                {years.filter(year => year !== 'all').map(year => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Advanced Filters */}
          {showFilters && (
            <div className="mt-6 pt-6 border-t border-slate-200">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Brand</label>
                  <select className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                    <option>All Brands</option>
                    {brands.map(brand => (
                      <option key={brand}>{brand}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Transmission</label>
                  <select className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                    <option>All Types</option>
                    <option>Automatic</option>
                    <option>Manual</option>
                    <option>CVT</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Fuel Type</label>
                  <select className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                    <option>All Types</option>
                    <option>Gasoline</option>
                    <option>Hybrid</option>
                    <option>Electric</option>
                    <option>Diesel</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Color</label>
                  <select className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                    <option>All Colors</option>
                    <option>Black</option>
                    <option>White</option>
                    <option>Gray</option>
                    <option>Blue</option>
                    <option>Red</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Category Filters */}
          <div className="flex flex-wrap gap-2 mt-4">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => {
                  setSelectedCategory(category.id);
                  setCurrentPage(1);
                }}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  selectedCategory === category.id
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <span>{category.icon}</span>
                <span>{category.name}</span>
                <span className="text-sm opacity-75">({category.count})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Results Summary */}
        <div className="flex justify-between items-center mb-6">
          <div className="text-slate-600">
            Showing {indexOfFirstCar + 1}-{Math.min(indexOfLastCar, filteredCars.length)} of {filteredCars.length} vehicles
          </div>
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 text-slate-600 hover:text-slate-700">
              <span>📋</span>
              <span>Compare</span>
            </button>
            <button className="flex items-center gap-2 text-slate-600 hover:text-slate-700">
              <span>❤️</span>
              <span>Favorites ({favoriteCars.size})</span>
            </button>
          </div>
        </div>

        {/* Enhanced Results Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
          {currentCars.map(car => (
            <div 
              key={car.id} 
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 border border-slate-200/60 group relative"
            >
              {/* Favorite Button */}
              <button
                onClick={() => toggleFavorite(car.id)}
                className="absolute top-3 right-3 z-10 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:scale-110 transition-all duration-200 border border-slate-200"
              >
                <span className={favoriteCars.has(car.id) ? 'text-red-500' : 'text-slate-400'}>
                  {favoriteCars.has(car.id) ? '❤️' : '🤍'}
                </span>
              </button>

              {/* Discount Badge */}
              {car.discount > 0 && (
                <div className="absolute top-3 left-3 z-10 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                  Save {car.discount}%
                </div>
              )}

              {/* Image Section */}
              <div className="relative overflow-hidden cursor-pointer" onClick={() => setQuickViewCar(car)}>
                <img
                  src={car.image}
                  alt={car.model}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute bottom-3 left-3">
                  <span className="bg-white/90 backdrop-blur-sm text-slate-700 px-3 py-1 rounded-full text-sm font-medium border border-slate-200">
                    {car.year}
                  </span>
                </div>
                <div className="absolute bottom-3 right-3 flex items-center gap-1 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full border border-slate-200">
                  <span className="text-yellow-500">⭐</span>
                  <span className="text-sm font-medium">{car.rating}</span>
                  <span className="text-xs text-slate-500">({car.reviews})</span>
                </div>
              </div>

              {/* Content Section */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="text-sm text-slate-500 font-medium mb-1">{car.brand}</div>
                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors duration-200">
                      {car.model}
                    </h3>
                  </div>
                  <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-lg text-sm font-medium capitalize">
                    {car.category}
                  </span>
                </div>

                <p className="text-slate-600 mb-4 leading-relaxed text-sm">
                  {car.description}
                </p>

                {/* Enhanced Specs Grid */}
                <div className="grid grid-cols-3 gap-2 mb-4">
                  <div className="text-center bg-slate-50 rounded-lg p-2">
                    <div className="text-xs text-slate-500 mb-1">Engine</div>
                    <div className="text-sm font-semibold text-slate-700">{car.engine}</div>
                  </div>
                  <div className="text-center bg-slate-50 rounded-lg p-2">
                    <div className="text-xs text-slate-500 mb-1">Power</div>
                    <div className="text-sm font-semibold text-slate-700">{car.horsepower}</div>
                  </div>
                  <div className="text-center bg-slate-50 rounded-lg p-2">
                    <div className="text-xs text-slate-500 mb-1">0-60 MPH</div>
                    <div className="text-sm font-semibold text-slate-700">{car.acceleration}</div>
                  </div>
                </div>

                {/* Price Section */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="text-2xl font-bold text-slate-900">{formatPrice(car.price)}</div>
                  {car.originalPrice > car.price && (
                    <div className="text-lg text-slate-500 line-through">{formatPrice(car.originalPrice)}</div>
                  )}
                </div>

                {/* Availability */}
                <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium mb-4 ${
                  car.availability === 'In Stock' 
                    ? 'bg-green-100 text-green-700 border border-green-200'
                    : 'bg-orange-100 text-orange-700 border border-orange-200'
                }`}>
                  <div className={`w-2 h-2 rounded-full ${
                    car.availability === 'In Stock' ? 'bg-green-500' : 'bg-orange-500'
                  }`}></div>
                  {car.availability}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <PrimaryButton 
                    label="Quick View" 
                    onClick={() => setQuickViewCar(car)}
                    type="outline"
                    size="small"
                    className="flex-1 border-slate-300 text-slate-700 hover:bg-slate-50"
                  />
                  <PrimaryButton 
                    label="Order Now" 
                    onClick={() => onOrder(car)}
                    size="small"
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick View Modal */}
        {quickViewCar && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="relative">
                <button
                  onClick={() => setQuickViewCar(null)}
                  className="absolute top-4 right-4 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center hover:scale-110 transition-all duration-200 z-10"
                >
                  ✕
                </button>
                <img
                  src={quickViewCar.image}
                  alt={quickViewCar.model}
                  className="w-full h-64 object-cover"
                />
              </div>
              <div className="p-6">
                <h2 className="text-2xl font-bold text-slate-900 mb-2">{quickViewCar.model}</h2>
                <p className="text-slate-600 mb-4">{quickViewCar.description}</p>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="text-center">
                    <div className="text-sm text-slate-500">Price</div>
                    <div className="text-lg font-bold text-slate-900">{formatPrice(quickViewCar.price)}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm text-slate-500">Year</div>
                    <div className="text-lg font-bold text-slate-900">{quickViewCar.year}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm text-slate-500">Mileage</div>
                    <div className="text-lg font-bold text-slate-900">{quickViewCar.mileage}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm text-slate-500">Transmission</div>
                    <div className="text-lg font-bold text-slate-900">{quickViewCar.transmission}</div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <PrimaryButton 
                    label="Close" 
                    onClick={() => setQuickViewCar(null)}
                    type="outline"
                    className="flex-1"
                  />
                  <PrimaryButton 
                    label="Order Now" 
                    onClick={() => onOrder(quickViewCar)}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* No Results */}
        {currentCars.length === 0 && (
          <div className="text-center py-16 bg-white rounded-2xl shadow-lg border border-slate-200/60">
            <div className="text-6xl mb-4">🚗</div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">No vehicles found</h3>
            <p className="text-slate-600 mb-6 max-w-md mx-auto">
              Try adjusting your search criteria or browse different categories
            </p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('all');
                setPriceRange([0, 100000]);
                setSelectedYear('all');
              }}
              className="text-blue-600 hover:text-blue-700 font-medium transition-colors duration-200"
            >
              Clear all filters
            </button>
          </div>
        )}

        {/* Enhanced Pagination */}
        {totalPages > 1 && (
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white rounded-2xl shadow-lg p-6 border border-slate-200/60">
            <div className="text-slate-600 text-sm">
              Page {currentPage} of {totalPages}
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="flex items-center gap-2 px-4 py-2 border border-slate-300 rounded-lg disabled:opacity-50 hover:bg-slate-50 transition-colors duration-200 font-medium text-slate-700"
              >
                ← Previous
              </button>
              
              <div className="flex gap-1">
                {[...Array(totalPages)].map((_, index) => (
                  <button
                    key={index + 1}
                    onClick={() => setCurrentPage(index + 1)}
                    className={`w-10 h-10 rounded-lg font-medium transition-colors duration-200 ${
                      currentPage === index + 1
                        ? 'bg-blue-600 text-white'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {index + 1}
                  </button>
                ))}
              </div>
              
              <button
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="flex items-center gap-2 px-4 py-2 border border-slate-300 rounded-lg disabled:opacity-50 hover:bg-slate-50 transition-colors duration-200 font-medium text-slate-700"
              >
                Next →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Listing;
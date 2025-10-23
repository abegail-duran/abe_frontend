import React, { useState } from 'react';
import PrimaryButton from '../../components/PrimaryButton';

const Order = ({ car, onBack }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    carModel: car?.model || '',
    color: 'white',
    paymentMethod: 'credit',
    testDrive: 'yes',
    tradeIn: 'no',
    financing: 'yes',
    deliveryDate: '',
    specialRequests: ''
  });

  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (currentStep < 4) {
      nextStep();
      return;
    }
    
    // Final submission
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      alert(`🎉 Order submitted successfully for ${formData.carModel}!\n\nWe will contact you within 24 hours at ${formData.email} to confirm your order and schedule delivery.`);
      setIsSubmitting(false);
      onBack();
    }, 2000);
  };

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, 4));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

  const colors = [
    { value: 'white', name: 'Pearl White', class: 'bg-white border-2 border-slate-300' },
    { value: 'black', name: 'Midnight Black', class: 'bg-slate-900 border-2 border-slate-700' },
    { value: 'red', name: 'Racing Red', class: 'bg-red-600 border-2 border-red-700' },
    { value: 'blue', name: 'Deep Blue', class: 'bg-blue-600 border-2 border-blue-700' },
    { value: 'silver', name: 'Metallic Silver', class: 'bg-slate-400 border-2 border-slate-500' },
    { value: 'gray', name: 'Graphite Gray', class: 'bg-slate-600 border-2 border-slate-700' },
    { value: 'green', name: 'Emerald Green', class: 'bg-emerald-600 border-2 border-emerald-700' },
    { value: 'cyan', name: 'Ocean Cyan', class: 'bg-cyan-500 border-2 border-cyan-600' }
  ];

  const carModels = [
    "Honda Civic Turbo",
    "Toyota Camry Hybrid", 
    "Ford Mustang GT",
    "BMW 3 Series",
    "Audi A4 Quattro",
    "Mercedes C-Class",
    "Tesla Model 3",
    "Hyundai Tucson Hybrid",
    "Chevrolet Tahoe RST",
    "Porsche 911 Carrera",
    "Lexus ES Hybrid",
    "Ford Explorer ST"
  ];

  const steps = [
    { number: 1, title: 'Personal Info', icon: '👤', description: 'Your basic information' },
    { number: 2, title: 'Vehicle Setup', icon: '🚗', description: 'Configure your car' },
    { number: 3, title: 'Payment & Delivery', icon: '📦', description: 'Shipping & payment' },
    { number: 4, title: 'Confirmation', icon: '✅', description: 'Review & submit' }
  ];

  const getProgressPercentage = () => {
    return ((currentStep - 1) / (steps.length - 1)) * 100;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/20 to-emerald-50/10">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-slate-200/60 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-slate-700 hover:text-slate-900 font-medium transition-colors duration-200 group"
            >
              <span className="text-lg group-hover:-translate-x-1 transition-transform">←</span>
              Back to Inventory
            </button>
            
            <div className="text-center">
              <h1 className="text-2xl font-bold text-slate-900">Complete Your Order</h1>
              <p className="text-slate-600 text-sm">Just a few steps to drive away</p>
            </div>
            
            <div className="w-6"></div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-3">
            <span className="text-sm font-medium text-slate-600">
              Step {currentStep} of {steps.length}
            </span>
            <span className="text-sm font-medium text-blue-600">
              {Math.round(getProgressPercentage())}% Complete
            </span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-blue-600 to-cyan-600 h-2 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${getProgressPercentage()}%` }}
            ></div>
          </div>
        </div>

        {/* Selected Vehicle Card */}
        {car && (
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-slate-200/60 p-6 mb-8 hover:shadow-xl transition-all duration-300">
            <div className="flex flex-col lg:flex-row items-center gap-6">
              <div className="w-24 h-24 bg-slate-100 rounded-xl overflow-hidden shadow-lg">
                <img
                  src={car.image}
                  alt={car.model}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="flex-1 text-center lg:text-left">
                <h3 className="text-xl font-bold text-slate-900 mb-2">{car.model}</h3>
                <p className="text-slate-600 mb-3">{car.description}</p>
                <div className="flex flex-wrap gap-4 text-sm text-slate-500 justify-center lg:justify-start">
                  <span className="flex items-center gap-1">
                    <span className="text-yellow-500">⭐</span>
                    {car.rating} Rating
                  </span>
                  <span className="flex items-center gap-1">
                    <span>🚗</span>
                    {car.year} Model
                  </span>
                  <span className="flex items-center gap-1">
                    <span>⛽</span>
                    {car.mileage}
                  </span>
                </div>
              </div>
              <div className="text-center lg:text-right">
                <div className="text-3xl font-bold text-slate-900 mb-1">{car.price}</div>
                <div className="text-sm text-slate-500">Starting price</div>
              </div>
            </div>
          </div>
        )}

        {/* Main Form Container */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-slate-200/60 overflow-hidden hover:shadow-xl transition-all duration-300">
          {/* Steps Navigation */}
          <div className="border-b border-slate-200/60 bg-slate-50/50">
            <div className="grid grid-cols-4">
              {steps.map((step, index) => (
                <button
                  key={step.number}
                  onClick={() => setCurrentStep(step.number)}
                  className={`flex flex-col items-center p-4 transition-all duration-200 ${
                    currentStep === step.number
                      ? 'bg-white border-b-2 border-blue-600 shadow-sm'
                      : 'hover:bg-white/50'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold mb-2 transition-all duration-200 ${
                    currentStep === step.number
                      ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg shadow-blue-500/25'
                      : currentStep > step.number
                      ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/25'
                      : 'bg-slate-200 text-slate-600'
                  }`}>
                    {currentStep > step.number ? '✓' : step.number}
                  </div>
                  <span className={`text-xs font-medium transition-colors duration-200 ${
                    currentStep === step.number ? 'text-blue-600' : 'text-slate-600'
                  }`}>
                    {step.title}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-6 sm:p-8">
            {/* Step 1: Personal Information */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div className="text-center mb-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center text-2xl text-white mb-4 mx-auto shadow-lg shadow-blue-500/25">
                    👤
                  </div>
                  <h2 className="text-3xl font-bold text-slate-900 mb-3">Personal Information</h2>
                  <p className="text-slate-600">Tell us how we can reach you</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="group">
                    <label className="block text-sm font-medium text-slate-700 mb-2 group-hover:text-blue-600 transition-colors duration-200">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white/50 hover:bg-white"
                      placeholder="John Doe"
                    />
                  </div>
                  
                  <div className="group">
                    <label className="block text-sm font-medium text-slate-700 mb-2 group-hover:text-blue-600 transition-colors duration-200">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white/50 hover:bg-white"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="group">
                    <label className="block text-sm font-medium text-slate-700 mb-2 group-hover:text-blue-600 transition-colors duration-200">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white/50 hover:bg-white"
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
                  
                  <div className="group">
                    <label className="block text-sm font-medium text-slate-700 mb-2 group-hover:text-blue-600 transition-colors duration-200">
                      Schedule Test Drive *
                    </label>
                    <select
                      name="testDrive"
                      value={formData.testDrive}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white/50 hover:bg-white"
                    >
                      <option value="yes">Yes, schedule a test drive</option>
                      <option value="no">No, purchase only</option>
                    </select>
                  </div>
                </div>

                <div className="group">
                  <label className="block text-sm font-medium text-slate-700 mb-2 group-hover:text-blue-600 transition-colors duration-200">
                    Delivery Address *
                  </label>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                    rows="3"
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white/50 hover:bg-white resize-none"
                    placeholder="Enter your complete delivery address..."
                  />
                </div>
              </div>
            )}

            {/* Step 2: Vehicle Configuration */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div className="text-center mb-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center text-2xl text-white mb-4 mx-auto shadow-lg shadow-blue-500/25">
                    🚗
                  </div>
                  <h2 className="text-3xl font-bold text-slate-900 mb-3">Vehicle Configuration</h2>
                  <p className="text-slate-600">Customize your perfect vehicle</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="group">
                    <label className="block text-sm font-medium text-slate-700 mb-2 group-hover:text-blue-600 transition-colors duration-200">
                      Car Model *
                    </label>
                    <select
                      name="carModel"
                      value={formData.carModel}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white/50 hover:bg-white"
                    >
                      <option value="">Select your vehicle</option>
                      {carModels.map(model => (
                        <option key={model} value={model}>{model}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="group">
                    <label className="block text-sm font-medium text-slate-700 mb-2 group-hover:text-blue-600 transition-colors duration-200">
                      Trade-In Vehicle
                    </label>
                    <select
                      name="tradeIn"
                      value={formData.tradeIn}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white/50 hover:bg-white"
                    >
                      <option value="no">No trade-in</option>
                      <option value="yes">Yes, I have a trade-in</option>
                    </select>
                  </div>
                </div>

                <div className="group">
                  <label className="block text-sm font-medium text-slate-700 mb-4 group-hover:text-blue-600 transition-colors duration-200">
                    Select Color *
                  </label>
                  <div className="grid grid-cols-4 sm:grid-cols-8 gap-4">
                    {colors.map(color => (
                      <label key={color.value} className="flex flex-col items-center cursor-pointer group/color">
                        <input
                          type="radio"
                          name="color"
                          value={color.value}
                          checked={formData.color === color.value}
                          onChange={handleChange}
                          className="hidden"
                        />
                        <div className={`w-10 h-10 rounded-full transition-all duration-200 shadow-lg ${
                          color.class
                        } ${
                          formData.color === color.value 
                            ? 'ring-4 ring-blue-500/40 scale-110 shadow-blue-500/25' 
                            : 'group-hover/color:scale-105 group-hover/color:shadow-blue-500/15'
                        }`}></div>
                        <span className="mt-2 text-xs text-slate-600 text-center font-medium group-hover/color:text-slate-900 transition-colors duration-200">
                          {color.name.split(' ')[0]}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="group">
                  <label className="block text-sm font-medium text-slate-700 mb-2 group-hover:text-blue-600 transition-colors duration-200">
                    Financing Options *
                  </label>
                  <select
                    name="financing"
                    value={formData.financing}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white/50 hover:bg-white"
                  >
                    <option value="yes">Yes, I need financing</option>
                    <option value="no">No, I'll pay cash</option>
                    <option value="lease">I'm interested in leasing</option>
                  </select>
                </div>
              </div>
            )}

            {/* Step 3: Payment & Delivery */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <div className="text-center mb-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center text-2xl text-white mb-4 mx-auto shadow-lg shadow-blue-500/25">
                    📦
                  </div>
                  <h2 className="text-3xl font-bold text-slate-900 mb-3">Payment & Delivery</h2>
                  <p className="text-slate-600">Complete your purchase details</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="group">
                    <label className="block text-sm font-medium text-slate-700 mb-2 group-hover:text-blue-600 transition-colors duration-200">
                      Preferred Delivery Date
                    </label>
                    <input
                      type="date"
                      name="deliveryDate"
                      value={formData.deliveryDate}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white/50 hover:bg-white"
                    />
                  </div>
                  
                  <div className="group">
                    <label className="block text-sm font-medium text-slate-700 mb-2 group-hover:text-blue-600 transition-colors duration-200">
                      Payment Method *
                    </label>
                    <select
                      name="paymentMethod"
                      value={formData.paymentMethod}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white/50 hover:bg-white"
                    >
                      <option value="credit">Credit Card</option>
                      <option value="debit">Debit Card</option>
                      <option value="bank">Bank Transfer</option>
                      <option value="cash">Cash on Delivery</option>
                    </select>
                  </div>
                </div>

                <div className="group">
                  <label className="block text-sm font-medium text-slate-700 mb-2 group-hover:text-blue-600 transition-colors duration-200">
                    Special Requests
                  </label>
                  <textarea
                    name="specialRequests"
                    value={formData.specialRequests}
                    onChange={handleChange}
                    rows="3"
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white/50 hover:bg-white resize-none"
                    placeholder="Any special delivery instructions or requests..."
                  />
                </div>

                <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 rounded-xl p-4">
                  <h4 className="font-semibold text-blue-900 mb-2 flex items-center gap-2">
                    <span className="text-blue-600">🚚</span>
                    Delivery Information
                  </h4>
                  <p className="text-blue-700 text-sm">
                    Standard delivery takes 3-5 business days. Express delivery (1-2 days) is available for an additional fee.
                  </p>
                </div>
              </div>
            )}

            {/* Step 4: Review & Submit */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <div className="text-center mb-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center text-2xl text-white mb-4 mx-auto shadow-lg shadow-blue-500/25">
                    ✅
                  </div>
                  <h2 className="text-3xl font-bold text-slate-900 mb-3">Review Your Order</h2>
                  <p className="text-slate-600">Confirm everything looks perfect</p>
                </div>
                
                <div className="bg-slate-50/80 backdrop-blur-sm rounded-xl p-6 space-y-6 border border-slate-200/60">
                  {/* Personal Info */}
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                      <span className="text-blue-600">👤</span>
                      Personal Information
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-slate-500">Name:</span>
                        <p className="text-slate-900 font-medium">{formData.fullName}</p>
                      </div>
                      <div>
                        <span className="text-slate-500">Email:</span>
                        <p className="text-slate-900 font-medium">{formData.email}</p>
                      </div>
                      <div>
                        <span className="text-slate-500">Phone:</span>
                        <p className="text-slate-900 font-medium">{formData.phone}</p>
                      </div>
                      <div>
                        <span className="text-slate-500">Test Drive:</span>
                        <p className="text-slate-900 font-medium capitalize">{formData.testDrive === 'yes' ? 'Scheduled' : 'Not Required'}</p>
                      </div>
                    </div>
                  </div>

                  {/* Vehicle Details */}
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                      <span className="text-blue-600">🚗</span>
                      Vehicle Details
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-slate-500">Model:</span>
                        <p className="text-slate-900 font-medium">{formData.carModel}</p>
                      </div>
                      <div>
                        <span className="text-slate-500">Color:</span>
                        <p className="text-slate-900 font-medium capitalize">{formData.color}</p>
                      </div>
                      <div>
                        <span className="text-slate-500">Trade-in:</span>
                        <p className="text-slate-900 font-medium capitalize">{formData.tradeIn === 'yes' ? 'Yes' : 'No'}</p>
                      </div>
                      <div>
                        <span className="text-slate-500">Financing:</span>
                        <p className="text-slate-900 font-medium capitalize">{formData.financing}</p>
                      </div>
                    </div>
                  </div>

                  {/* Payment & Delivery */}
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                      <span className="text-blue-600">📦</span>
                      Payment & Delivery
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-slate-500">Payment Method:</span>
                        <p className="text-slate-900 font-medium capitalize">{formData.paymentMethod}</p>
                      </div>
                      <div>
                        <span className="text-slate-500">Delivery Date:</span>
                        <p className="text-slate-900 font-medium">
                          {formData.deliveryDate || 'To be scheduled'}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 rounded-xl p-4">
                  <h4 className="font-semibold text-blue-900 mb-2 flex items-center gap-2">
                    <span className="text-blue-600">🎉</span>
                    Almost There!
                  </h4>
                  <p className="text-blue-700 text-sm">
                    Your order is ready to be processed. Our team will contact you within 24 hours to confirm all details and schedule your delivery.
                  </p>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-8 pt-6 border-t border-slate-200/60">
              <button
                type="button"
                onClick={currentStep > 1 ? prevStep : onBack}
                className="flex items-center gap-2 px-6 py-3 border border-slate-300 text-slate-700 rounded-xl hover:bg-white hover:border-slate-400 transition-all duration-200 font-medium w-full sm:w-auto justify-center hover:shadow-lg"
              >
                <span>←</span>
                {currentStep > 1 ? 'Previous' : 'Cancel'}
              </button>
              
              <div className="flex items-center gap-3 w-full sm:w-auto">
                {currentStep < 4 && (
                  <button
                    type="submit"
                    className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl hover:from-blue-700 hover:to-cyan-700 transition-all duration-200 font-medium w-full sm:w-auto justify-center shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30"
                  >
                    Continue
                    <span>→</span>
                  </button>
                )}
                
                {currentStep === 4 && (
                  <PrimaryButton 
                    label={isSubmitting ? "Processing..." : "Complete Order"} 
                    type="primary"
                    disabled={isSubmitting}
                    size="large"
                    className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white shadow-lg shadow-blue-500/25 hover:shadow-xl"
                  />
                )}
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Order;
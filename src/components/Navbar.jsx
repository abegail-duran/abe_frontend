import React from 'react';
import PrimaryButton from './PrimaryButton';

const Navbar = ({ onGetStarted }) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Features', href: '#features', icon: '⭐' },
    { label: 'Inventory', href: '#inventory', icon: '🚗' },
    { label: 'Financing', href: '#financing', icon: '💰' },
    { label: 'About', href: '#about', icon: '👤' },
    { label: 'Contact', href: '#contact', icon: '📞' }
  ];

  return (
    <>
      {/* Main Navbar */}
      <nav className={`w-full bg-white/95 backdrop-blur-xl border-b transition-all duration-300 fixed top-0 z-50 ${
        isScrolled 
          ? 'bg-white/98 backdrop-blur-2xl border-slate-200 shadow-lg' 
          : 'bg-white/95 backdrop-blur-xl border-slate-100'
      }`}>
        <div className="max-w-7xl mx-auto py-3 px-4">
          <div className="flex justify-between items-center">
            
            {/* Logo - Compact for mobile */}
            <div className="flex items-center group cursor-pointer">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-xl flex items-center justify-center mr-2 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-blue-500/25">
                <span className="text-white font-bold text-sm">SC</span>
              </div>
              <span className="text-slate-900 font-black text-lg bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                SpeedLab Customs
              </span>
            </div>

            {/* Desktop Menu - Completely hidden on mobile */}
            <div className="hidden lg:flex items-center space-x-1">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-slate-700 hover:text-slate-900 transition-all duration-300 font-medium px-3 py-2 rounded-xl hover:bg-blue-50 relative group"
                >
                  {item.label}
                  <span className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-cyan-600 group-hover:w-3/5 transition-all duration-300"></span>
                </a>
              ))}
            </div>

            {/* Desktop CTA - Hidden on mobile */}
            <div className="hidden lg:block">
              <PrimaryButton 
                label="Get Started" 
                onClick={onGetStarted}
                size="medium"
                className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/40"
              />
            </div>

            {/* Mobile Menu Button - Enhanced for mobile */}
            <button 
              className="lg:hidden text-slate-700 hover:text-slate-900 transition-all duration-300 p-2 rounded-xl hover:bg-blue-50 active:bg-blue-100 active:scale-95"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              <div className="w-6 h-6 flex flex-col justify-center space-y-1.5">
                <div className={`w-6 h-0.5 bg-current transition-all duration-300 ${
                  isMenuOpen ? 'rotate-45 translate-y-2' : ''
                }`}></div>
                <div className={`w-6 h-0.5 bg-current transition-all duration-300 ${
                  isMenuOpen ? 'opacity-0' : ''
                }`}></div>
                <div className={`w-6 h-0.5 bg-current transition-all duration-300 ${
                  isMenuOpen ? '-rotate-45 -translate-y-2' : ''
                }`}></div>
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Menu - Full screen for mobile app feel */}
        <div className={`lg:hidden fixed top-0 left-0 w-full h-full bg-white/95 backdrop-blur-2xl transition-all duration-300 z-50 ${
          isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full'
        }`}>
          {/* Mobile Menu Header */}
          <div className="flex justify-between items-center p-4 border-b border-slate-200">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-xl flex items-center justify-center mr-3">
                <span className="text-white font-bold text-sm">SC</span>
              </div>
              <span className="text-slate-900 font-black text-xl bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                SpeedLab Customs
              </span>
            </div>
            <button 
              className="text-slate-700 p-2 rounded-xl hover:bg-slate-100 active:bg-slate-200"
              onClick={() => setIsMenuOpen(false)}
              aria-label="Close menu"
            >
              <div className="w-6 h-6">✕</div>
            </button>
          </div>

          {/* Mobile Menu Content */}
          <div className="p-6">
            <div className="flex flex-col space-y-2">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-center py-4 px-4 text-slate-700 hover:text-slate-900 transition-all duration-300 font-medium rounded-2xl hover:bg-blue-50 active:bg-blue-100 active:scale-95 group"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <span className="text-xl mr-4 group-hover:scale-110 transition-transform duration-300">
                    {item.icon}
                  </span>
                  <span className="text-lg font-semibold">{item.label}</span>
                  <span className="ml-auto text-slate-400 group-hover:text-slate-600">→</span>
                </a>
              ))}
            </div>

            {/* Mobile CTA Button */}
            <div className="fixed bottom-6 left-4 right-4">
              <PrimaryButton 
                label="Get Started Now" 
                onClick={() => {
                  onGetStarted();
                  setIsMenuOpen(false);
                }}
                size="large"
                fullWidth
                className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 shadow-2xl shadow-blue-500/30 active:scale-95 active:shadow-lg"
              />
            </div>
          </div>
        </div>
      </nav>

      {/* Bottom Navigation Bar - Mobile Only */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-2xl border-t border-slate-200 z-40">
        <div className="flex justify-around items-center py-2">
          {navItems.slice(0, 4).map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="flex flex-col items-center p-2 text-slate-600 hover:text-blue-600 transition-all duration-200 active:scale-95"
            >
              <span className="text-lg mb-1">{item.icon}</span>
              <span className="text-xs font-medium">{item.label}</span>
            </a>
          ))}
          <button 
            className="flex flex-col items-center p-2 text-slate-600 hover:text-blue-600 transition-all duration-200 active:scale-95"
            onClick={onGetStarted}
          >
            <span className="text-lg mb-1">🚀</span>
            <span className="text-xs font-medium">Get Started</span>
          </button>
        </div>
      </div>

      {/* Spacer for fixed navbar and bottom nav */}
      <div className="h-16 pb-16 lg:pb-0"></div>
    </>
  );
};

export default Navbar;
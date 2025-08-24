import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, LogIn, UserPlus, Zap } from 'lucide-react';

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Don't show header on upload, study, or storage pages
  if (location.pathname !== '/') {
    return null;
  }

  const handleNavigation = (path) => {
    navigate(path);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="bg-black-secondary/90 backdrop-blur-sm border-b border-charcoal/30 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Website Name */}
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-r from-gold to-gold-light rounded-lg shadow-gold">
              <Zap className="w-6 h-6 text-black" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Utopia</h1>
              <p className="text-xs text-silver">AI Study Assistant</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => handleNavigation('/')}
              className="text-silver hover:text-gold transition-colors font-medium"
            >
              Home
            </button>
            <button 
              onClick={() => handleNavigation('/upload')}
              className="text-silver hover:text-gold transition-colors font-medium"
            >
              Upload
            </button>
            <button 
              onClick={() => handleNavigation('/storage')}
              className="text-silver hover:text-gold transition-colors font-medium"
            >
              Files
            </button>
          </nav>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <button 
              onClick={() => handleNavigation('/login')}
              className="flex items-center space-x-2 px-4 py-2 text-silver hover:text-white transition-colors border border-charcoal/30 hover:border-gold/30 rounded-lg"
            >
              <LogIn className="w-4 h-4" />
              <span>Login</span>
            </button>
            <button 
              onClick={() => handleNavigation('/signup')}
              className="flex items-center space-x-2 px-4 py-2 bg-gold text-black font-medium rounded-lg hover:bg-gold-light transition-colors shadow-gold hover:shadow-emerald"
            >
              <UserPlus className="w-4 h-4" />
              <span>Sign Up</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-silver hover:text-gold transition-colors"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-black-tertiary/50 rounded-lg mt-2 border border-charcoal/30">
              <button 
                onClick={() => handleNavigation('/')}
                className="block w-full text-left px-3 py-2 text-silver hover:text-gold hover:bg-black-secondary/50 rounded-md transition-colors"
              >
                Home
              </button>
              <button 
                onClick={() => handleNavigation('/upload')}
                className="block w-full text-left px-3 py-2 text-silver hover:text-gold hover:bg-black-secondary/50 rounded-md transition-colors"
              >
                Upload
              </button>
              <button 
                onClick={() => handleNavigation('/storage')}
                className="block w-full text-left px-3 py-2 text-silver hover:text-gold hover:bg-black-secondary/50 rounded-md transition-colors"
              >
                Files
              </button>
              
              {/* Mobile Auth Buttons */}
              <div className="pt-4 border-t border-charcoal/30 space-y-2">
                <button 
                  onClick={() => handleNavigation('/login')}
                  className="block w-full text-left px-3 py-2 text-silver hover:text-white transition-colors border border-charcoal/30 hover:border-gold/30 rounded-md"
                >
                  <div className="flex items-center space-x-2">
                    <LogIn className="w-4 h-4" />
                    <span>Login</span>
                  </div>
                </button>
                <button 
                  onClick={() => handleNavigation('/signup')}
                  className="block w-full text-left px-3 py-2 bg-gold text-black font-medium rounded-md hover:bg-gold-light transition-colors"
                >
                  <div className="flex items-center space-x-2">
                    <UserPlus className="w-4 h-4" />
                    <span>Sign Up</span>
                  </div>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
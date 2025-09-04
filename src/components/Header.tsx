import React, { useState } from 'react';
import { Menu, X, ChevronDown, Phone } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const toggleServices = () => setIsServicesOpen(!isServicesOpen);

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <img 
              src="/LogoMich.JPG" 
              alt="Mich Plumbing Services Logo" 
              className="h-12 w-12 rounded-full object-cover"
            />
            <div>
              <h1 className="text-xl font-bold text-blue-900">Mich Plumbing Services</h1>
              <p className="text-sm text-blue-600">& Des Waterproofing</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-gray-700 hover:text-blue-600 transition-colors">
              Home
            </a>
            
            {/* Services Dropdown */}
            <div className="relative">
              <button
                onClick={toggleServices}
                className="flex items-center text-gray-700 hover:text-blue-600 transition-colors"
              >
                Services
                <ChevronDown className={`ml-1 h-4 w-4 transition-transform ${isServicesOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {isServicesOpen && (
                <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-100 py-2 z-50">
                  <a
                    href="#plumbing"
                    className="block px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                  >
                    <div className="font-medium">Plumbing Services</div>
                    <div className="text-sm text-gray-500">Installation, repairs & maintenance</div>
                  </a>
                  <a
                    href="#waterproofing"
                    className="block px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                  >
                    <div className="font-medium">Waterproofing & Maintenance</div>
                    <div className="text-sm text-gray-500">Protection & upkeep solutions</div>
                  </a>
                </div>
              )}
            </div>

            <a href="#about" className="text-gray-700 hover:text-blue-600 transition-colors">
              About
            </a>

            {/* New Gallery Link */}
            <a href="#gallery" className="text-gray-700 hover:text-blue-600 transition-colors">
              Gallery
            </a>

            <a href="#contact" className="text-gray-700 hover:text-blue-600 transition-colors">
              Contact
            </a>
            
            {/* Phone Number */}
            <a
              href="tel:0622428717"
              className="flex items-center bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Phone className="h-4 w-4 mr-2" />
              062 242 8717
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-4">
              <a href="#home" className="text-gray-700 hover:text-blue-600 transition-colors">
                Home
              </a>
              <a href="#plumbing" className="text-gray-700 hover:text-blue-600 transition-colors">
                Plumbing Services
              </a>
              <a href="#waterproofing" className="text-gray-700 hover:text-blue-600 transition-colors">
                Waterproofing & Maintenance
              </a>
              <a href="#about" className="text-gray-700 hover:text-blue-600 transition-colors">
                About
              </a>
              {/* New Gallery Link */}
              <a href="#gallery" className="text-gray-700 hover:text-blue-600 transition-colors">
                Gallery
              </a>
              <a href="#contact" className="text-gray-700 hover:text-blue-600 transition-colors">
                Contact
              </a>
              <a
                href="tel:0622428717"
                className="flex items-center justify-center bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Phone className="h-4 w-4 mr-2" />
                062 242 8717
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;

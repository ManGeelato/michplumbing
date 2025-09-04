import React from 'react';
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center space-x-3">
              <img 
                src="/LogoMich.JPG" 
                alt="Mich Plumbing Services Logo" 
                className="h-12 w-12 rounded-full object-cover"
              />
              <div>
                <h3 className="text-xl font-bold">Mich Plumbing Services</h3>
                <p className="text-blue-400">& Des Waterproofing and Maintenance</p>
              </div>
            </div>
            
            <p className="text-gray-300 leading-relaxed max-w-md">
              Your trusted partner for all plumbing and waterproofing needs. 
              We provide professional, reliable services with a commitment to 
              quality and customer satisfaction.
            </p>

            {/* Social Links */}
            <div className="flex space-x-4">
              <a
                href="#"
                className="bg-gray-800 p-3 rounded-lg hover:bg-blue-600 transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="bg-gray-800 p-3 rounded-lg hover:bg-blue-600 transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="bg-gray-800 p-3 rounded-lg hover:bg-blue-600 transition-colors"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Our Services</h4>
            <ul className="space-y-3">
              <li>
                <a href="#plumbing" className="text-gray-300 hover:text-blue-400 transition-colors">
                  Plumbing Repairs
                </a>
              </li>
              <li>
                <a href="#plumbing" className="text-gray-300 hover:text-blue-400 transition-colors">
                  Pipe Installation
                </a>
              </li>
              <li>
                <a href="#plumbing" className="text-gray-300 hover:text-blue-400 transition-colors">
                  Emergency Services
                </a>
              </li>
              <li>
                <a href="#waterproofing" className="text-gray-300 hover:text-blue-400 transition-colors">
                  Waterproofing
                </a>
              </li>
              <li>
                <a href="#waterproofing" className="text-gray-300 hover:text-blue-400 transition-colors">
                  Maintenance
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-blue-400" />
                <a 
                  href="tel:0622428717" 
                  className="text-gray-300 hover:text-blue-400 transition-colors"
                >
                  062 242 8717
                </a>
              </div>
              
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-blue-400" />
                <a 
                  href="mailto:info@michplumbing.co.za" 
                  className="text-gray-300 hover:text-blue-400 transition-colors"
                >
                  info@michplumbing.co.za
                </a>
              </div>
              
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-blue-400 mt-1" />
                <div className="text-gray-300">
                  <p>Serving the greater</p>
                  <p>metropolitan area</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Clock className="h-5 w-5 text-blue-400 mt-1" />
                <div className="text-gray-300 text-sm">
                  <p>Mon-Fri: 7:00 AM - 6:00 PM</p>
                  <p>Sat: 8:00 AM - 4:00 PM</p>
                  <p>Sun: Emergency calls only</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Emergency Banner */}
        <div className="mt-12 bg-gradient-to-r from-red-600 to-orange-600 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold mb-4">Emergency Services Available 24/7</h3>
          <p className="text-lg mb-6 opacity-90">
            Plumbing emergencies can't wait. Call us anytime for immediate assistance.
          </p>
          <a
            href="tel:0622428717"
            className="inline-flex items-center bg-white text-red-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors text-lg"
          >
            <Phone className="h-5 w-5 mr-2" />
            Emergency: 062 242 8717
          </a>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2025 Mich Plumbing Services & Des Waterproofing. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
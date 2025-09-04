import React from 'react';
import { Phone, CheckCircle, Clock, Shield } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white">
      <div className="absolute inset-0 bg-black opacity-10"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                Professional
                <span className="block text-blue-300">Plumbing & Waterproofing</span>
                <span className="block text-2xl lg:text-3xl font-medium text-blue-200">
                  Services
                </span>
              </h1>
              
              <p className="text-xl text-blue-100 leading-relaxed">
                Expert plumbing solutions and comprehensive waterproofing services 
                for residential and commercial properties across the region.
              </p>
            </div>

            {/* Features */}
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                <span className="text-sm">Licensed & Insured</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="h-5 w-5 text-green-400 flex-shrink-0" />
                <span className="text-sm">24/7 Emergency</span>
              </div>
              <div className="flex items-center space-x-2">
                <Shield className="h-5 w-5 text-green-400 flex-shrink-0" />
                <span className="text-sm">Quality Guaranteed</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="tel:0622428717"
                className="inline-flex items-center justify-center bg-orange-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-orange-600 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                <Phone className="h-5 w-5 mr-2" />
                Call Now: 062 242 8717
              </a>
              
              <a
                href="#contact"
                className="inline-flex items-center justify-center border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-blue-900 transition-all duration-300"
              >
                Get Free Quote
              </a>
            </div>
          </div>

          {/* Image/Visual */}
          <div className="relative">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <img
                src="/IMG-20250903-WA0033.jpg"
                alt="Professional plumbing work"
                className="w-full h-80 object-cover rounded-lg shadow-2xl"
              />
              
              {/* Floating Badge */}
              <div className="absolute -bottom-4 -right-4 bg-orange-500 text-white px-6 py-3 rounded-lg shadow-xl">
                <div className="text-center">
                  <div className="text-2xl font-bold">15+</div>
                  <div className="text-sm">Years Experience</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
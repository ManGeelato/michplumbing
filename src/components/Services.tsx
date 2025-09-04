import React from 'react';
import { 
  Wrench, 
  Droplets, 
  Shield, 
  Home, 
  Building, 
  AlertTriangle,
  CheckCircle,
  Clock,
  Phone
} from 'lucide-react';

const Services = () => {
  const plumbingServices = [
    {
      icon: <Wrench className="h-8 w-8" />,
      title: "Pipe Installation & Repair",
      description: "Complete pipe installation, repairs, and replacements for all types of plumbing systems."
    },
    {
      icon: <Droplets className="h-8 w-8" />,
      title: "Leak Detection & Repair",
      description: "Advanced leak detection technology to find and fix leaks quickly and efficiently."
    },
    {
      icon: <Home className="h-8 w-8" />,
      title: "Bathroom & Kitchen Plumbing",
      description: "Complete plumbing solutions for bathroom and kitchen renovations and installations."
    },
    {
      icon: <AlertTriangle className="h-8 w-8" />,
      title: "Emergency Plumbing",
      description: "24/7 emergency plumbing services for urgent repairs and maintenance needs."
    }
  ];

  const waterproofingServices = [
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Basement Waterproofing",
      description: "Complete basement waterproofing solutions to protect your property from water damage."
    },
    {
      icon: <Building className="h-8 w-8" />,
      title: "Foundation Waterproofing",
      description: "Professional foundation waterproofing to ensure structural integrity and longevity."
    },
    {
      icon: <Home className="h-8 w-8" />,
      title: "Roof & Wall Waterproofing",
      description: "Comprehensive waterproofing for roofs, walls, and exterior surfaces."
    },
    {
      icon: <CheckCircle className="h-8 w-8" />,
      title: "Maintenance Services",
      description: "Regular maintenance and inspection services to prevent water damage issues."
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Our Professional Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From emergency plumbing repairs to comprehensive waterproofing solutions, 
            we provide expert services to protect and maintain your property.
          </p>
        </div>

        {/* Plumbing Services */}
        <div id="plumbing" className="mb-20">
          <div className="text-center mb-12">
            <div className="inline-flex items-center bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
              <Wrench className="h-4 w-4 mr-2" />
              Plumbing Division
            </div>
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Mich Plumbing Services
            </h3>
            <p className="text-lg text-gray-600">
              Professional plumbing solutions for residential and commercial properties
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {plumbingServices.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
              >
                <div className="text-blue-600 mb-4">
                  {service.icon}
                </div>
                <h4 className="text-xl font-semibold text-gray-900 mb-3">
                  {service.title}
                </h4>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Waterproofing Services */}
        <div id="waterproofing">
          <div className="text-center mb-12">
            <div className="inline-flex items-center bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
              <Shield className="h-4 w-4 mr-2" />
              Waterproofing Division
            </div>
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Des Waterproofing and Maintenance
            </h3>
            <p className="text-lg text-gray-600">
              Comprehensive waterproofing and maintenance solutions to protect your investment
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {waterproofingServices.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
              >
                <div className="text-green-600 mb-4">
                  {service.icon}
                </div>
                <h4 className="text-xl font-semibold text-gray-900 mb-3">
                  {service.title}
                </h4>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Emergency Banner */}
        <div className="mt-16 bg-gradient-to-r from-red-600 to-orange-600 rounded-2xl p-8 text-center text-white">
          <div className="flex items-center justify-center mb-4">
            <Clock className="h-8 w-8 mr-3" />
            <h3 className="text-2xl font-bold">24/7 Emergency Services Available</h3>
          </div>
          <p className="text-lg mb-6 opacity-90">
            Plumbing emergencies don't wait for business hours. We're here when you need us most.
          </p>
          <a
            href="tel:0622428717"
            className="inline-flex items-center bg-white text-red-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            <Phone className="h-5 w-5 mr-2" />
            Emergency Call: 062 242 8717
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
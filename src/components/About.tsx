import React from 'react';
import { Award, Users, Clock, CheckCircle } from 'lucide-react';

const About = () => {
  const stats = [
    {
      icon: <Clock className="h-8 w-8" />,
      number: "15+",
      label: "Years Experience"
    },
    {
      icon: <Users className="h-8 w-8" />,
      number: "500+",
      label: "Happy Customers"
    },
    {
      icon: <CheckCircle className="h-8 w-8" />,
      number: "1000+",
      label: "Projects Completed"
    },
    {
      icon: <Award className="h-8 w-8" />,
      number: "100%",
      label: "Satisfaction Rate"
    }
  ];

  const features = [
    "Licensed and fully insured professionals",
    "24/7 emergency service availability",
    "Free estimates and competitive pricing",
    "Quality workmanship with warranty",
    "Latest tools and technology",
    "Eco-friendly solutions available"
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                About Mich Plumbing Services & Des Waterproofing
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                With over 15 years of experience in the industry, we've built our reputation 
                on delivering exceptional plumbing and waterproofing services. Our team of 
                skilled professionals is committed to providing reliable, efficient, and 
                cost-effective solutions for all your property needs.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Whether you need emergency plumbing repairs, comprehensive waterproofing 
                solutions, or regular maintenance services, we have the expertise and 
                equipment to get the job done right the first time.
              </p>
            </div>

            {/* Features List */}
            <div className="grid sm:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <span className="text-gray-700">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Stats and Image */}
          <div className="space-y-8">
            {/* Image */}
            <div className="relative">
              <img
                src="/IMG-20250903-WA0036.jpg"
                alt="Professional team at work"
                className="w-full h-64 object-cover rounded-2xl shadow-lg"
              />
              <div className="absolute inset-0 bg-blue-900/20 rounded-2xl"></div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 text-center border border-blue-200"
                >
                  <div className="text-blue-600 flex justify-center mb-3">
                    {stat.icon}
                  </div>
                  <div className="text-3xl font-bold text-blue-900 mb-1">
                    {stat.number}
                  </div>
                  <div className="text-sm text-blue-700 font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
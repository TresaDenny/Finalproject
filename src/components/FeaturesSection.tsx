
import React from 'react';
import { Check, Search, Settings, User, Home, Calendar } from 'lucide-react';

const features = [
  {
    icon: <Search className="h-6 w-6 text-saas-orange" />,
    title: 'Fleet Management',
    description: 'Monitor your entire bus fleet in real-time with GPS tracking, maintenance alerts, and performance analytics.'
  },
  {
    icon: <Settings className="h-6 w-6 text-saas-orange" />,
    title: 'Passenger Management',
    description: 'Handle passenger bookings, track ridership patterns, and manage customer relationships seamlessly.'
  },
  {
    icon: <User className="h-6 w-6 text-saas-orange" />,
    title: 'Route Optimization',
    description: 'AI-powered route planning to reduce fuel costs, minimize delays, and improve passenger satisfaction.'
  },
  {
    icon: <Home className="h-6 w-6 text-saas-orange" />,
    title: 'Analytics & Reporting',
    description: 'Comprehensive dashboards and reports to make data-driven decisions and optimize operations.'
  },
  {
    icon: <Calendar className="h-6 w-6 text-saas-orange" />,
    title: 'Security & Safety',
    description: 'Advanced security features including driver monitoring, emergency alerts, and compliance tracking.'
  },
  {
    icon: <Check className="h-6 w-6 text-saas-orange" />,
    title: 'Mobile Integration',
    description: 'Native mobile apps for drivers and workers at the depot with offline capabilities and real-time updates.'
  }
];

const FeaturesSection = () => {
  return (
    <div className="bg-saas-black py-16 md:py-24">
      <div className="section-container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <section id="features">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Powerful Features for Modern Transit Management
          </h2></section>
          <p className="text-gray-400">
            Everything you need to manage your bus fleet efficiently and provide exceptional passenger experiences.


          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="bg-saas-darkGray p-6 rounded-xl border border-gray-800 hover:border-saas-orange/50 transition-all duration-300 card-shadow"
              style={{animationDelay: `${index * 0.1}s`}}
            >
              <div className="bg-saas-orange/10 w-12 h-12 flex items-center justify-center rounded-lg mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2 text-white">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeaturesSection;

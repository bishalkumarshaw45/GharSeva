import React from 'react';
import { Link } from 'react-router-dom';
import { Wrench, Zap, Paintbrush, PenTool, Construction } from 'lucide-react';

const services = [
  {
    icon: Zap,
    name: 'Electrical Services',
    description: 'Professional solutions for all electrical issues, from repairs to installations.',
    features: [
      'Wiring and rewiring',
      'Circuit breaker services',
      'Electrical appliance installation',
      'Emergency electrical repairs',
      'Safety inspections'
    ],
    price: 'Starting from ₹499'
  },
  {
    icon: Wrench,
    name: 'Plumbing Services',
    description: 'Expert plumbing solutions for your home and office needs.',
    features: [
      'Pipe leak repairs',
      'Bathroom fitting installation',
      'Water heater services',
      'Drainage solutions',
      'Emergency plumbing'
    ],
    price: 'Starting from ₹399'
  },
  {
    icon: PenTool,
    name: 'Carpentry Services',
    description: 'Skilled carpenters for all your furniture and woodwork needs.',
    features: [
      'Furniture repair',
      'Custom furniture making',
      'Door and window work',
      'Cabinet installation',
      'Wood polishing'
    ],
    price: 'Starting from ₹599'
  },
  {
    icon: Construction,
    name: 'Tiling Services',
    description: 'Professional tiling solutions for floors and walls.',
    features: [
      'Tile installation',
      'Tile repair and replacement',
      'Grouting services',
      'Waterproofing',
      'Tile cleaning'
    ],
    price: 'Starting from ₹799'
  },
  {
    icon: Paintbrush,
    name: 'Painting Services',
    description: 'Transform your space with our professional painting services.',
    features: [
      'Interior painting',
      'Exterior painting',
      'Wall texturing',
      'Wallpaper installation',
      'Paint touch-ups'
    ],
    price: 'Starting from ₹999'
  }
];

const Services = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold text-center mb-12">Our Services</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service) => (
          <div key={service.name} className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="p-6">
              <service.icon className="w-12 h-12 text-indigo-600 mb-4" />
              <h3 className="text-xl font-semibold mb-2">{service.name}</h3>
              <p className="text-gray-600 mb-4">{service.description}</p>
              
              <ul className="space-y-2 mb-4">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center text-gray-600">
                    <span className="mr-2">•</span>
                    {feature}
                  </li>
                ))}
              </ul>
              
              <p className="text-lg font-semibold text-indigo-600 mb-4">{service.price}</p>
              
              <Link
                to="/request-service"
                state={{ serviceType: service.name }}
                className="block w-full bg-indigo-600 text-white text-center py-2 rounded-lg hover:bg-indigo-700 transition duration-300"
              >
                Book Now
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
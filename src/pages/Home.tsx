import React from 'react';
import { Link } from 'react-router-dom';
import { Wrench, Zap, Paintbrush, PenTool as Tools, Construction } from 'lucide-react';

const services = [
  { icon: Zap, name: 'Electrician', description: 'Fix electrical issues, wiring, and installations' },
  { icon: Wrench, name: 'Plumber', description: 'Repair leaks, installations, and drainage problems' },
  { icon: Tools, name: 'Carpenter', description: 'Furniture repair, installations, and custom work' },
  { icon: Construction, name: 'Tiler', description: 'Tile installation, repair, and maintenance' },
  { icon: Paintbrush, name: 'Painter', description: 'Interior and exterior painting services' },
];

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div 
        className="relative bg-cover bg-center py-32"
        style={{
          backgroundImage: 'url("https://images.pexels.com/photos/3990359/pexels-photo-3990359.jpeg")',
          backgroundBlendMode: 'overlay',
          backgroundColor: 'rgba(0, 0, 0, 0.6)',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Professional Home Services at Your Doorstep
          </h1>
          <p className="text-xl mb-8">
            Connect with skilled professionals for all your home service needs
          </p>
          <Link
            to="/request-service"
            className="bg-indigo-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-indigo-700 transition duration-300"
          >
            Book a Service
          </Link>
        </div>
      </div>

      {/* Services Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div key={service.name} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition duration-300">
                <service.icon className="w-12 h-12 text-indigo-600 mb-4" />
                <h3 className="text-xl font-semibold mb-2">{service.name}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <Link
                  to="/request-service"
                  className="text-indigo-600 font-medium hover:text-indigo-700"
                >
                  Book Now →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* How It Works Section */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-indigo-600">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Select Service</h3>
              <p className="text-gray-600">Choose from our wide range of professional services</p>
            </div>
            <div className="text-center">
              <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-indigo-600">2</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Book Appointment</h3>
              <p className="text-gray-600">Schedule a convenient time for the service</p>
            </div>
            <div className="text-center">
              <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-indigo-600">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Get Service</h3>
              <p className="text-gray-600">Our professional will arrive and solve your problem</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">GharSeva</h3>
            <p className="text-gray-400">
              Your trusted platform for professional home services across India.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-gray-400 hover:text-white">About Us</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-white">Services</Link></li>
              <li><Link to="/request-service" className="text-gray-400 hover:text-white">Request Service</Link></li>
              <li><Link to="/service-history" className="text-gray-400 hover:text-white">Service History</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              <li>
                <Link 
                  to="/services" 
                  state={{ service: 'electrical' }} 
                  className="text-gray-400 hover:text-white"
                >
                  Electrical
                </Link>
              </li>
              <li>
                <Link 
                  to="/services" 
                  state={{ service: 'plumbing' }} 
                  className="text-gray-400 hover:text-white"
                >
                  Plumbing
                </Link>
              </li>
              <li>
                <Link 
                  to="/services" 
                  state={{ service: 'carpentry' }} 
                  className="text-gray-400 hover:text-white"
                >
                  Carpentry
                </Link>
              </li>
              <li>
                <Link 
                  to="/services" 
                  state={{ service: 'painting' }} 
                  className="text-gray-400 hover:text-white"
                >
                  Painting
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-2">
              <li className="flex items-center space-x-2">
                <Phone className="h-5 w-5" />
                <span className="text-gray-400">1800-123-4567</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="h-5 w-5" />
                <span className="text-gray-400">support@gharseva.in</span>
              </li>
              <li className="flex items-center space-x-2">
                <MapPin className="h-5 w-5" />
                <span className="text-gray-400">Mumbai, India</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} GharSeva. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
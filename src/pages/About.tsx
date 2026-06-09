import React from 'react';

const About = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold mb-8">About GharSeva</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-2xl font-semibold mb-4">Our Mission</h2>
          <p className="text-gray-600 mb-6">
            At GharSeva, we're committed to revolutionizing how Indians access home services. 
            Our platform connects skilled professionals with homeowners, ensuring quality service 
            delivery for all your home maintenance needs.
          </p>
          
          <h2 className="text-2xl font-semibold mb-4">Why Choose Us?</h2>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Verified Professional Service Providers</li>
            <li>Transparent Pricing</li>
            <li>Secure Payment System</li>
            <li>Quality Service Guarantee</li>
            <li>24/7 Customer Support</li>
          </ul>
        </div>
        
        <div>
          <img 
            src="https://images.pexels.com/photos/3760067/pexels-photo-3760067.jpeg" 
            alt="Team of professionals"
            className="rounded-lg shadow-lg w-full h-auto"
          />
        </div>
      </div>

      <div className="mt-12">
        <h2 className="text-2xl font-semibold mb-6">Our Coverage</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-indigo-50 p-4 rounded-lg text-center">
            <p className="text-3xl font-bold text-indigo-600">1000+</p>
            <p className="text-gray-600">Professionals</p>
          </div>
          <div className="bg-indigo-50 p-4 rounded-lg text-center">
            <p className="text-3xl font-bold text-indigo-600">50+</p>
            <p className="text-gray-600">Cities</p>
          </div>
          <div className="bg-indigo-50 p-4 rounded-lg text-center">
            <p className="text-3xl font-bold text-indigo-600">10000+</p>
            <p className="text-gray-600">Happy Customers</p>
          </div>
          <div className="bg-indigo-50 p-4 rounded-lg text-center">
            <p className="text-3xl font-bold text-indigo-600">15000+</p>
            <p className="text-gray-600">Services Completed</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
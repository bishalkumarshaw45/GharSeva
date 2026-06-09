import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Home, User, Menu, LogOut, History, Settings } from 'lucide-react';
import { useAuth } from './AuthContext';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const { user, signOut, userProfile } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    try {
      await signOut();
      navigate('/login');
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  return (
    <nav className="bg-indigo-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <Home className="h-6 w-6" />
            <span className="font-bold text-xl">GharSeva</span>
            {userProfile && (
              <div className="hidden sm:flex sm:flex-col sm:ml-2">
                <span className="text-sm">Welcome, {userProfile.full_name}</span>
                <span className="text-xs text-indigo-200">{userProfile.email}</span>
              </div>
            )}
          </Link>

          <div className="hidden md:flex items-center space-x-4">
            <Link to="/about" className="hover:text-indigo-200">About</Link>
            <Link to="/services" className="hover:text-indigo-200">Services</Link>
            <Link to="/request-service" className="hover:text-indigo-200">Request Service</Link>
            {user && (
              <>
                <Link to="/service-history" className="flex items-center space-x-1 hover:text-indigo-200">
                  <History className="h-5 w-5" />
                  <span>History</span>
                </Link>
                <Link to="/profile" className="flex items-center space-x-1 hover:text-indigo-200">
                  <Settings className="h-5 w-5" />
                  <span>Profile</span>
                </Link>
              </>
            )}
            {user ? (
              <button
                onClick={handleSignOut}
                className="flex items-center space-x-1 hover:text-indigo-200"
              >
                <LogOut className="h-5 w-5" />
                <span>Sign Out</span>
              </button>
            ) : (
              <Link to="/login" className="flex items-center space-x-1 hover:text-indigo-200">
                <User className="h-5 w-5" />
                <span>Login</span>
              </Link>
            )}
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2">
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden pb-4">
            {userProfile && (
              <div className="py-2 space-y-1">
                <div className="text-sm font-medium">Welcome, {userProfile.full_name}</div>
                <div className="text-xs text-indigo-200">{userProfile.email}</div>
              </div>
            )}
            <Link to="/about" className="block py-2 hover:text-indigo-200">About</Link>
            <Link to="/services" className="block py-2 hover:text-indigo-200">Services</Link>
            <Link to="/request-service" className="block py-2 hover:text-indigo-200">Request Service</Link>
            {user && (
              <>
                <Link to="/service-history" className="block py-2 hover:text-indigo-200">Service History</Link>
                <Link to="/profile" className="block py-2 hover:text-indigo-200">Profile Settings</Link>
              </>
            )}
            {user ? (
              <button
                onClick={handleSignOut}
                className="block w-full text-left py-2 hover:text-indigo-200"
              >
                Sign Out
              </button>
            ) : (
              <Link to="/login" className="block py-2 hover:text-indigo-200">Login</Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
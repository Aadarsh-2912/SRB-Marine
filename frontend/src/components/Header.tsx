import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import FacebookIcon from '../assets/Facebook.svg';
import InstagramIcon from '../assets/Instagram.svg';

const Header: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <header className="bg-teal-800 text-white">
      {/* Header Top */}
      <div className="py-2 text-xs text-teal-800" style={{ backgroundColor: '#EBF7F5' }}>
        <div className="max-w-6xl mx-auto px-5 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <img src={FacebookIcon} alt="Facebook" className="w-5 h-5" />
            <img src={InstagramIcon} alt="Instagram" className="w-5 h-5" />
          </div>
          <div className="flex justify-end space-x-5">
            <span>info@nexaroma.com</span>
            <span>STUDENTS</span>
            <span>STAFF</span>
            <span>ALUMNI</span>
            <span>SUPPORT@NEXAROMA.COM</span>
          </div>
        </div>
      </div>
      {/* Navigation */}
      <nav className="py-4">
        <div className="max-w-6xl mx-auto px-5 flex justify-between items-center">
          <div className="text-2xl font-bold">
            <Link to="/" className="hover:text-teal-400 transition-colors">
              SRB Marine
            </Link>
          </div>
          <ul className="hidden md:flex space-x-8 text-sm">
            <li>
              <Link 
                to="/" 
                className={`hover:text-teal-400 transition-colors ${isActive('/') ? 'text-teal-400' : ''}`}
              >
                Home
              </Link>
            </li>
            <li>
              <Link 
                to="/about" 
                className={`hover:text-teal-400 transition-colors ${isActive('/about') ? 'text-teal-400' : ''}`}
              >
                About
              </Link>
            </li>
            <li>
              <Link 
                to="/academics" 
                className={`hover:text-teal-400 transition-colors ${isActive('/academics') ? 'text-teal-400' : ''}`}
              >
                Academics
              </Link>
            </li>
            <li>
              <Link 
                to="/services" 
                className={`hover:text-teal-400 transition-colors ${isActive('/services') ? 'text-teal-400' : ''}`}
              >
                Services
              </Link>
            </li>
            <li>
              <Link 
                to="/blog" 
                className={`hover:text-teal-400 transition-colors ${isActive('/blog') ? 'text-teal-400' : ''}`}
              >
                Blog
              </Link>
            </li>
            <li>
              <Link 
                to="/contact" 
                className={`hover:text-teal-400 transition-colors ${isActive('/contact') ? 'text-teal-400' : ''}`}
              >
                Contact
              </Link>
            </li>
          </ul>
          <div className="flex items-center space-x-4">
            <span className="text-sm">EN</span>
            <span className="text-sm">|</span>
            <button className="px-4 py-2 text-s hover:bg-white hover:text-teal-800 transition-all" onClick={() => navigate('/login')}>
              Exam Portal
            </button>
            <button className="text-lg">🔍</button>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header; 
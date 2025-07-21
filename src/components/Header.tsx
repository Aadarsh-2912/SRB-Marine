import React from 'react';
import FacebookIcon from '../assets/Facebook.svg';
import InstagramIcon from '../assets/Instagram.svg';

const Header: React.FC = () => (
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
        <div className="text-2xl font-bold">SRB Marine</div>
        <ul className="hidden md:flex space-x-8 text-sm">
          <li><a href="#home" className="hover:text-teal-400 transition-colors">Home</a></li>
          <li><a href="#about" className="text-teal-400">About</a></li>
          <li><a href="#academics" className="hover:text-teal-400 transition-colors">Academics</a></li>
          <li><a href="#services" className="hover:text-teal-400 transition-colors">Services</a></li>
          <li><a href="#blog" className="hover:text-teal-400 transition-colors">Blog</a></li>
          <li><a href="#contact" className="hover:text-teal-400 transition-colors">Contact</a></li>
        </ul>
        <div className="flex items-center space-x-4">
          <span className="text-sm">EN</span>
          <span className="text-sm">|</span>
          <button className="px-4 py-2 text-s hover:bg-white hover:text-teal-800 transition-all">
            SIGN IN
          </button>
          <button className="text-lg">🔍</button>
        </div>
      </div>
    </nav>
  </header>
);

export default Header; 
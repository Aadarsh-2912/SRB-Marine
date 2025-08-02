import React, { useState } from 'react';
import HeroLine from '../components/HeroLine';
import Footer from '../components/HomePage/HomeFooter';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission here
  };

  return (
    <div className="min-h-screen bg-gray-50 text-left">

      {/* Hero Section */}
      <section className="text-white py-20 pb-32 relative overflow-hidden" style={{ backgroundColor: '#064D51' }}>
        <HeroLine className="absolute left-0 right-0 top-0 w-full h-[300px] -mt-20 z-0" />
        <div className="max-w-6xl mx-auto px-5 relative z-10 flex justify-between items-center">
          <div>
            <h1 className="text-6xl font-bold mb-5 text-left">Contact Us</h1>
          </div>
          <div className="flex items-center space-x-3 text-sm opacity-80">
            <img src="/home.png" alt="Home" className="w-5 h-4 inline-block mr-1" />
            <span>HOME</span>
            <span>{'>'}</span>
            <span>CONTACT</span>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Left Column - Contact Info */}
            <div className="animate-slideInLeft">
              <div className="mb-8">
                <h6 className="text-red-500 text-xs font-bold tracking-wider mb-3 uppercase">CONTACT</h6>
                <h2 className="text-5xl font-bold text-gray-800 mb-6 leading-tight">Get In Touch</h2>
                <p className="text-gray-600 text-base leading-relaxed mb-8">
                  Sem facilisis purus mauris elit enim sagittis, eleifend. Vulputate hac ridiculus placerat 
                  elementum arcu dui ut enim. Id ac eros libero suscipit nibh quam tortor. Vel orci, donec 
                  feugiat nullam euismod sapien magna et vitae. Sem facilisis purus mauris elit enim sagittis
                </p>
              </div>

              {/* Contact Details */}
              <div className="space-y-6 mb-8">
                <div className="transform hover:translate-x-2 transition-transform duration-300">
                  <h6 className="text-teal-600 text-xs font-bold tracking-wider mb-2 uppercase">ADDRESS</h6>
                  <p className="text-gray-800 font-semibold text-lg">50A - Wetland Avenue Coastline Boulevard, NY USA</p>
                </div>

                <div className="transform hover:translate-x-2 transition-transform duration-300">
                  <h6 className="text-teal-600 text-xs font-bold tracking-wider mb-2 uppercase">PHONE</h6>
                  <p className="text-gray-800 font-semibold text-lg">021 3456 768</p>
                </div>

                <div className="transform hover:translate-x-2 transition-transform duration-300">
                  <h6 className="text-teal-600 text-xs font-bold tracking-wider mb-2 uppercase">EMAIL</h6>
                  <p className="text-gray-800 font-semibold text-lg">support@howard.com</p>
                </div>
              </div>

              {/* Social Media */}
              <div className="mb-8">
                <h6 className="text-teal-600 text-xs font-bold tracking-wider mb-4 uppercase">FOLLOW US</h6>
                <div className="flex space-x-4">
                  <a href="#" className="text-gray-600 hover:text-teal-600 transition-colors duration-300 transform hover:scale-125">📘</a>
                  <a href="#" className="text-gray-600 hover:text-teal-600 transition-colors duration-300 transform hover:scale-125">🐦</a>
                  <a href="#" className="text-gray-600 hover:text-teal-600 transition-colors duration-300 transform hover:scale-125">📷</a>
                  <a href="#" className="text-gray-600 hover:text-teal-600 transition-colors duration-300 transform hover:scale-125">📺</a>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="bg-gray-300 rounded-lg h-64 w-full animate-fadeIn animation-delay-1000"></div>
            </div>

            {/* Right Column - Contact Form */}
            <div className="animate-slideInRight">
              {/* Map Placeholder */}
              <div className="bg-gray-300 rounded-lg h-64 w-full mb-8 animate-fadeIn"></div>

              {/* Contact Form */}
              <div className="bg-gray-50 p-8 rounded-lg shadow-lg">
                <h3 className="text-3xl font-bold text-gray-800 mb-4">Send Us Message</h3>
                <p className="text-gray-600 text-sm mb-6">
                  Metus sed Duis aliquet amet ultrices faucibus mauris alito
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="transform focus-within:scale-105 transition-transform duration-300">
                    <input
                      type="text"
                      name="name"
                      placeholder="Name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-300"
                      required
                    />
                  </div>

                  <div className="transform focus-within:scale-105 transition-transform duration-300">
                    <input
                      type="email"
                      name="email"
                      placeholder="Email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-300"
                      required
                    />
                  </div>

                  <div className="transform focus-within:scale-105 transition-transform duration-300">
                    <textarea
                      name="message"
                      placeholder="Message"
                      rows={5}
                      value={formData.message}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-300 resize-none"
                      required
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="bg-teal-600 text-white px-8 py-3 rounded-full font-semibold text-sm uppercase tracking-wide hover:bg-teal-700 transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
                  >
                    SEND MESSAGE
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />

      {/* Custom CSS for animations */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes slideInLeft {
          from { 
            opacity: 0; 
            transform: translateX(-50px); 
          }
          to { 
            opacity: 1; 
            transform: translateX(0); 
          }
        }
        
        @keyframes slideInRight {
          from { 
            opacity: 0; 
            transform: translateX(50px); 
          }
          to { 
            opacity: 1; 
            transform: translateX(0); 
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 1s ease-out;
        }
        
        .animate-slideInLeft {
          animation: slideInLeft 0.8s ease-out;
        }
        
        .animate-slideInRight {
          animation: slideInRight 0.8s ease-out;
        }
        
        .animation-delay-300 {
          animation-delay: 0.3s;
        }
        
        .animation-delay-500 {
          animation-delay: 0.5s;
        }
        
        .animation-delay-1000 {
          animation-delay: 1s;
        }
      `}</style>
    </div>
  );
};

export default Contact;

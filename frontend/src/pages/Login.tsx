import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, CreditCard, Lock, Key, HelpCircle, Shield, FileText, Unlock } from 'lucide-react';

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [examCode, setExamCode] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [isUnlocking, setIsUnlocking] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsUnlocking(true);
    // Handle login logic here
    console.log('Login attempt:', { name, dateOfBirth, examCode, rememberMe });
    
    // Reset animation after 2 seconds
    setTimeout(() => {
      setIsUnlocking(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="shadow-sm border-b" style={{backgroundColor: '#064D51'}}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <img src="/SRB-Marine-1001.png" alt="SRB Marine Logo" className="h-8 w-8" />
              <span className="text-xl font-semibold text-white">University Exam Portal</span>
            </div>
            <div className="flex items-center space-x-6">
              <a href="#" className="text-white hover:text-teal-200 text-sm">Help</a>
              <a href="#" className="text-white hover:text-teal-200 text-sm">Contact</a>
              <button 
                onClick={() => navigate('/')} 
                className="text-white hover:text-teal-200 text-sm bg-transparent border-none cursor-pointer"
              >
                Home
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-md w-full space-y-8">
          {/* Profile Icon */}
          <div className="text-center">
            <div className="mx-auto h-20 w-20 bg-gray-200 rounded-full flex items-center justify-center" style={{backgroundColor: '#064D51'}}>
              <img src="/SRB-Marine-1001.png" alt="SRB Marine Logo" className="h-10 w-10" />
            </div>
          </div>

          {/* Login Form */}
          <div className="bg-white py-8 px-6 shadow-sm rounded-lg">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Student Sign-Up</h2>
              <p className="text-gray-600 text-sm">Please enter your credentials to access the exam portal</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2 text-left">
                  Name
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <CreditCard className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    placeholder="Enter your full name"
                  />
                </div>
              </div>

              {/* Date of Birth */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label htmlFor="dateOfBirth" className="block text-sm font-medium text-gray-700">
                    Date of Birth
                  </label>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="dateOfBirth"
                    name="dateOfBirth"
                    type="date"
                    value={dateOfBirth}
                    onChange={(e) => setDateOfBirth(e.target.value)}
                    className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  />
                </div>
              </div>

              {/* Remember Me */}
              <div className="flex items-center">
                <input
                  id="rememberMe"
                  name="rememberMe"
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor="rememberMe" className="ml-2 block text-sm text-gray-700">
                  Remember me on this device
                </label>
              </div>

              {/* Submit Button */}
              <div>
                <button
                  type="submit"
                  className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-slate-700 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500 transition-colors"
                >
                  <span className="absolute left-0 inset-y-0 flex items-center pl-3">
                    {isUnlocking ? (
                      <Unlock className="h-5 w-5 text-slate-300 group-hover:text-slate-200 animate-pulse transform scale-110 rotate-12 transition-all duration-500" />
                    ) : (
                      <Lock className="h-5 w-5 text-slate-300 group-hover:text-slate-200 transition-all duration-300" />
                    )}
                  </span>
                  Access Exam
                </button>
              </div>

              {/* Terms and Policy */}
              <div className="text-center text-xs text-gray-500">
                By logging in, you agree to our{' '}
                <a href="#" className="text-blue-600 hover:text-blue-500">
                  Terms of Service
                </a>{' '}
                and{' '}
                <a href="#" className="text-blue-600 hover:text-blue-500">
                  Academic Integrity Policy
                </a>
              </div>
            </form>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center text-sm text-gray-500">
            <div>
              © 2025 University Exam Portal. All rights reserved.
            </div>
            <div className="flex items-center space-x-6">
              <a href="#" className="flex items-center space-x-1 hover:text-gray-700">
                <HelpCircle className="h-4 w-4" />
                <span>Support</span>
              </a>
              <a href="#" className="flex items-center space-x-1 hover:text-gray-700">
                <Shield className="h-4 w-4" />
                <span>Privacy Policy</span>
              </a>
              <a href="#" className="flex items-center space-x-1 hover:text-gray-700">
                <FileText className="h-4 w-4" />
                <span>Documentation</span>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LoginPage;
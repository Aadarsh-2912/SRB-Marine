import React, { useEffect, useState } from 'react';
import { Home, Check } from 'lucide-react';

const Submitted: React.FC = () => {
  const [showContent, setShowContent] = useState(false);
  const [showStars, setShowStars] = useState(false);

  useEffect(() => {
    // Trigger animations after component mounts
    const timer1 = setTimeout(() => setShowStars(true), 200);
    const timer2 = setTimeout(() => setShowContent(true), 800);
    
    // Auto redirect to home after 3 seconds
    const redirectTimer = setTimeout(() => {
      handleReturnHome();
    }, 3000);
    
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(redirectTimer);
    };
  }, []);

  const handleReturnHome = () => {
    // Clear session data
    sessionStorage.removeItem('studentSession');
    sessionStorage.removeItem('examResults');
    
    // Navigate to home page
    window.location.href = '/';
  };

  // Star positions for background animation
  const stars = [
    { id: 1, color: 'text-yellow-400', top: '8%', left: '15%', delay: '0s' },
    { id: 2, color: 'text-purple-400', top: '12%', right: '20%', delay: '0.5s' },
    { id: 3, color: 'text-blue-400', top: '20%', left: '8%', delay: '1s' },
    { id: 4, color: 'text-green-400', top: '25%', right: '15%', delay: '1.5s' },
    { id: 5, color: 'text-pink-400', top: '35%', left: '25%', delay: '2s' },
    { id: 6, color: 'text-indigo-400', top: '40%', right: '25%', delay: '2.5s' },
  ];

  return (
    <div className="min-h-screen w-full overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 relative flex items-center justify-center p-4 sm:p-6 lg:p-8">
      {/* Animated Background Stars */}
      {showStars && stars.map((star) => (
        <div
          key={star.id}
          className={`absolute ${star.color} animate-pulse hidden sm:block`}
          style={{
            top: star.top,
            left: star.left,
            right: star.right,
            animationDelay: star.delay,
            animationDuration: '2s'
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L14.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L9.91 8.26L12 2Z" />
          </svg>
        </div>
      ))}

      {/* Main Content */}
      <div className={`text-center transition-all duration-1000 transform w-full max-w-md sm:max-w-lg lg:max-w-xl ${
        showContent ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
      }`}>
        
        {/* Success Checkmark with Badge Animation */}
        <div className="relative mb-6 sm:mb-8">
          <div className={`inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-green-100 rounded-full transition-all duration-700 transform ${
            showContent ? 'scale-100 rotate-0' : 'scale-0 rotate-180'
          }`}>
            <div className="relative">
              <Check className="w-8 h-8 sm:w-10 sm:h-10 text-green-600" />
            </div>
          </div>
        </div>

        {/* Main Heading */}
        <h1 className={`text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4 transition-all duration-700 transform ${
          showContent ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
        }`} style={{ animationDelay: '0.3s' }}>
          Exam Completed Successfully!
        </h1>

        {/* Subtitle */}
        <p className={`text-sm sm:text-base lg:text-lg text-gray-600 mb-6 sm:mb-8 transition-all duration-700 transform ${
          showContent ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
        }`} style={{ animationDelay: '0.5s' }}>
          Congratulations! You have successfully completed your<br className="hidden sm:block" />
          university exam.
        </p>

        {/* SRB Marine Logo */}
        <div className={`mb-6 sm:mb-8 transition-all duration-700 transform ${
          showContent ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-8 opacity-0 scale-75'
        }`} style={{ animationDelay: '0.7s' }}>
          <div className="inline-block animate-bounce" style={{ animationDelay: '1s', animationDuration: '2s' }}>
            <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-2 relative">
              <div className="w-full h-full rounded-full flex items-center justify-center" style={{backgroundColor: '#064D51'}}>
                <img 
                  src="/SRB-Marine-1001.png" 
                  alt="SRB Marine Logo" 
                  className="w-12 h-12 sm:w-16 sm:h-16 object-contain"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Return to Home Button */}
        <button
          onClick={handleReturnHome}
          className={`inline-flex items-center justify-center space-x-2 px-6 py-2 sm:px-8 sm:py-3 text-white font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-300 transform hover:scale-105 text-sm sm:text-base ${
            showContent ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}
          style={{ animationDelay: '0.9s', backgroundColor: '#064D51' }}
        >
          <Home className="w-3 h-3 sm:w-4 sm:h-4" />
          <span>Return to Home</span>
        </button>

        {/* Footer */}
        <div className={`mt-8 sm:mt-12 transition-all duration-700 transform ${
          showContent ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
        }`} style={{ animationDelay: '1.1s' }}>
          <div className="flex flex-col items-center justify-center space-y-2 text-gray-500">
            <div className="w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center">
              <img 
                src="/SRB-Marine-1001.png" 
                alt="SRB Marine Logo" 
                className="w-4 h-4 sm:w-6 sm:h-6 object-contain"
              />
            </div>
            <span className="text-xs sm:text-sm text-center">SRB Marine Examination Portal</span>
          </div>
        </div>
      </div>

      {/* Floating Animation Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Additional decorative elements */}
        <div className={`absolute top-1/4 left-1/4 w-1 h-1 sm:w-2 sm:h-2 bg-blue-300 rounded-full animate-ping transition-opacity duration-1000 ${
          showStars ? 'opacity-60' : 'opacity-0'
        }`} style={{ animationDelay: '2s' }}></div>
        <div className={`absolute top-3/4 right-1/4 w-2 h-2 sm:w-3 sm:h-3 bg-purple-300 rounded-full animate-pulse transition-opacity duration-1000 ${
          showStars ? 'opacity-60' : 'opacity-0'
        }`} style={{ animationDelay: '2.5s' }}></div>
        <div className={`absolute top-1/2 left-1/6 w-1 h-1 bg-green-400 rounded-full animate-bounce transition-opacity duration-1000 ${
          showStars ? 'opacity-80' : 'opacity-0'
        }`} style={{ animationDelay: '3s' }}></div>
      </div>

      {/* Celebration particles effect */}
      {showContent && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className={`absolute w-1 h-1 bg-gradient-to-r from-yellow-400 to-pink-400 rounded-full animate-ping hidden sm:block`}
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 2}s`
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Submitted;
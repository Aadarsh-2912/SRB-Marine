import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import HeroLine from '../components/HeroLine';
import homeIcon from '../assets/home.png';

const AboutUs: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      {/* Hero Section */}
      <section className="text-white py-20 pb-32 relative overflow-hidden" style={{ backgroundColor: '#064D51' }}>
        <HeroLine className="absolute left-0 right-0 top-0 w-full h-[300px] -mt-20 z-0" />
        <div className="max-w-6xl mx-auto px-5 relative z-10 flex justify-between items-center">
          <div>
            <h1 className="text-6xl font-bold mb-5 text-left">About Us</h1>
          </div>
          <div className="flex items-center space-x-3 text-sm opacity-80">
            <img src={homeIcon} alt="Home" className="w-5 h-4 inline-block mr-1" />
            <span>HOME</span>
            <span>{'>'}</span>
            <span>ABOUT</span>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main>
        {/* About Nexaroma Section */}
        <section className="py-20 bg-gray-100">
          <div className="max-w-6xl mx-auto px-5">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h6 className="text-teal-600 text-xs font-bold tracking-wider mb-3">ABOUT</h6>
                <h2 className="text-5xl font-bold text-teal-800 mb-8 leading-tight">
                  About<br />SRB Marine
                </h2>
                <p className="text-gray-600 text-base leading-relaxed mb-5">
                  Sem facilisis purus mauris sit amet sagittis, vehicula. Vulputate 
                  hac efficitur pharetra elementum orci dui at orci. Id ut orci, 
                  molestie lorem ipsum dolor sit amet, consectetur adipiscing elit. 
                  In cursus sapien magna ut urna. Sem facilisis purus mauris sit 
                  amet sagittis, vehicula. Vulputate hac efficitur pharetra 
                  elementum orci dui at orci. Id ut orci.
                </p>
                <p className="text-gray-600 text-base leading-relaxed">
                  Sem facilisis purus mauris sit amet sagittis, vehicula. Vulputate 
                  hac efficitur pharetra elementum orci dui at orci. Id ut orci, 
                  molestie lorem ipsum dolor sit amet, consectetur adipiscing elit. 
                  In cursus sapien magna ut urna. Sem facilisis purus mauris sit 
                  amet sagittis, vehicula. Vulputate hac efficitur pharetra 
                  elementum orci dui at orci. Id ut orci.
                </p>
              </div>
              <div>
                <div className="bg-gray-300 rounded-lg h-80 w-full"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Cards Section */}
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-5">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white p-10 rounded-lg shadow-lg border-t-4 border-red-500">
                <h3 className="text-2xl font-bold mb-4 text-gray-800">Why at howard</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-5">
                  Sem facilisis purus mauris sit amet sagittis, vehicula. Vulputate hac efficitur pharetra elementum orci dui at orci.
                </p>
                <div className="flex justify-end">
                  <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center text-white font-bold">
                    →
                  </div>
                </div>
              </div>
              
              <div className="bg-white p-10 rounded-lg shadow-lg border-t-4 border-blue-500">
                <h3 className="text-2xl font-bold mb-4 text-gray-800">Campus Life</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-5">
                  Sem facilisis purus mauris sit amet sagittis, vehicula. Vulputate hac efficitur pharetra elementum orci dui at orci.
                </p>
                <div className="flex justify-end">
                  <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                    →
                  </div>
                </div>
              </div>
              
              <div className="bg-white p-10 rounded-lg shadow-lg border-t-4 border-teal-600">
                <h3 className="text-2xl font-bold mb-4 text-gray-800">News & Events</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-5">
                  Sem facilisis purus mauris sit amet sagittis, vehicula. Vulputate hac efficitur pharetra elementum orci dui at orci.
                </p>
                <div className="flex justify-end">
                  <div className="w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center text-white font-bold">
                    →
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Value & Outcomes Section */}
        <section className="py-20 bg-gray-100">
          <div className="max-w-6xl mx-auto px-5">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <div className="bg-gray-300 rounded-lg h-96 w-full"></div>
              </div>
              <div>
                <h6 className="text-teal-600 text-xs font-bold tracking-wider mb-3">VALUE</h6>
                <h2 className="text-5xl font-bold text-teal-800 mb-8 leading-tight">Value & Outcomes</h2>
                <p className="text-gray-600 text-base leading-relaxed mb-5">
                  Sem facilisis purus mauris sit amet sagittis, vehicula. Vulputate hac efficitur 
                  elementum orci dui at orci. Id ut orci, molestie lorem ipsum dolor sit amet, consectetur 
                  adipiscing elit. In cursus sapien magna ut urna. Sem facilisis purus mauris sit amet 
                  sagittis, vehicula. Vulputate hac efficitur pharetra elementum orci dui at orci.
                </p>
                <p className="text-gray-600 text-base leading-relaxed mb-10">
                  Sem facilisis purus mauris sit amet sagittis, vehicula. Vulputate hac efficitur pharetra 
                  elementum orci dui at orci. Id ut orci, molestie lorem ipsum dolor sit amet, consectetur 
                  adipiscing elit. In cursus sapien magna ut urna. Sem facilisis purus mauris sit amet 
                  sagittis, vehicula. Vulputate hac efficitur pharetra elementum orci dui at orci.
                </p>
                <div className="grid grid-cols-3 gap-5">
                  <div className="bg-teal-600 text-white p-5 text-center rounded-lg">
                    <div className="text-3xl font-bold mb-1">TOP 2%</div>
                    <div className="text-xs font-bold tracking-wide">BEST PROGRAM</div>
                  </div>
                  <div className="bg-teal-600 text-white p-5 text-center rounded-lg">
                    <div className="text-3xl font-bold mb-1">98%</div>
                    <div className="text-xs font-bold tracking-wide">GRADUATION</div>
                  </div>
                  <div className="bg-teal-600 text-white p-5 text-center rounded-lg">
                    <div className="text-3xl font-bold mb-1">200+</div>
                    <div className="text-xs font-bold tracking-wide">DEGREE PROGRAM</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Leadership Section */}
        <section className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-5">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-5xl font-bold text-gray-800 mb-8 leading-tight">Leadership</h2>
                <p className="text-gray-600 text-base leading-relaxed">
                  Sem facilisis purus mauris sit amet sagittis, vehicula. Vulputate hac efficitur 
                  pharetra elementum orci dui at orci. Id ut orci, molestie lorem ipsum dolor sit amet, consectetur 
                  adipiscing elit. In cursus sapien magna ut urna. Sem facilibus purus mauris sit amet sagittis, vehicula.
                </p>
              </div>
              <div className="grid grid-cols-3 gap-5">
                <div className="col-span-2 bg-gray-300 rounded-lg h-64"></div>
                <div className="bg-gray-300 rounded-lg h-32"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Values Section */}
        <section className="py-20 bg-gray-100">
          <div className="max-w-6xl mx-auto px-5 space-y-16">
            {/* First Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <div className="bg-gray-300 rounded-lg h-64 w-full"></div>
              </div>
              <div>
                <h2 className="text-5xl font-bold text-gray-800 mb-8 leading-tight">Mission & Values</h2>
                <p className="text-gray-600 text-base leading-relaxed">
                  Sem facilisis purus mauris sit amet sagittis, vehicula. Vulputate hac efficitur 
                  pharetra elementum orci dui at orci. Id ut orci, molestie lorem ipsum dolor sit amet, consectetur 
                  adipiscing elit. In cursus sapien magna ut urna. Sem facilibus purus mauris sit amet sagittis, vehicula.
                </p>
              </div>
            </div>
            
            {/* Second Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="lg:order-2">
                <div className="bg-gray-300 rounded-lg h-32 w-full"></div>
              </div>
              <div className="lg:order-1">
                <h2 className="text-5xl font-bold text-gray-800 mb-8 leading-tight">Leadership</h2>
                <p className="text-gray-600 text-base leading-relaxed">
                  Sem facilisis purus mauris sit amet sagittis, vehicula. Vulputate hac efficitur 
                  pharetra elementum orci dui at orci. Id ut orci, molestie lorem ipsum dolor sit amet, consectetur 
                  adipiscing elit. In cursus sapien magna ut urna. Sem facilibus purus mauris sit amet sagittis, vehicula.
                </p>
              </div>
            </div>

            {/* Third Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <div className="bg-gray-300 rounded-lg h-64 w-full"></div>
              </div>
              <div>
                <h2 className="text-5xl font-bold text-gray-800 mb-8 leading-tight">Mission & Values</h2>
                <p className="text-gray-600 text-base leading-relaxed">
                  Sem facilisis purus mauris sit amet sagittis, vehicula. Vulputate hac efficitur 
                  pharetra elementum orci dui at orci. Id ut orci, molestie lorem ipsum dolor sit amet, consectetur 
                  adipiscing elit. In cursus sapien magna ut urna. Sem facilibus purus mauris sit amet sagittis, vehicula.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default AboutUs;


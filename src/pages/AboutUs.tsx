import React, { useEffect, useState, useRef } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import HeroLine from '../components/HeroLine';
import homeIcon from '../assets/home.png';

const AboutUs: React.FC = () => {
  const [topPercent, setTopPercent] = useState(0);
  const [graduation, setGraduation] = useState(0);
  const [degree, setDegree] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [flagAnim, setFlagAnim] = useState(false);
  const cardsRef = useRef<HTMLDivElement>(null);
  const flagRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new window.IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
        }
      },
      { threshold: 0.3 }
    );
    if (cardsRef.current) {
      observer.observe(cardsRef.current);
    }
    return () => {
      if (cardsRef.current) observer.unobserve(cardsRef.current);
    };
  }, [hasAnimated]);

  useEffect(() => {
    if (!hasAnimated) return;
    let topInterval: any, gradInterval: any, degreeInterval: any;
    setTopPercent(0);
    setGraduation(0);
    setDegree(0);
    topInterval = setInterval(() => {
      setTopPercent(prev => {
        if (prev < 2) return prev + 1;
        clearInterval(topInterval);
        return 2;
      });
    }, 300);
    gradInterval = setInterval(() => {
      setGraduation(prev => {
        if (prev < 98) return prev + 2;
        clearInterval(gradInterval);
        return 98;
      });
    }, 15);
    degreeInterval = setInterval(() => {
      setDegree(prev => {
        if (prev < 200) return prev + 5;
        clearInterval(degreeInterval);
        return 200;
      });
    }, 10);
    return () => {
      clearInterval(topInterval);
      clearInterval(gradInterval);
      clearInterval(degreeInterval);
    };
  }, [hasAnimated]);

  useEffect(() => {
    setTimeout(() => setFlagAnim(true), 300);
  }, []);

  useEffect(() => {
    const observer = new window.IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setFlagAnim(true);
        }
      },
      { threshold: 0.3 }
    );
    if (flagRef.current) {
      observer.observe(flagRef.current);
    }
    return () => {
      if (flagRef.current) observer.unobserve(flagRef.current);
    };
  }, []);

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
        <section style={{ backgroundColor: '#EBF7F5' }} >
          <div className="max-w-6xl mx-auto px-5">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
              <div className="py-12 text-left">
                <h6 className="text-red-600 text-xs font-bold tracking-wider mb-3">ABOUT</h6>
                <h2 className="text-5xl font-bold text-teal-800 mb-8 leading-tight text-left">
                  About<br />SRB Marine
                </h2>
                <p className="text-gray-600 text-base leading-relaxed mb-5 text-left">
                  Sem facilisis purus mauris sit amet sagittis, vehicula. Vulputate 
                  hac efficitur pharetra elementum orci dui at orci. Id ut orci, 
                  molestie lorem ipsum dolor sit amet, consectetur adipiscing elit. 
                  In cursus sapien magna ut urna. Sem facilisis purus mauris sit 
                  amet sagittis, vehicula. Vulputate hac efficitur pharetra 
                  elementum orci dui at orci. Id ut orci.
                </p>
                <p className="text-gray-600 text-base leading-relaxed mb-20 text-left">
                  Sem facilisis purus mauris sit amet sagittis, vehicula. Vulputate 
                  hac efficitur pharetra elementum orci dui at orci. Id ut orci, 
                  molestie lorem ipsum dolor sit amet, consectetur adipiscing elit. 
                  In cursus sapien magna ut urna. Sem facilisis purus mauris sit 
                  amet sagittis, vehicula. Vulputate hac efficitur pharetra 
                  elementum orci dui at orci. Id ut orci.
                </p>
              </div>
              <div ref={flagRef} className="flex gap-4">
                <style>{`
                  @keyframes flagUnroll {
                    0% { transform: scaleY(0.1); box-shadow: 0 -8px 24px 0 rgba(0,0,0,0.15); }
                    40% { transform: scaleY(1.08); box-shadow: 0 -2px 8px 0 rgba(0,0,0,0.10); }
                    60% { transform: scaleY(0.96); box-shadow: 0 -1px 4px 0 rgba(0,0,0,0.08); }
                    80% { transform: scaleY(1.02); box-shadow: 0 -1px 2px 0 rgba(0,0,0,0.04); }
                    100% { transform: scaleY(1); box-shadow: none; }
                  }
                `}</style>
                <div className={`overflow-hidden relative w-full h-[50vh] rounded-b-lg ${flagAnim ? '' : ''}`} style={{
                  transformOrigin: 'top',
                  animation: flagAnim ? 'flagUnroll 1.8s cubic-bezier(.4,2,.6,1) forwards' : undefined,
                  opacity: flagAnim ? 1 : 0
                }}>
                  <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80" alt="Random 1" className="object-cover w-full h-full" />
                  <div style={{position:'absolute',top:0,left:0,right:0,height:'16px',background:'linear-gradient(to bottom,rgba(0,0,0,0.12),rgba(0,0,0,0))',opacity:flagAnim?0:1,transition:'opacity 0.5s'}}></div>
                </div>
                <div className={`overflow-hidden relative w-full h-[60vh] rounded-b-lg ${flagAnim ? '' : ''}`} style={{
                  transformOrigin: 'top',
                  animation: flagAnim ? 'flagUnroll 1.8s cubic-bezier(.4,2,.6,1) 0.3s forwards' : undefined,
                  opacity: flagAnim ? 1 : 0
                }}>
                  <img src="https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=600&q=80" alt="Random 2" className="object-cover w-full h-full" />
                  <div style={{position:'absolute',top:0,left:0,right:0,height:'16px',background:'linear-gradient(to bottom,rgba(0,0,0,0.12),rgba(0,0,0,0))',opacity:flagAnim?0:1,transition:'opacity 0.5s'}}></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Cards Section */}
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-5">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white p-10 rounded-lg shadow-lg border-t-4 border-red-500 hover:-translate-y-3 hover:shadow-2xl transition-transform transition-shadow duration-300">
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
              
              <div className="bg-white p-10 rounded-lg shadow-lg border-t-4 border-blue-500 hover:-translate-y-3 hover:shadow-2xl transition-transform transition-shadow duration-300">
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
              
              <div className="bg-white p-10 rounded-lg shadow-lg border-t-4 border-teal-600 hover:-translate-y-3 hover:shadow-2xl transition-transform transition-shadow duration-300">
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
                <h6 className="text-red-600 text-xs font-bold tracking-wider mb-3">VALUE</h6>
                <h2 className="text-5xl font-bold text-teal-800 mb-8 leading-tight">Value & Outcomes</h2>
                <p className="text-gray-600 text-base leading-relaxed mb-5">
                  Sem facilisis purus mauris sit amet sagittis, vehicula. Vulputate hac efficitur 
                  elementum orci dui at orci. Id ut orci, molestie lorem ipsum dolor sit amet, consectetur 
                  adipiscing elit. In cursus sapien magna ut urna. Sem facilisis purus mauris sit amet 
                  sagittis, vehicula. Vulputate hac efficitur pharetra elementum orci dui at orci.
                </p>
                <div ref={cardsRef} className="grid grid-cols-3 gap-5 mb-6 ml-[-10vw]">
                  <div className="bg-teal-600 text-white p-5 text-center rounded-lg">
                    <div className="text-3xl font-bold mb-1">TOP {topPercent}%</div>
                    <div className="text-xs font-bold tracking-wide">BEST PROGRAM</div>
                  </div>
                  <div className="bg-teal-600 text-white p-5 text-center rounded-lg">
                    <div className="text-3xl font-bold mb-1">{graduation}%</div>
                    <div className="text-xs font-bold tracking-wide">GRADUATION</div>
                  </div>
                  <div className="bg-teal-600 text-white p-5 text-center rounded-lg">
                    <div className="text-3xl font-bold mb-1">{degree}+</div>
                    <div className="text-xs font-bold tracking-wide">DEGREE PROGRAM</div>
                  </div>
                </div>
                <p className="text-gray-600 text-base leading-relaxed mb-10">
                  Sem facilisis purus mauris sit amet sagittis, vehicula. Vulputate hac efficitur pharetra 
                  elementum orci dui at orci. Id ut orci, molestie lorem ipsum dolor sit amet, consectetur 
                  adipiscing elit. In cursus sapien magna ut urna. Sem facilisis purus mauris sit amet 
                  sagittis, vehicula. Vulputate hac efficitur pharetra elementum orci dui at orci.
                </p>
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


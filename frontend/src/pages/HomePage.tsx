import React, { useState } from 'react';
import Footer from '../components/HomePage/HomeFooter';
import Button from '../components/HomePage/Button';
import EditText from '../components/HomePage/EditText';

const HomePage = () => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('Select Subject');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [expandedFaq, setExpandedFaq] = useState(0);

  const handleSubjectSelect = (subject) => {
    setSelectedSubject(subject);
    setIsDropdownOpen(false);
  };

  const handleRegister = () => {
    console.log('Registration submitted:', {
      firstName,
      lastName,
      email,
      phone,
      subject: selectedSubject
    });
  };

  const programs = [
    {
      id: 1,
      title: 'Computer Engineering',
      description: 'Dive into the world of technology and innovation. Learn to design, develop, and implement cutting-edge systems and solutions.',
      image: '/images/img_mask_group.svg'
    },
    {
      id: 2,
      title: 'Civil Engineering',
      description: 'Build the future with a strong foundation. Gain the knowledge and skills to design sustainable infrastructure for tomorrow\'s world.',
      image: '/images/img_mask_group.svg'
    },
    {
      id: 3,
      title: 'Artificial Intelligence',
      description: 'Lead with confidence. Develop strategic and leadership skills to thrive in today\'s dynamic business environment.',
      image: '/images/img_mask_group.svg'
    }
  ];

  const facilities = [
    { id: '01', title: 'Advanced Laboratories', description: 'Innovative spaces for hands-on learning and cutting-edge research.' },
    { id: '02', title: 'Digital Learning Hubs', description: 'Access an extensive range of resources and quiet study spaces.' },
    { id: '03', title: 'Research Centers', description: 'Collaborate on groundbreaking research with experts in the field.' },
    { id: '04', title: 'Library', description: 'Access a wealth of knowledge with our comprehensive library resources.' },
    { id: '05', title: 'Athletic and Recreation', description: 'Stay active with world-class sports complexes and fitness centers.' },
    { id: '06', title: 'Cafeteria & Dining Areas', description: 'Enjoy healthy, delicious, and diverse meal options across campus.' }
  ];

  const whyChooseUs = [
    {
      icon: '/images/img_group_1281.svg',
      title: 'World-Class Education',
      description: 'Learn from industry leaders and experienced educators who are passionate about your success.'
    },
    {
      icon: '/images/img_vector_white_a700.svg',
      title: 'Innovative Learning Environment',
      description: 'Gain hands-on experience with the latest technology and research opportunities.'
    },
    {
      icon: '/images/img_vector_white_a700_20x20.svg',
      title: 'Global Network',
      description: 'Connect with peers and professionals from around the world, expanding your horizons and opportunities.'
    }
  ];

  const features = [
    {
      icon: '/images/img_mask_group.svg',
      title: 'Flexible Schedule',
      description: 'Study at your convenience with flexible options.'
    },
    {
      icon: '/images/img_mask_group.svg',
      title: 'Accreditation',
      description: 'Globally recognized, accredited programs.'
    },
    {
      icon: '/images/img_mask_group.svg',
      title: 'Graduation',
      description: 'Graduate with a degree that opens doors.'
    },
    {
      icon: '/images/img_mask_group.svg',
      title: 'Career Support',
      description: 'Get guidance for your career success.'
    }
  ];

  const faqs = [
    {
      question: 'How do I apply to Brighton Institute of Science?',
      answer: 'The application process is simple. Visit our admissions page for all the details and required documents.',
      isExpanded: true
    },
    {
      question: 'What are the admission requirements?',
      answer: 'Admission requirements vary by program. Please check our admissions page for specific requirements.',
      isExpanded: false
    },
    {
      question: 'What financial aid options are available?',
      answer: 'We offer various financial aid options including scholarships, grants, and student loans.',
      isExpanded: false
    },
    {
      question: 'How can I schedule a campus tour?',
      answer: 'You can schedule a campus tour by contacting our admissions office or using our online booking system.',
      isExpanded: false
    }
  ];

  return (
    <div className="w-full flex flex-col">

      {/* Hero Section */}
      <section className="w-full bg-global-4 px-4 sm:px-6 lg:px-8 py-12 lg:py-24">
        <div className="w-full max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
            <div className="flex flex-col gap-6 lg:gap-12 w-full lg:w-[58%]">
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-3">
                  <p className="text-base font-inter font-medium leading-5 text-global-3">
                    Play, learn and grow
                  </p>
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-inter font-bold leading-tight lg:leading-[75px] text-global-3">
                    Discover Your Future at Nexaroma Institute of Science
                  </h2>
                </div>
                <p className="text-base lg:text-lg font-inter font-normal leading-6 lg:leading-7 text-global-3">
                  At Brighton Institute of Science, we help students unlock their potential. With diverse programs, expert faculty, and a dynamic campus, we foster creativity and innovation. Explore, grow, and shape the future with us.
                </p>
              </div>
              <Button
                variant="primary"
                size="medium"
                className="w-auto"
                onClick={() => {}}
              >
                Known More
              </Button>
            </div>
            <div className="w-full lg:w-[42%] flex justify-center">
              <img 
                src="/images/img_mask_group.svg" 
                className="w-full max-w-[620px] h-auto" 
                alt="hero image" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Innovation Section */}
      <section className="w-full bg-global-9 px-4 sm:px-6 lg:px-8 py-12 lg:py-24">
        <div className="w-full max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
            <div className="w-full lg:w-[54%] flex justify-center lg:justify-start">
              <div className="relative">
                {/* Circular Badge */}
                <div className="absolute top-0 left-0 lg:left-[-98px] z-10 w-[180px] h-[180px] bg-global-1 rounded-full flex items-center justify-center p-4">
                  <div className="text-center">
                    <img src="/images/img_vector.svg" className="w-[40px] h-[40px] mx-auto mb-2" alt="icon" />
                    <div className="text-lg lg:text-2xl font-inter font-normal text-global-5 leading-tight">
                      <span>Our</span><br />
                      <span>Future</span><br />
                      <span>Mission</span><br />
                      <span>Your</span>
                    </div>
                  </div>
                </div>
                
                {/* Main Image */}
                <div className="bg-global-2 rounded-[20px] shadow-lg ml-0 lg:ml-20 mt-12 lg:mt-0">
                  <img 
                    src="/images/img_mask_group.svg" 
                    className="w-full max-w-[376px] h-auto rounded-[20px]" 
                    alt="innovation image" 
                  />
                </div>
                
                {/* Side Images */}
                <div className="hidden lg:flex flex-col gap-8 absolute right-[-140px] top-0">
                  <div className="bg-global-2 rounded-[20px] shadow-lg">
                    <img 
                      src="/images/img_mask_group.svg" 
                      className="w-[248px] h-[246px] rounded-[20px]" 
                      alt="side image 1" 
                    />
                  </div>
                  <div className="bg-global-2 rounded-[20px] shadow-lg">
                    <img 
                      src="/images/img_mask_group.svg" 
                      className="w-[328px] h-[288px] rounded-[20px]" 
                      alt="side image 2" 
                    />
                  </div>
                </div>
              </div>
            </div>
            
            <div className="w-full lg:w-[38%] flex flex-col gap-8 lg:gap-14">
              <div className="flex flex-col gap-8 lg:gap-10">
                <div className="flex flex-col gap-6">
                  <div className="flex flex-col gap-4">
                    <p className="text-base font-inter font-medium leading-5 text-global-1">
                      Learn More About Brighton Institute of Science
                    </p>
                    <h3 className="text-3xl lg:text-4xl xl:text-5xl font-inter font-semibold leading-tight lg:leading-[66px] text-global-3">
                      Inspiring Innovation, Empowering Success
                    </h3>
                  </div>
                  <p className="text-base lg:text-lg font-inter font-normal leading-6 lg:leading-7 text-global-3">
                    At Brighton Institute of Science, we are committed to shaping the leaders of tomorrow. Through cutting-edge research, a diverse academic environment, and a focus on hands-on learning, we strive to empower our students to thrive in a dynamic world. With expert faculty and a vibrant community, we are here to help you achieve your dreams.
                  </p>
                </div>
                <Button
                  variant="primary"
                  size="medium"
                  className="w-auto"
                  onClick={() => {}}
                >
                  Explore More
                </Button>
              </div>
              {/* Statistics */}
              <div className="flex flex-col sm:flex-row lg:flex-row gap-6 lg:gap-8">
                <div className="flex flex-col gap-1">
                  <span className="text-2xl lg:text-4xl font-inter font-bold leading-tight text-global-6">
                    480k
                  </span>
                  <span className="text-base font-inter font-normal leading-5 text-global-2">
                    Students
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-2xl lg:text-4xl font-inter font-bold leading-tight text-global-6">
                    250+
                  </span>
                  <span className="text-base font-inter font-normal leading-5 text-global-2">
                    Expert Educators
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-2xl lg:text-4xl font-inter font-bold leading-tight text-global-6">
                    380k
                  </span>
                  <span className="text-base font-inter font-normal leading-5 text-global-2">
                    Research Projects
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="w-full bg-global-8 px-4 sm:px-6 lg:px-8 py-12 lg:py-24">
        <div className="w-full max-w-7xl mx-auto">
          <div className="flex flex-col gap-12 lg:gap-16">
            <div className="flex flex-col gap-4 text-center">
              <h3 className="text-3xl lg:text-4xl xl:text-5xl font-inter font-semibold leading-tight text-global-2">
                Explore Our Programs
              </h3>
              <p className="text-base font-inter font-normal leading-6 text-global-2 max-w-4xl mx-auto">
                <span>At </span>
                <span>Brighton Institute of Science, we offer a wide range of programs designed to equip you with the skills needed to excel in your chosen field.</span>
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
              {programs.map((program) => (
                <div 
                  key={program.id}
                  className="flex flex-col gap-6 bg-global-6 border border-global-9 rounded-[20px] p-8 lg:p-12"
                >
                  <div className="flex flex-col gap-6 lg:gap-7 items-center">
                    <div className="bg-global-2 rounded-lg">
                      <img 
                        src={program.image} 
                        className="w-[118px] h-[112px]" 
                        alt={program.title} 
                      />
                    </div>
                    <div className="flex flex-col gap-2 text-center">
                      <h4 className="text-xl font-inter font-semibold leading-6 text-global-3">
                        {program.title}
                      </h4>
                      <p className="text-base font-inter font-normal leading-6 text-global-3">
                        {program.description}
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="primary"
                    size="small"
                    className="w-auto mx-auto"
                    onClick={() => {
                      // You can add navigation or modal logic here if needed
                      console.log(`Explore More clicked for program: ${program.title}`);
                    }}
                  >
                    Explore More
                  </Button>
                </div>
              ))}
            </div>
            
            {/* Pagination */}
            <div className="flex justify-center items-center gap-4">
              <div className="w-[22px] h-[22px] bg-global-1 rounded-[10px]">
                <img src="/images/img_frame_2446.svg" className="w-full h-full" alt="pagination" />
              </div>
              <div className="w-[22px] h-[22px] bg-global-3 rounded-[10px] p-[2px]">
                <div className="w-[18px] h-[18px] bg-global-10 rounded-[8px]"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Facilities Section */}
      <section className="w-full bg-global-9 px-4 sm:px-6 lg:px-8 py-12 lg:py-24">
        <div className="w-full max-w-7xl mx-auto">
          <div className="flex flex-col gap-12 lg:gap-16">
            <div className="flex flex-col gap-4 lg:gap-5 text-center">
              <p className="text-base font-inter font-medium leading-5 text-global-1">
                Facilities
              </p>
              <h3 className="text-3xl lg:text-4xl xl:text-5xl font-inter font-semibold leading-tight text-global-3">
                State of the Art Facilities
              </h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {facilities.map((facility, index) => (
                <div 
                  key={facility.id}
                  className="flex justify-between items-start bg-global-5 rounded-[10px] p-6 lg:p-8"
                >
                  <div className="flex flex-col gap-3 lg:gap-4 flex-1">
                    <h4 className="text-xl font-inter font-semibold leading-6 text-global-3">
                      {facility.title}
                    </h4>
                    <p className="text-base font-inter font-normal leading-6 text-global-3">
                      {facility.description}
                    </p>
                  </div>
                  <span className="text-2xl font-inter font-bold leading-7 text-global-1 ml-4">
                    {facility.id}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="w-full bg-global-5 px-4 sm:px-6 lg:px-8 py-12 lg:py-24">
        <div className="w-full max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
            <div className="w-full lg:w-[56%] flex flex-col gap-8 lg:gap-10">
              <div className="flex flex-col gap-6">
                <h3 className="text-3xl lg:text-4xl xl:text-5xl font-inter font-semibold leading-tight text-global-1">
                  Why Choose Us?
                </h3>
                <p className="text-base lg:text-lg font-inter font-normal leading-6 lg:leading-7 text-global-3">
                  At Brighton Institute of Science, we believe in providing an exceptional learning experience. With our expert faculty, innovative programs, and vibrant campus life, we are dedicated to helping you achieve your academic and career goals. Whether you are looking to advance in your field or explore new opportunities, we are here to support your journey every step of the way.
                </p>
              </div>
              <div className="flex justify-center lg:justify-start">
                <Button
                  variant="primary"
                  size="medium"
                  className="w-auto"
                  onClick={() => { /* TODO: Add explore more action */ }}
                >
                  Explore More
                </Button>
              </div>
            </div>
            
            <div className="w-full lg:w-[44%] flex flex-col gap-8 lg:gap-10">
              {whyChooseUs.map((item, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0 w-[60px] h-[60px] bg-global-1 rounded-full flex items-center justify-center">
                    <img src={item.icon} className="w-[20px] h-[20px]" alt="icon" />
                  </div>
                  <div className="flex flex-col gap-3 lg:gap-4">
                    <h4 className="text-xl lg:text-2xl font-inter font-semibold leading-6 lg:leading-7 text-global-1">
                      {item.title}
                    </h4>
                    <p className="text-base font-inter font-normal leading-6 text-global-3">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Video Tour Section */}
      <section 
        className="w-full bg-global-2 px-4 sm:px-6 lg:px-8 py-16 lg:py-32"
        style={{ backgroundImage: 'url(/images/img_mask_group.svg)' }}
      >
        <div className="w-full max-w-7xl mx-auto">
          <div className="flex flex-col gap-12 lg:gap-16 items-center text-center">
            <div className="flex flex-col gap-6">
              <h3 className="text-3xl lg:text-4xl xl:text-5xl font-inter font-bold leading-tight capitalize text-global-5">
                Video Tour in campus
              </h3>
              <p className="text-lg lg:text-xl font-inter font-semibold leading-6 lg:leading-7 text-global-5 max-w-4xl">
                Experience life at Brighton Institute of Science from wherever you are. Explore our state-of-the-art facilities, vibrant campus culture, and stunning landscapes through this virtual tour. Get a glimpse of the opportunities that await you!
              </p>
            </div>
            <button className="w-[94px] h-[94px] flex items-center justify-center hover:opacity-80 transition-opacity">
              <img src="/images/img_vector_white_a700_94x94.svg" className="w-full h-full" alt="play button" />
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full bg-global-5 px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="w-full max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-28">
            {features.map((feature, index) => (
              <div key={index} className="flex flex-col gap-5 items-center lg:items-start">
                <div className="bg-global-2 rounded-lg">
                  <img 
                    src={feature.icon} 
                    className="w-[64px] h-[58px]" 
                    alt={feature.title} 
                  />
                </div>
                <div className="flex flex-col gap-3 lg:gap-4 text-center lg:text-left">
                  <h4 className="text-xl font-inter font-semibold leading-6 text-global-3">
                    {feature.title}
                  </h4>
                  <p className="text-base font-inter font-normal leading-6 text-global-3">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Registration Section */}
      <section className="w-full bg-global-9 px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="w-full max-w-7xl mx-auto">
          <div className="relative">
            <img 
              src="/images/img_quotation_1.png" 
              className="w-[110px] h-[110px] absolute top-0 left-8 lg:left-12 z-10" 
              alt="quotation" 
            />
            <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12 mt-12">
              <div className="w-full lg:w-[50%] relative">
                <div 
                  className="bg-global-2 rounded-[20px] w-full h-[400px] lg:h-[646px]"
                  style={{ backgroundImage: 'url(/images/img_frame_2418.svg)' }}
                >
                  <img 
                    src="/images/img_mask_group.svg" 
                    className="w-full h-full object-cover rounded-[20px]" 
                    alt="registration background" 
                  />
                </div>
              </div>
              
              <div className="w-full lg:w-[42%] flex flex-col gap-8">
                <div className="flex flex-col gap-4">
                  <h3 className="text-2xl lg:text-3xl xl:text-4xl font-inter font-semibold leading-tight lg:leading-[66px] capitalize text-global-4">
                    Get Started on Your Journey with Nexaroma
                  </h3>
                  <p className="text-base font-inter font-normal leading-6 lg:leading-7 text-global-3">
                    Ready to take the next step? Join a program, attend an event, or learn more about us. Fill out the form, and we will get in touch.
                  </p>
                </div>
                
                <div className="flex flex-col gap-12">
                  <div className="flex flex-col gap-4 lg:gap-5">
                    <div className="flex flex-col sm:flex-row gap-4 lg:gap-5">
                      <EditText
                        placeholder="First name"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        className="flex-1"
                      />
                      <EditText
                        placeholder="Last name"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        className="flex-1"
                      />
                    </div>
                    <EditText
                      placeholder="Email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                    <div className="relative">
                      <button
                        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                        className="w-full flex justify-between items-center bg-global-9 border border-solid border-global-1 rounded px-6 py-4 text-sm font-inter font-normal leading-5 text-global-1"
                      >
                        <span>{selectedSubject}</span>
                        <img src="/images/img_vector_teal_800.svg" className="w-[8px] h-[16px]" alt="dropdown" />
                      </button>
                      {isDropdownOpen && (
                        <div className="absolute top-full left-0 right-0 bg-global-9 border border-solid border-global-1 rounded mt-1 z-20">
                          {['Computer Science', 'Civil Engineering', 'Artificial Intelligence', 'Business Administration'].map((subject) => (
                            <button
                              key={subject}
                              onClick={() => handleSubjectSelect(subject)}
                              className="w-full text-left px-6 py-3 text-sm font-inter font-normal text-global-1 hover:bg-global-4 transition-colors"
                            >
                              {subject}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                    <EditText
                      placeholder="Phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                  <Button 
                    variant="primary" 
                    size="medium" 
                    className="w-auto"
                    onClick={handleRegister}
                  >
                    Register Now
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="w-full bg-global-9 px-4 sm:px-6 lg:px-8 py-12 lg:py-24">
        <div className="w-full max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-start gap-8 lg:gap-12">
            <div className="w-full lg:w-[52%] flex flex-col gap-12 lg:gap-16">
              <div className="flex flex-col gap-8 lg:gap-10">
                <div className="flex flex-col gap-4 lg:gap-5">
                  <div className="flex items-center">
                    <button className="text-base font-inter font-medium leading-5 text-global-1">
                      FAQS
                    </button>
                  </div>
                  <h3 className="text-3xl lg:text-4xl xl:text-5xl font-inter font-semibold leading-tight lg:leading-[66px] text-global-2">
                    Got questions? <br />We have got answers
                  </h3>
                </div>
                
                <div className="flex flex-col gap-6">
                  <div className="flex flex-col gap-2 lg:gap-3">
                    {faqs.map((faq, index) => (
                      <div key={index} className="flex flex-col gap-2">
                        <button
                          onClick={() => setExpandedFaq(expandedFaq === index ? -1 : index)}
                          className="flex items-center gap-4 text-left"
                        >
                          <img 
                            src={expandedFaq === index ? "/images/img_group.svg" : "/images/img_group_teal_800.svg"} 
                            className="w-[22px] h-[22px] flex-shrink-0" 
                            alt="faq icon" 
                          />
                          <span className="text-base font-inter font-normal leading-5 text-global-3">
                            {faq.question}
                          </span>
                        </button>
                        {expandedFaq === index && (
                          <div className="ml-10">
                            <p className="text-base font-inter font-normal leading-7 text-global-3">
                              {faq.answer}
                            </p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <Button
                variant="primary"
                size="medium"
                className="w-auto"
                onClick={() => {
                  // You can replace this with your actual contact logic
                  window.location.href = "#contact";
                }}
              >
                Contact Us
              </Button>
            </div>
            <div className="w-full lg:w-[48%] bg-global-2 rounded-[20px] shadow-lg">
              <iframe
                title="Map"
                src="https://www.openstreetmap.org/export/embed.html?bbox=-74.0059,40.7128,-73.9352,40.7589&layer=mapnik"
                className="w-full h-[400px] lg:h-[708px] border-0 rounded-[20px]"
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default HomePage;
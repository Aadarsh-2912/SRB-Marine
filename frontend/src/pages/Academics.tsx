import React from 'react';

const Academics: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-5 py-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Academics</h1>
        <div className="bg-white rounded-lg shadow-md p-8">
          <p className="text-lg text-gray-700 mb-6">
            Welcome to SRB Marine's Academic Programs. We offer comprehensive marine education and training programs designed to prepare students for successful careers in the maritime industry.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-teal-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-teal-800 mb-3">Marine Engineering</h3>
              <p className="text-gray-600">Advanced programs in marine engineering and naval architecture.</p>
            </div>
            <div className="bg-teal-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-teal-800 mb-3">Maritime Operations</h3>
              <p className="text-gray-600">Comprehensive training in maritime operations and management.</p>
            </div>
            <div className="bg-teal-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-teal-800 mb-3">Safety & Compliance</h3>
              <p className="text-gray-600">Specialized courses in maritime safety and regulatory compliance.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Academics; 
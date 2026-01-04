import React from "react";
import { Link } from "react-router-dom";

const PracticeTests = () => {
  const testCategories = [
    {
      id: 1,
      title: "Lok Sewa Tests",
      tests: [
        {
          name: "Nayab Subba Mock Test",
          questions: 200,
          duration: "3 hours",
          free: true,
        },
        {
          name: "Kharidar Practice Test",
          questions: 150,
          duration: "2.5 hours",
          free: true,
        },
        {
          name: "Section Officer Test",
          questions: 250,
          duration: "4 hours",
          free: false,
        },
        {
          name: "Lok Sewa Model Test 1",
          questions: 100,
          duration: "2 hours",
          free: true,
        },
        {
          name: "Lok Sewa Model Test 2",
          questions: 100,
          duration: "2 hours",
          free: true,
        },
        {
          name: "Computer & GK Test",
          questions: 150,
          duration: "2.5 hours",
          free: false,
        },
      ],
    },
    {
      id: 2,
      title: "Entrance Exams",
      tests: [
        {
          name: "CMAT Practice Test",
          questions: 100,
          duration: "2 hours",
          free: true,
        },
        {
          name: "BBA Entrance Test",
          questions: 75,
          duration: "1.5 hours",
          free: true,
        },
        {
          name: "CEE Medical Test",
          questions: 200,
          duration: "3 hours",
          free: false,
        },
        {
          name: "IOE Engineering Test",
          questions: 140,
          duration: "3 hours",
          free: false,
        },
        {
          name: "+2 Entrance Practice",
          questions: 100,
          duration: "2 hours",
          free: true,
        },
      ],
    },
    {
      id: 3,
      title: "Banking Exams",
      tests: [
        {
          name: "NRB Preliminary Test",
          questions: 100,
          duration: "1 hour",
          free: true,
        },
        {
          name: "RBB Mock Test",
          questions: 125,
          duration: "1.5 hours",
          free: false,
        },
        {
          name: "Agriculture Bank Test",
          questions: 100,
          duration: "1 hour",
          free: true,
        },
      ],
    },
    {
      id: 4,
      title: "Language Tests",
      tests: [
        {
          name: "IELTS Practice Test",
          questions: 80,
          duration: "2.5 hours",
          free: true,
        },
        {
          name: "English Grammar Test",
          questions: 50,
          duration: "1 hour",
          free: true,
        },
        {
          name: "Japanese N5 Test",
          questions: 60,
          duration: "1.5 hours",
          free: false,
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-700 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Practice Tests & Mock Exams
          </h1>
          <p className="text-xl mb-8">
            Test your knowledge with our extensive collection of practice tests
            and mock exams
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <span className="bg-white/20 px-4 py-2 rounded-full">
              Lok Sewa Tests
            </span>
            <span className="bg-white/20 px-4 py-2 rounded-full">
              Entrance Exams
            </span>
            <span className="bg-white/20 px-4 py-2 rounded-full">
              Banking Tests
            </span>
            <span className="bg-white/20 px-4 py-2 rounded-full">
              Language Tests
            </span>
            <span className="bg-white/20 px-4 py-2 rounded-full">
              IT Certification
            </span>
          </div>
        </div>
      </div>

      {/* Free Tests Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">🎁 Free Trial Tests</h2>
          <p className="text-gray-600">
            Try these tests for free before purchasing
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testCategories.map((category) => (
            <div
              key={category.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden"
            >
              <div className="bg-blue-600 text-white p-6">
                <h3 className="text-2xl font-bold">{category.title}</h3>
                <p className="opacity-90">
                  {category.tests.length} tests available
                </p>
              </div>
              <div className="p-6">
                {category.tests.map((test, index) => (
                  <div
                    key={index}
                    className={`mb-4 p-4 rounded-lg ${
                      test.free
                        ? "bg-green-50 border border-green-200"
                        : "bg-gray-50"
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-bold text-lg">{test.name}</h4>
                        <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                          <span>📊 {test.questions} questions</span>
                          <span>⏱️ {test.duration}</span>
                        </div>
                      </div>
                      <div>
                        {test.free ? (
                          <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-bold">
                            FREE
                          </span>
                        ) : (
                          <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-bold">
                            PREMIUM
                          </span>
                        )}
                      </div>
                    </div>
                    <button
                      className={`w-full mt-3 py-2 rounded-lg font-bold ${
                        test.free
                          ? "bg-green-600 hover:bg-green-700"
                          : "bg-blue-600 hover:bg-blue-700"
                      } text-white`}
                    >
                      {test.free ? "Start Free Test" : "Purchase Test"}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Features */}
      <div className="bg-white py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Why Our Practice Tests?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📊</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Detailed Analytics</h3>
              <p className="text-gray-600">
                Get detailed performance analysis and improvement suggestions
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🔄</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Real Exam Pattern</h3>
              <p className="text-gray-600">
                Tests designed exactly like actual exams with same time limits
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📱</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Mobile Friendly</h3>
              <p className="text-gray-600">
                Take tests anytime, anywhere on your mobile device
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PracticeTests;

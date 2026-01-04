import React from "react";
import {
  PlayCircle,
  ArrowRight,
  CheckCircle,
  Award,
  Users,
  BookOpen,
} from "lucide-react";

const HeroSection = () => {
  return (
    <div className="relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 opacity-90" />

      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full opacity-10 blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-400 rounded-full opacity-10 blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-white animate-fade-in">
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full mb-6">
              <Award className="h-5 w-5 mr-2" />
              <span className="font-semibold">
                Nepal's #1 Online Learning Platform
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Prepare for Your Dream
              <span className="text-yellow-300"> Career</span>
              with Expert Guidance
            </h1>

            {/* Subtitle */}
            <p className="text-xl opacity-90 mb-8 leading-relaxed">
              Lok Sewa, Entrance Exams, Management, IT Courses & More. Learn
              from Nepal's best instructors with live classes, recorded videos,
              and personalized mentorship.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <button className="group px-8 py-4 bg-white text-blue-700 font-bold rounded-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 flex items-center justify-center">
                Explore All Courses
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 hover:border-white transition-all duration-300 flex items-center justify-center">
                <PlayCircle className="mr-2" />
                Watch Demo
              </button>
            </div>

            {/* Quick Stats */}
            <div className="flex flex-wrap gap-6">
              <div className="flex items-center">
                <Users className="h-6 w-6 text-yellow-300 mr-2" />
                <div>
                  <div className="text-2xl font-bold">50,000+</div>
                  <div className="text-sm opacity-80">Successful Students</div>
                </div>
              </div>
              <div className="flex items-center">
                <Award className="h-6 w-6 text-yellow-300 mr-2" />
                <div>
                  <div className="text-2xl font-bold">95%</div>
                  <div className="text-sm opacity-80">Success Rate</div>
                </div>
              </div>
              <div className="flex items-center">
                <BookOpen className="h-6 w-6 text-yellow-300 mr-2" />
                <div>
                  <div className="text-2xl font-bold">200+</div>
                  <div className="text-sm opacity-80">Expert Teachers</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content - Video Preview */}
          <div className="relative">
            <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden transform hover:scale-[1.02] transition-transform duration-300">
              <div className="aspect-video bg-gradient-to-br from-blue-500 to-purple-500 relative">
                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <button className="h-20 w-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                    <PlayCircle className="h-12 w-12 text-white" />
                  </button>
                </div>

                {/* Video Stats */}
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center">
                  <div className="bg-black/50 text-white px-3 py-1 rounded-lg text-sm">
                    Live Class Demo
                  </div>
                  <div className="bg-red-600 text-white px-3 py-1 rounded-lg text-sm animate-pulse">
                    🔴 LIVE NOW
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Live Lok Sewa Preparation Class
                </h3>
                <p className="text-gray-600 mb-4">
                  Join 245+ students learning with expert faculty
                </p>

                <div className="flex items-center space-x-4">
                  <div className="flex items-center">
                    <div className="h-10 w-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                      RK
                    </div>
                    <div className="ml-3">
                      <div className="font-medium">Ram Krishna</div>
                      <div className="text-sm text-gray-500">
                        Lok Sewa Expert
                      </div>
                    </div>
                  </div>

                  <button className="ml-auto px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg">
                    Join Now
                  </button>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 h-16 w-16 bg-yellow-400 rounded-xl rotate-12 opacity-20" />
            <div className="absolute -bottom-4 -left-4 h-20 w-20 bg-pink-400 rounded-full opacity-20" />
          </div>
        </div>
      </div>

      {/* Wave Divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 320"
          className="w-full"
        >
          <path
            fill="#ffffff"
            fillOpacity="1"
            d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,112C672,96,768,96,864,112C960,128,1056,160,1152,160C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          ></path>
        </svg>
      </div>
    </div>
  );
};

export default HeroSection;

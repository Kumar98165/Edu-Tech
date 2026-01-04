import React from "react";
import { Link } from "react-router-dom";

// Import section components
import HeroSection from "./Home/HeroSection";
import CoursesSection from "./Home/CoursesSection";
import LiveClassesSection from "./Home/LiveClassesSection";
import PracticeTestsSection from "./Home/PracticeTestsSection";
import AITutorSection from "./Home/AITutorSection";
import PricingSection from "./Home/PricingSection";
import Testimonials from "./Home/Testimonials";

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <HeroSection />

      {/* Courses Section */}
      <CoursesSection />

      {/* Live Classes Section */}
      <LiveClassesSection />

      {/* Practice Tests Section */}
      <PracticeTestsSection />

      {/* AI Tutor Section */}
      <AITutorSection />

      {/* Pricing Preview Section */}
      <PricingSection />

      {/* Testimonials */}
      <Testimonials />

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-700">
        <div className="container mx-auto px-4 text-center text-white">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Start Your Learning Journey?
          </h2>
          <p className="text-xl mb-8">
            Join 50,000+ students who have transformed their careers with us
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="bg-white text-blue-700 font-bold py-4 px-8 rounded-lg text-lg hover:bg-gray-100 transition"
            >
              Start Free Trial
            </Link>
            <Link
              to="/courses"
              className="bg-transparent border-2 border-white text-white py-4 px-8 rounded-lg text-lg hover:bg-white hover:text-blue-700 transition"
            >
              Browse All Courses
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

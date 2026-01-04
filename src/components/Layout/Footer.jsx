import React from "react";
import { Link } from "react-router-dom";
import {
  BookOpen,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Youtube,
  Mail,
  Phone,
  MapPin,
  MessageSquare,
  Send,
  Award,
  Users,
  Star,
} from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      {/* Enquiry Form Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-700 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">
                Need Help Choosing the Right Course?
              </h2>
              <p className="text-blue-100 text-lg mb-8">
                Get free career counseling from our experts. We'll help you
                choose the perfect course based on your goals and background.
              </p>

              <div className="space-y-6">
                <div className="flex items-center">
                  <Award className="h-6 w-6 text-yellow-300 mr-4" />
                  <div>
                    <div className="font-bold">95% Success Rate</div>
                    <div className="text-blue-200 text-sm">
                      Proven track record
                    </div>
                  </div>
                </div>
                <div className="flex items-center">
                  <Users className="h-6 w-6 text-yellow-300 mr-4" />
                  <div>
                    <div className="font-bold">50,000+ Students</div>
                    <div className="text-blue-200 text-sm">
                      Successfully guided
                    </div>
                  </div>
                </div>
                <div className="flex items-center">
                  <Star className="h-6 w-6 text-yellow-300 mr-4" />
                  <div>
                    <div className="font-bold">24/7 Support</div>
                    <div className="text-blue-200 text-sm">
                      Always available
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="bg-white/5 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-white mb-2">
                  Need help choosing a course?
                </h3>
                <p className="text-blue-100 mb-4">
                  Visit the homepage enquiry form to get free career guidance.
                </p>
                <a
                  href="/"
                  className="inline-block px-6 py-3 bg-white text-blue-700 rounded-lg font-medium"
                >
                  Go to Enquiry
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
          {/* Logo & Description */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="h-12 w-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                <BookOpen className="h-8 w-8" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">EduNepal</h2>
                <p className="text-gray-400">
                  Nepal's Premier Online Learning Platform
                </p>
              </div>
            </div>
            <p className="text-gray-400 mb-6">
              Transforming education through expert guidance, live classes, and
              comprehensive preparation for all competitive exams.
            </p>
            <div className="flex space-x-4">
              {[Facebook, Twitter, Linkedin, Instagram, Youtube].map(
                (Icon, index) => (
                  <a
                    key={index}
                    href="#"
                    className="h-10 w-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gray-700 transition-colors"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                )
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {[
                "Home",
                "Courses",
                "Teachers",
                "Success Stories",
                "Contact",
              ].map((link) => (
                <li key={link}>
                  <Link
                    to={`/${link.toLowerCase()}`}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Popular Courses</h3>
            <ul className="space-y-3">
              {[
                "Lok Sewa Preparation",
                "MBA Entrance",
                "MBBS Entrance",
                "IOE Preparation",
                "Banking Exams",
                "IT Courses",
              ].map((course) => (
                <li key={course}>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {course}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact Info</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <Phone className="h-5 w-5 text-blue-400 flex-shrink-0 mt-1" />
                <div>
                  <div className="font-medium">Call Us</div>
                  <div className="text-gray-400">+977 9800000000</div>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="h-5 w-5 text-blue-400 flex-shrink-0 mt-1" />
                <div>
                  <div className="font-medium">Email Us</div>
                  <div className="text-gray-400">info@edunepal.com</div>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-blue-400 flex-shrink-0 mt-1" />
                <div>
                  <div className="font-medium">Visit Us</div>
                  <div className="text-gray-400">Kathmandu, Nepal</div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © {currentYear} EduNepal. All Rights Reserved.
            </div>
            <div className="flex flex-wrap gap-6 text-sm text-gray-400">
              <Link to="/privacy" className="hover:text-white">
                Privacy Policy
              </Link>
              <Link to="/terms" className="hover:text-white">
                Terms of Service
              </Link>
              <Link to="/refund" className="hover:text-white">
                Refund Policy
              </Link>
              <Link to="/cookies" className="hover:text-white">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

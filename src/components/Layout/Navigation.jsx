import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../Auth/AuthProvider";

const Navigation = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="fixed w-full bg-white shadow-md z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl">E</span>
            </div>
            <span className="text-2xl font-bold text-blue-700">EduNepal</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className="text-gray-700 hover:text-blue-600 font-medium"
            >
              Home
            </Link>
            <Link
              to="/courses"
              className="text-gray-700 hover:text-blue-600 font-medium"
            >
              Courses
            </Link>
            <Link
              to="/live-classes"
              className="text-gray-700 hover:text-blue-600 font-medium"
            >
              Live Classes
            </Link>
            <Link
              to="/practice-tests"
              className="text-gray-700 hover:text-blue-600 font-medium"
            >
              Practice Tests
            </Link>
            <Link
              to="/ai-tutor"
              className="text-gray-700 hover:text-blue-600 font-medium"
            >
              AI Tutor
            </Link>
            <Link
              to="/pricing"
              className="text-gray-700 hover:text-blue-600 font-medium"
            >
              Pricing
            </Link>

            {user ? (
              <div className="flex items-center space-x-4">
                <Link
                  to={`/${user.role}-dashboard`}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                  Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="text-red-600 hover:text-red-800"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link to="/login" className="text-gray-700 hover:text-blue-600">
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                  Register
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4">
            <div className="flex flex-col space-y-4">
              <Link to="/" className="text-gray-700 hover:text-blue-600 py-2">
                Home
              </Link>
              <Link
                to="/courses"
                className="text-gray-700 hover:text-blue-600 py-2"
              >
                Courses
              </Link>
              <Link
                to="/live-classes"
                className="text-gray-700 hover:text-blue-600 py-2"
              >
                Live Classes
              </Link>
              <Link
                to="/practice-tests"
                className="text-gray-700 hover:text-blue-600 py-2"
              >
                Practice Tests
              </Link>
              <Link
                to="/ai-tutor"
                className="text-gray-700 hover:text-blue-600 py-2"
              >
                AI Tutor
              </Link>
              <Link
                to="/pricing"
                className="text-gray-700 hover:text-blue-600 py-2"
              >
                Pricing
              </Link>

              {user ? (
                <>
                  <Link
                    to={`/${user.role}-dashboard`}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg text-center"
                  >
                    Dashboard
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="text-red-600 hover:text-red-800 text-center py-2"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="text-gray-700 hover:text-blue-600 py-2"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg text-center"
                  >
                    Register
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;

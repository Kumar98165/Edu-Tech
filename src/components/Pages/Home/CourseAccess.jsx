import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../Auth/AuthProvider";

const CourseAccess = () => {
  const { user } = useAuth();

  // Course data
  const allCourses = [
    { id: 1, name: "Lok Sewa Preparation", price: "₹15,000", locked: !user },
    { id: 2, name: "Entrance Exam Course", price: "₹12,000", locked: !user },
    { id: 3, name: "IT Certification", price: "₹25,000", locked: !user },
    { id: 4, name: "Language Course", price: "₹8,000", locked: !user },
    { id: 5, name: "Banking Preparation", price: "₹10,000", locked: !user },
    { id: 6, name: "AI Interview Practice", price: "₹5,000", locked: !user },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-center mb-8">
          🔐 Course Access
        </h1>

        {!user ? (
          <div className="max-w-2xl mx-auto text-center">
            <div className="bg-yellow-50 p-8 rounded-2xl mb-8">
              <div className="text-5xl mb-4">🔒</div>
              <h2 className="text-2xl font-bold mb-4">Courses Locked</h2>
              <p className="text-gray-600 mb-6">
                Please login or register to access our courses. Some features
                require specific user roles.
              </p>
              <div className="flex gap-4 justify-center">
                <Link
                  to="/login"
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg font-bold"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-green-600 text-white px-6 py-3 rounded-lg font-bold"
                >
                  Register
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto">
            <div className="bg-green-50 p-6 rounded-2xl mb-8">
              <div className="flex items-center gap-4">
                <div className="text-3xl">🎉</div>
                <div>
                  <h3 className="font-bold text-lg">
                    Welcome, {user.username}!
                  </h3>
                  <p>You have access to all courses as a {user.role}.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {allCourses.map((course) => (
            <div
              key={course.id}
              className={`p-6 rounded-2xl shadow-lg ${
                course.locked
                  ? "bg-gray-100 border-2 border-gray-300"
                  : "bg-white border-2 border-blue-200"
              }`}
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-bold text-lg">{course.name}</h3>
                {course.locked ? (
                  <span className="bg-gray-300 text-gray-600 px-3 py-1 rounded-full text-sm">
                    🔒 Locked
                  </span>
                ) : (
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                    ✓ Unlocked
                  </span>
                )}
              </div>

              <div className="mb-6">
                <span className="text-2xl font-bold">{course.price}</span>
              </div>

              <button
                className={`w-full py-3 rounded-lg font-bold ${
                  course.locked
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-700 text-white"
                }`}
                disabled={course.locked}
              >
                {course.locked ? "Login to Access" : "Access Course"}
              </button>

              {course.locked && (
                <p className="text-sm text-gray-500 mt-3 text-center">
                  Requires user login
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Role-Based Access Info */}
        <div className="mt-12 bg-blue-50 p-6 rounded-2xl">
          <h3 className="font-bold text-lg mb-4">👥 Role-Based Access:</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-white rounded-lg">
              <div className="font-bold mb-2">👨‍🎓 Student</div>
              <ul className="text-sm space-y-1">
                <li>• Access all courses</li>
                <li>• Practice tests</li>
                <li>• AI Interview practice</li>
              </ul>
            </div>
            <div className="p-4 bg-white rounded-lg">
              <div className="font-bold mb-2">👨‍🏫 Teacher</div>
              <ul className="text-sm space-y-1">
                <li>• Create courses</li>
                <li>• Manage students</li>
                <li>• Upload materials</li>
              </ul>
            </div>
            <div className="p-4 bg-white rounded-lg">
              <div className="font-bold mb-2">👑 Admin</div>
              <ul className="text-sm space-y-1">
                <li>• Full system access</li>
                <li>• Manage all users</li>
                <li>• Analytics & Reports</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseAccess;

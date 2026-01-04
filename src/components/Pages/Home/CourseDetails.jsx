import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, PlayCircle, Clock, Users, Star, BookOpen, Calendar, Globe, Award } from "lucide-react";

const CourseDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // This would typically come from an API or context
  const courseData = {
    1: {
      title: "Full Stack Web Development",
      instructor: "John Doe",
      rating: 4.8,
      students: 1250,
      duration: "12 weeks",
      price: "₹4,999",
      originalPrice: "₹9,999",
      category: "web-dev",
      image: "💻",
      featured: true,
      description: "Master full-stack web development with modern technologies including React, Node.js, Express, and MongoDB. Build real-world applications from scratch.",
      syllabus: [
        "HTML5, CSS3, and JavaScript Fundamentals",
        "React.js and Component Architecture",
        "Node.js and Express.js Backend Development",
        "MongoDB and Database Design",
        "RESTful APIs and Authentication",
        "Deployment and DevOps Basics"
      ],
      instructorBio: "John is a senior full-stack developer with 10+ years of experience. He has worked with Fortune 500 companies and startups alike.",
      level: "Beginner to Advanced",
      language: "English",
      certificate: true,
      videoCount: 85,
      assignments: 12,
      projects: 4
    },
    // Add similar data for other course IDs
  };

  const course = courseData[id] || courseData[1]; // Default to first course if not found

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Course not found</h2>
          <button 
            onClick={() => navigate(-1)}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Back Button */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back to Courses
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between">
            <div className="lg:w-2/3">
              <span className="px-3 py-1 bg-white/20 rounded-full text-sm mb-4 inline-block">
                {course.category.replace("-", " ")}
              </span>
              <h1 className="text-4xl font-bold mb-4">{course.title}</h1>
              <p className="text-xl opacity-90 mb-6">{course.description}</p>
              
              <div className="flex flex-wrap items-center gap-6 mb-6">
                <div className="flex items-center">
                  <Users className="h-5 w-5 mr-2" />
                  <span>{course.students.toLocaleString()} students</span>
                </div>
                <div className="flex items-center">
                  <Star className="h-5 w-5 mr-2 text-yellow-400 fill-current" />
                  <span>{course.rating} rating</span>
                </div>
                <div className="flex items-center">
                  <Clock className="h-5 w-5 mr-2" />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center">
                  <PlayCircle className="h-5 w-5 mr-2" />
                  <span>{course.videoCount} videos</span>
                </div>
              </div>
              
              <div className="flex items-center">
                <img
                  src={`https://ui-avatars.com/api/?name=${course.instructor}&background=random`}
                  alt={course.instructor}
                  className="h-12 w-12 rounded-full mr-4"
                />
                <div>
                  <p className="font-semibold">Created by {course.instructor}</p>
                  <p className="text-sm opacity-80">{course.instructorBio}</p>
                </div>
              </div>
            </div>
            
            <div className="lg:w-1/3 mt-8 lg:mt-0 lg:ml-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <div className="text-6xl text-center mb-4">{course.image}</div>
                
                <div className="flex items-center mb-4">
                  <span className="text-3xl font-bold">{course.price}</span>
                  <span className="text-lg line-through ml-2 opacity-80">{course.originalPrice}</span>
                  <span className="ml-auto px-2 py-1 bg-green-500 text-xs rounded">50% OFF</span>
                </div>
                
                <button className="w-full py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 mb-4 flex items-center justify-center">
                  <BookOpen className="h-5 w-5 mr-2" />
                  Enroll Now
                </button>
                
                <div className="space-y-3">
                  <div className="flex items-center text-sm">
                    <Globe className="h-4 w-4 mr-2" />
                    <span>Language: {course.language}</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <Award className="h-4 w-4 mr-2" />
                    <span>Certificate: {course.certificate ? "Included" : "Not Included"}</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <Calendar className="h-4 w-4 mr-2" />
                    <span>Level: {course.level}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Course Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
              <h2 className="text-2xl font-bold mb-6">What you'll learn</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {course.syllabus.map((item, index) => (
                  <div key={index} className="flex items-start">
                    <div className="h-6 w-6 bg-green-100 text-green-600 rounded-full flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                      ✓
                    </div>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold mb-6">Course Curriculum</h2>
              <div className="space-y-4">
                {course.syllabus.map((item, index) => (
                  <div key={index} className="border rounded-lg p-4 hover:bg-gray-50">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <PlayCircle className="h-5 w-5 text-gray-400 mr-3" />
                        <span className="font-medium">Module {index + 1}: {item}</span>
                      </div>
                      <span className="text-sm text-gray-500">4 lectures • 45 min</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="font-bold text-lg mb-4">This course includes:</h3>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <PlayCircle className="h-5 w-5 text-blue-600 mr-3" />
                  <span>{course.videoCount} hours on-demand video</span>
                </li>
                <li className="flex items-center">
                  <BookOpen className="h-5 w-5 text-blue-600 mr-3" />
                  <span>{course.assignments} coding exercises</span>
                </li>
                <li className="flex items-center">
                  <Award className="h-5 w-5 text-blue-600 mr-3" />
                  <span>Certificate of completion</span>
                </li>
                <li className="flex items-center">
                  <Clock className="h-5 w-5 text-blue-600 mr-3" />
                  <span>Full lifetime access</span>
                </li>
                <li className="flex items-center">
                  <Globe className="h-5 w-5 text-blue-600 mr-3" />
                  <span>Access on mobile and TV</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="font-bold text-lg mb-4">Requirements</h3>
              <ul className="list-disc pl-5 space-y-2 text-gray-600">
                <li>Basic computer knowledge</li>
                <li>No prior programming experience required</li>
                <li>Internet connection</li>
                <li>Dedication to learn</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetails;
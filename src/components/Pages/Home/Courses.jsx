import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Star,
  Clock,
  Users,
  BookOpen,
} from "lucide-react";

const Courses = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const navigate = useNavigate();

  const categories = [
    { id: "all", name: "All Courses", count: 120 },
    { id: "programming", name: "Programming", count: 45 },
    { id: "data-science", name: "Data Science", count: 28 },
    { id: "web-dev", name: "Web Development", count: 32 },
    { id: "business", name: "Business", count: 25 },
    { id: "marketing", name: "Marketing", count: 20 },
    { id: "design", name: "Design", count: 15 },
  ];

  const courses = [
    {
      id: 1,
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
    },
    {
      id: 2,
      title: "Data Science & Machine Learning",
      instructor: "Dr. Sarah Chen",
      rating: 4.9,
      students: 890,
      duration: "16 weeks",
      price: "₹6,999",
      originalPrice: "₹12,999",
      category: "data-science",
      image: "🤖",
      featured: true,
    },
    {
      id: 3,
      title: "Mobile App Development",
      instructor: "Mike Johnson",
      rating: 4.7,
      students: 750,
      duration: "10 weeks",
      price: "₹3,999",
      originalPrice: "₹7,999",
      category: "programming",
      image: "📱",
    },
    {
      id: 4,
      title: "Digital Marketing Mastery",
      instructor: "Emma Wilson",
      rating: 4.6,
      students: 1100,
      duration: "8 weeks",
      price: "₹2,999",
      originalPrice: "₹5,999",
      category: "marketing",
      image: "📈",
    },
    {
      id: 5,
      title: "Business Analytics",
      instructor: "Robert Kim",
      rating: 4.8,
      students: 680,
      duration: "14 weeks",
      price: "₹5,499",
      originalPrice: "₹10,999",
      category: "business",
      image: "📊",
    },
    {
      id: 6,
      title: "UI/UX Design Fundamentals",
      instructor: "Lisa Wong",
      rating: 4.7,
      students: 920,
      duration: "6 weeks",
      price: "₹2,499",
      originalPrice: "₹4,999",
      category: "design",
      image: "🎨",
    },
    {
      id: 7,
      title: "Python Programming",
      instructor: "David Lee",
      rating: 4.5,
      students: 1500,
      duration: "8 weeks",
      price: "₹1,999",
      originalPrice: "₹3,999",
      category: "programming",
      image: "🐍",
    },
    {
      id: 8,
      title: "Cloud Computing",
      instructor: "Alex Turner",
      rating: 4.8,
      students: 550,
      duration: "12 weeks",
      price: "₹5,999",
      originalPrice: "₹11,999",
      category: "programming",
      image: "☁️",
    },
  ];

  const filteredCourses =
    selectedCategory === "all"
      ? courses
      : courses.filter((course) => course.category === selectedCategory);

  const handleCourseClick = (courseId) => {
    navigate(`/course/${courseId}`);
  };

  const handleEnrollClick = (e, courseId) => {
    e.stopPropagation();
    // Handle enroll logic here
    console.log(`Enrolling in course ${courseId}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="text-4xl font-bold mb-6">Explore Our Courses</h1>
          <p className="text-xl opacity-90 max-w-3xl">
            Choose from 120+ professional courses designed by industry experts
          </p>

          {/* Search Bar */}
          <div className="mt-8 max-w-2xl">
            <div className="flex bg-white rounded-lg overflow-hidden">
              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Search for courses, topics, or instructors..."
                  className="w-full px-4 py-3 text-gray-900 focus:outline-none"
                />
              </div>
              <button className="px-6 bg-blue-700 hover:bg-blue-800">
                <Search className="h-5 w-5 text-white" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex overflow-x-auto space-x-4 pb-4 scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-3 rounded-full whitespace-nowrap ${
                selectedCategory === category.id
                  ? "bg-blue-600 text-white"
                  : "bg-white text-gray-700 hover:bg-gray-100"
              }`}
            >
              {category.name} ({category.count})
            </button>
          ))}
        </div>
      </div>

      {/* Courses Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              onClick={() => handleCourseClick(course.id)}
              className={`bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow cursor-pointer ${
                course.featured ? "border-2 border-blue-500" : ""
              }`}
            >
              {/* Course Image */}
              <div className="h-48 bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
                <span className="text-6xl">{course.image}</span>
              </div>

              {/* Course Info */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full">
                    {course.category.replace("-", " ")}
                  </span>
                  {course.featured && (
                    <span className="px-3 py-1 bg-yellow-100 text-yellow-700 text-xs font-medium rounded-full">
                      Featured
                    </span>
                  )}
                </div>

                <h3 className="font-bold text-gray-900 text-lg mb-2 hover:text-blue-600">
                  {course.title}
                </h3>

                <p className="text-gray-600 text-sm mb-4">
                  By {course.instructor}
                </p>

                {/* Rating & Info */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="font-medium">{course.rating}</span>
                    <span className="text-gray-500 text-sm">
                      ({course.students})
                    </span>
                  </div>
                  <div className="flex items-center text-gray-500 text-sm">
                    <Clock className="h-4 w-4 mr-1" />
                    {course.duration}
                  </div>
                </div>

                {/* Price */}
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-bold text-gray-900">
                      {course.price}
                    </span>
                    <span className="text-gray-500 line-through ml-2">
                      {course.originalPrice}
                    </span>
                  </div>
                  <button 
                    onClick={(e) => handleEnrollClick(e, course.id)}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center"
                  >
                    <BookOpen className="h-4 w-4 mr-2" />
                    Enroll
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <button className="px-8 py-3 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 font-medium">
            Load More Courses
          </button>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Can't find what you're looking for?
          </h2>
          <p className="text-gray-600 mb-8">
            We're constantly adding new courses. Sign up to get notified about
            upcoming courses.
          </p>
          <button className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:shadow-lg">
            Get Course Updates
          </button>
        </div>
      </div>
    </div>
  );
};

export default Courses;
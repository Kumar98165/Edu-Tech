import React, { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Users,
  Clock,
  Star,
} from "lucide-react";

const CourseSlider = () => {
  const [activeCategory, setActiveCategory] = useState("lok-sewa");

  const categories = [
    { id: "lok-sewa", name: "🔴 Lok Sewa Aayog", color: "red" },
    { id: "entrance", name: "🔵 Entrance Prep", color: "blue" },
    { id: "management", name: "🟢 Management", color: "green" },
    { id: "technical", name: "🟣 Technical/IT", color: "purple" },
    { id: "diploma", name: "🟡 Diploma", color: "yellow" },
    { id: "language", name: "🟠 Language", color: "orange" },
    { id: "banking", name: "🔵 Banking", color: "blue" },
  ];

  const courses = {
    "lok-sewa": [
      {
        title: "Nayab Subba Preparation",
        duration: "6 Months",
        students: 1245,
        rating: 4.8,
      },
      {
        title: "Kharidar Preparation",
        duration: "4 Months",
        students: 985,
        rating: 4.7,
      },
      {
        title: "Section Officer (Sakha Adhikrit)",
        duration: "8 Months",
        students: 756,
        rating: 4.9,
      },
      {
        title: "Assistant Level (4th & 5th)",
        duration: "3 Months",
        students: 1567,
        rating: 4.6,
      },
      {
        title: "Lok Sewa Model Test Series",
        duration: "2 Months",
        students: 2345,
        rating: 4.8,
      },
      {
        title: "Computer & GK for Lok Sewa",
        duration: "3 Months",
        students: 876,
        rating: 4.5,
      },
    ],
    entrance: [
      {
        title: "CMAT Preparation (MBA/MBS)",
        duration: "5 Months",
        students: 987,
        rating: 4.7,
      },
      {
        title: "CEE (MBBS/BDS)",
        duration: "8 Months",
        students: 765,
        rating: 4.9,
      },
      {
        title: "IOE Entrance Preparation",
        duration: "7 Months",
        students: 1456,
        rating: 4.8,
      },
      {
        title: "+2 Entrance Preparation",
        duration: "4 Months",
        students: 2345,
        rating: 4.6,
      },
      {
        title: "BSc CSIT Entrance",
        duration: "6 Months",
        students: 876,
        rating: 4.7,
      },
    ],
    management: [
      {
        title: "BBA Complete Course",
        duration: "4 Years",
        students: 1245,
        rating: 4.8,
      },
      {
        title: "MBS/MBA Preparation",
        duration: "2 Years",
        students: 876,
        rating: 4.7,
      },
      {
        title: "Accounting Training",
        duration: "6 Months",
        students: 654,
        rating: 4.6,
      },
      {
        title: "Tally + VAT + Tax",
        duration: "3 Months",
        students: 987,
        rating: 4.9,
      },
      {
        title: "Banking Preparation",
        duration: "4 Months",
        students: 543,
        rating: 4.5,
      },
    ],
    technical: [
      {
        title: "Full Stack Development",
        duration: "8 Months",
        students: 2345,
        rating: 4.9,
      },
      {
        title: "Python Programming",
        duration: "6 Months",
        students: 1567,
        rating: 4.8,
      },
      {
        title: "Data Science",
        duration: "7 Months",
        students: 987,
        rating: 4.7,
      },
      {
        title: "Android App Development",
        duration: "5 Months",
        students: 765,
        rating: 4.6,
      },
      {
        title: "Web Development",
        duration: "4 Months",
        students: 2345,
        rating: 4.8,
      },
    ],
  };

  return (
    <section className="py-16 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-700 rounded-full mb-4">
            <BookOpen className="h-5 w-5 mr-2" />
            <span className="font-semibold">NEPAL – COMPLETE COURSE LIST</span>
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Choose Your <span className="text-blue-600">Career Path</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            Comprehensive preparation courses for all competitive exams and
            career paths
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex overflow-x-auto pb-4 mb-8 scrollbar-hide">
          <div className="flex space-x-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-3 rounded-full whitespace-nowrap font-medium transition-all ${
                  activeCategory === category.id
                    ? `bg-${category.color}-600 text-white shadow-lg`
                    : "bg-white text-gray-700 hover:bg-gray-100 shadow"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Course Slider */}
        <div className="relative">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses[activeCategory]?.map((course, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100"
              >
                {/* Course Header */}
                <div className="p-6 border-b">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div
                        className={`inline-flex px-3 py-1 bg-${
                          categories.find((c) => c.id === activeCategory)?.color
                        }-100 text-${
                          categories.find((c) => c.id === activeCategory)?.color
                        }-700 rounded-full text-sm font-medium mb-2`}
                      >
                        {
                          categories
                            .find((c) => c.id === activeCategory)
                            ?.name.split(" ")[0]
                        }
                      </div>
                      <h3 className="font-bold text-gray-900 text-lg">
                        {course.title}
                      </h3>
                    </div>
                    <div className="flex items-center bg-yellow-50 px-2 py-1 rounded">
                      <Star className="h-4 w-4 text-yellow-500 fill-current mr-1" />
                      <span className="font-bold">{course.rating}</span>
                    </div>
                  </div>

                  <div className="flex items-center text-gray-600 text-sm">
                    <Clock className="h-4 w-4 mr-1" />
                    <span className="mr-4">{course.duration}</span>
                    <Users className="h-4 w-4 mr-1" />
                    <span>{course.students.toLocaleString()} students</span>
                  </div>
                </div>

                {/* Course Footer */}
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-2xl font-bold text-gray-900">
                        ₹{Math.floor(Math.random() * 5000) + 2999}
                      </div>
                      <div className="text-sm text-gray-500">Starting from</div>
                    </div>
                    <button className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-shadow">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          <button className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 bg-white shadow-lg h-12 w-12 rounded-full flex items-center justify-center hover:shadow-xl">
            <ChevronLeft className="h-6 w-6 text-gray-700" />
          </button>
          <button className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 bg-white shadow-lg h-12 w-12 rounded-full flex items-center justify-center hover:shadow-xl">
            <ChevronRight className="h-6 w-6 text-gray-700" />
          </button>
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="inline-flex items-center px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-xl hover:shadow-2xl transition-all hover:-translate-y-1">
            View All Courses
            <ChevronRight className="ml-2" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default CourseSlider;

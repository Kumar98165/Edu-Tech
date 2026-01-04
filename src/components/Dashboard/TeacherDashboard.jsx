import React, { useState } from "react";
import {
  Video,
  BookOpen,
  Users,
  Calendar,
  FileText,
  BarChart3,
  MessageSquare,
  Download,
  Plus,
  Edit,
  Trash2,
  Clock,
  TrendingUp,
  Settings,
  LogOut,
  Bell,
} from "lucide-react";

const TeacherDashboard = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState("overview");

  // Mock data
  const courses = [
    {
      id: 1,
      title: "Full Stack Development",
      students: 245,
      sessions: 48,
      rating: 4.8,
    },
    {
      id: 2,
      title: "Advanced JavaScript",
      students: 189,
      sessions: 36,
      rating: 4.7,
    },
    {
      id: 3,
      title: "React Masterclass",
      students: 312,
      sessions: 24,
      rating: 4.9,
    },
  ];

  const upcomingClasses = [
    {
      id: 1,
      title: "React Hooks Workshop",
      date: "Today",
      time: "4:00 PM",
      duration: "2 hours",
    },
    {
      id: 2,
      title: "Node.js API Design",
      date: "Tomorrow",
      time: "10:00 AM",
      duration: "1.5 hours",
    },
    {
      id: 3,
      title: "JavaScript Interview Prep",
      date: "Dec 22",
      time: "3:00 PM",
      duration: "2 hours",
    },
  ];

  const assignments = [
    {
      id: 1,
      title: "Web Dev Project 1",
      course: "Full Stack Dev",
      submissions: 45,
      pending: 8,
    },
    {
      id: 2,
      title: "React Assignment 2",
      course: "React Masterclass",
      submissions: 189,
      pending: 12,
    },
    {
      id: 3,
      title: "JavaScript Exercises",
      course: "Advanced JS",
      submissions: 120,
      pending: 5,
    },
  ];

  const stats = [
    { label: "Total Students", value: "746", icon: <Users />, color: "blue" },
    { label: "Courses Taught", value: "8", icon: <BookOpen />, color: "green" },
    { label: "Live Sessions", value: "156", icon: <Video />, color: "purple" },
    {
      label: "Avg. Rating",
      value: "4.8/5",
      icon: <TrendingUp />,
      color: "orange",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Teacher Dashboard
              </h1>
              <p className="text-gray-600">
                Welcome, Professor {user?.name || "Teacher"}!
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-600 hover:text-gray-900">
                <Bell className="h-6 w-6" />
              </button>
              <div className="flex items-center space-x-3">
                <div className="h-10 w-10 bg-gradient-to-r from-green-500 to-teal-500 rounded-full flex items-center justify-center text-white font-bold">
                  {user?.name?.charAt(0) || "T"}
                </div>
                <div>
                  <p className="font-medium">{user?.name || "Teacher"}</p>
                  <p className="text-sm text-gray-600">
                    {user?.email || "teacher@example.com"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow p-6">
              <nav className="space-y-2">
                {[
                  { id: "overview", label: "Overview", icon: <BarChart3 /> },
                  { id: "my-courses", label: "My Courses", icon: <BookOpen /> },
                  { id: "schedule", label: "Schedule", icon: <Calendar /> },
                  {
                    id: "assignments",
                    label: "Assignments",
                    icon: <FileText />,
                  },
                  { id: "students", label: "Students", icon: <Users /> },
                  {
                    id: "messages",
                    label: "Messages",
                    icon: <MessageSquare />,
                  },
                  { id: "analytics", label: "Analytics", icon: <TrendingUp /> },
                  { id: "settings", label: "Settings", icon: <Settings /> },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg ${
                      activeTab === item.id
                        ? "bg-green-50 text-green-600"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </button>
                ))}

                <button
                  onClick={onLogout}
                  className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 mt-8"
                >
                  <LogOut className="h-5 w-5" />
                  <span>Logout</span>
                </button>
              </nav>

              {/* Quick Actions */}
              <div className="mt-8 pt-8 border-t">
                <h3 className="font-medium text-gray-900 mb-4">
                  Quick Actions
                </h3>
                <div className="space-y-3">
                  <button className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                    <Plus className="h-5 w-5" />
                    <span>New Course</span>
                  </button>
                  <button className="w-full flex items-center justify-center space-x-2 px-4 py-2 border-2 border-green-600 text-green-600 rounded-lg hover:bg-green-50">
                    <Video className="h-5 w-5" />
                    <span>Schedule Class</span>
                  </button>
                  <button className="w-full flex items-center justify-center space-x-2 px-4 py-2 border-2 border-green-600 text-green-600 rounded-lg hover:bg-green-50">
                    <FileText className="h-5 w-5" />
                    <span>Create Test</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Stats Overview */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {stats.map((stat, index) => (
                <div key={index} className="bg-white p-6 rounded-xl shadow">
                  <div
                    className={`inline-flex p-3 rounded-lg bg-${stat.color}-100 text-${stat.color}-600 mb-4`}
                  >
                    {stat.icon}
                  </div>
                  <div className="text-2xl font-bold text-gray-900">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* My Courses */}
            <div className="bg-white rounded-xl shadow p-6 mb-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900">My Courses</h2>
                <button className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                  <Plus className="h-5 w-5" />
                  <span>Add New Course</span>
                </button>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                {courses.map((course) => (
                  <div
                    key={course.id}
                    className="border rounded-lg p-4 hover:border-green-300 transition-colors"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="font-bold text-gray-900">
                          {course.title}
                        </h3>
                        <div className="flex items-center text-sm text-gray-600 mt-2 space-x-4">
                          <span className="flex items-center">
                            <Users className="h-4 w-4 mr-1" />
                            {course.students}
                          </span>
                          <span className="flex items-center">
                            <Video className="h-4 w-4 mr-1" />
                            {course.sessions}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-sm">
                        ⭐ {course.rating}
                      </div>
                    </div>

                    <div className="flex space-x-2">
                      <button className="flex-1 py-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 font-medium flex items-center justify-center">
                        <Edit className="h-4 w-4 mr-2" />
                        Edit
                      </button>
                      <button className="flex-1 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 font-medium flex items-center justify-center">
                        <Users className="h-4 w-4 mr-2" />
                        Students
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming Classes & Assignments */}
            <div className="grid md:grid-cols-2 gap-8">
              {/* Upcoming Classes */}
              <div className="bg-white rounded-xl shadow p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold text-gray-900">
                    Upcoming Classes
                  </h2>
                  <button className="text-green-600 hover:text-green-700 font-medium">
                    View Schedule
                  </button>
                </div>

                <div className="space-y-4">
                  {upcomingClasses.map((classItem) => (
                    <div
                      key={classItem.id}
                      className="border rounded-lg p-4 hover:border-green-300 transition-colors"
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-bold text-gray-900">
                            {classItem.title}
                          </h3>
                          <div className="flex items-center text-sm text-gray-600 mt-2 space-x-4">
                            <span className="flex items-center">
                              <Calendar className="h-4 w-4 mr-1" />
                              {classItem.date}
                            </span>
                            <span className="flex items-center">
                              <Clock className="h-4 w-4 mr-1" />
                              {classItem.time}
                            </span>
                            <span>{classItem.duration}</span>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg">
                            <Edit className="h-5 w-5" />
                          </button>
                          <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg">
                            <Trash2 className="h-5 w-5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <button className="w-full mt-6 py-2 border-2 border-dashed border-gray-300 text-gray-600 rounded-lg hover:border-green-300 hover:text-green-600">
                  <Plus className="h-5 w-5 inline mr-2" />
                  Schedule New Class
                </button>
              </div>

              {/* Assignments to Review */}
              <div className="bg-white rounded-xl shadow p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold text-gray-900">
                    Assignments to Review
                  </h2>
                  <button className="text-green-600 hover:text-green-700 font-medium">
                    View All
                  </button>
                </div>

                <div className="space-y-4">
                  {assignments.map((assignment) => (
                    <div
                      key={assignment.id}
                      className="border rounded-lg p-4 hover:border-green-300 transition-colors"
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-bold text-gray-900">
                            {assignment.title}
                          </h3>
                          <p className="text-sm text-gray-600 mt-1">
                            {assignment.course}
                          </p>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold text-gray-900">
                            {assignment.submissions}
                          </div>
                          <div className="text-sm text-gray-600">
                            submissions
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 flex items-center justify-between">
                        <div className="text-sm">
                          <span className="text-red-600 font-medium">
                            {assignment.pending} pending
                          </span>
                        </div>
                        <button className="px-4 py-1 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 font-medium">
                          Review
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <button className="w-full mt-6 py-2 border-2 border-dashed border-gray-300 text-gray-600 rounded-lg hover:border-green-300 hover:text-green-600">
                  <Plus className="h-5 w-5 inline mr-2" />
                  Create New Assignment
                </button>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white p-4 rounded-xl shadow flex items-center justify-center flex-col">
                <div className="text-2xl font-bold text-gray-900">92%</div>
                <div className="text-sm text-gray-600">Attendance</div>
              </div>
              <div className="bg-white p-4 rounded-xl shadow flex items-center justify-center flex-col">
                <div className="text-2xl font-bold text-gray-900">4.8</div>
                <div className="text-sm text-gray-600">Avg. Rating</div>
              </div>
              <div className="bg-white p-4 rounded-xl shadow flex items-center justify-center flex-col">
                <div className="text-2xl font-bold text-gray-900">45</div>
                <div className="text-sm text-gray-600">Hours Taught</div>
              </div>
              <div className="bg-white p-4 rounded-xl shadow flex items-center justify-center flex-col">
                <div className="text-2xl font-bold text-gray-900">98%</div>
                <div className="text-sm text-gray-600">Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboard;

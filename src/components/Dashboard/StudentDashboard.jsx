import React, { useState } from "react";
import {
  Video,
  BookOpen,
  Calendar,
  Clock,
  TrendingUp,
  Award,
  FileText,
  Users,
  Bell,
  Download,
  PlayCircle,
  ChevronRight,
  Home,
  BarChart3,
  Settings,
  LogOut,
} from "lucide-react";

const StudentDashboard = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState("overview");

  // Mock data
  const enrolledCourses = [
    {
      id: 1,
      title: "Full Stack Development",
      progress: 65,
      nextClass: "Today, 4 PM",
    },
    {
      id: 2,
      title: "Data Science Basics",
      progress: 30,
      nextClass: "Tomorrow, 10 AM",
    },
    { id: 3, title: "Digital Marketing", progress: 85, nextClass: "Live Now" },
  ];

  const upcomingClasses = [
    {
      id: 1,
      title: "React Hooks Deep Dive",
      time: "Today, 4:00 PM",
      instructor: "John Doe",
    },
    {
      id: 2,
      title: "Python for Data Science",
      time: "Tomorrow, 10:00 AM",
      instructor: "Sarah Chen",
    },
    {
      id: 3,
      title: "UI/UX Workshop",
      time: "Dec 20, 3:00 PM",
      instructor: "Lisa Wong",
    },
  ];

  const recentActivities = [
    {
      id: 1,
      type: "quiz",
      title: "Completed JavaScript Quiz",
      score: "85%",
      time: "2 hours ago",
    },
    {
      id: 2,
      type: "assignment",
      title: "Submitted Web Dev Assignment",
      score: "Submitted",
      time: "1 day ago",
    },
    {
      id: 3,
      type: "video",
      title: "Watched React Tutorial",
      duration: "45 mins",
      time: "2 days ago",
    },
  ];

  const stats = [
    {
      label: "Courses Enrolled",
      value: "8",
      icon: <BookOpen />,
      color: "blue",
    },
    { label: "Hours Learned", value: "156", icon: <Clock />, color: "green" },
    { label: "Certificates", value: "3", icon: <Award />, color: "purple" },
    {
      label: "Practice Tests",
      value: "42",
      icon: <FileText />,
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
                Student Dashboard
              </h1>
              <p className="text-gray-600">
                Welcome back, {user?.name || "Student"}!
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-600 hover:text-gray-900">
                <Bell className="h-6 w-6" />
              </button>
              <div className="flex items-center space-x-3">
                <div className="h-10 w-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                  {user?.name?.charAt(0) || "S"}
                </div>
                <div>
                  <p className="font-medium">{user?.name || "Student"}</p>
                  <p className="text-sm text-gray-600">
                    {user?.email || "student@example.com"}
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
                  { id: "overview", label: "Overview", icon: <Home /> },
                  { id: "my-courses", label: "My Courses", icon: <BookOpen /> },
                  {
                    id: "live-classes",
                    label: "Live Classes",
                    icon: <Video />,
                  },
                  {
                    id: "assignments",
                    label: "Assignments",
                    icon: <FileText />,
                  },
                  { id: "exams", label: "Exams", icon: <Award /> },
                  { id: "progress", label: "Progress", icon: <BarChart3 /> },
                  { id: "settings", label: "Settings", icon: <Settings /> },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg ${
                      activeTab === item.id
                        ? "bg-blue-50 text-blue-600"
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

              {/* Quick Stats */}
              <div className="mt-8 pt-8 border-t">
                <h3 className="font-medium text-gray-900 mb-4">Study Goals</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm text-gray-600">
                        Daily Target
                      </span>
                      <span className="text-sm font-medium">2/3 hours</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-green-500"
                        style={{ width: "66%" }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm text-gray-600">
                        Weekly Progress
                      </span>
                      <span className="text-sm font-medium">75%</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-500"
                        style={{ width: "75%" }}
                      />
                    </div>
                  </div>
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

            {/* Current Courses */}
            <div className="bg-white rounded-xl shadow p-6 mb-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900">
                  Current Courses
                </h2>
                <button className="text-blue-600 hover:text-blue-700 font-medium flex items-center">
                  View All <ChevronRight className="h-4 w-4 ml-1" />
                </button>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                {enrolledCourses.map((course) => (
                  <div
                    key={course.id}
                    className="border rounded-lg p-4 hover:border-blue-300 transition-colors"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="font-bold text-gray-900">
                          {course.title}
                        </h3>
                        <div className="flex items-center text-sm text-gray-600 mt-1">
                          <Clock className="h-4 w-4 mr-1" />
                          Next: {course.nextClass}
                        </div>
                      </div>
                      <PlayCircle className="h-6 w-6 text-blue-600" />
                    </div>

                    <div className="mb-4">
                      <div className="flex justify-between text-sm mb-1">
                        <span>Progress</span>
                        <span>{course.progress}%</span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-blue-500 to-purple-500"
                          style={{ width: `${course.progress}%` }}
                        />
                      </div>
                    </div>

                    <button className="w-full py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 font-medium">
                      Continue Learning
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming Classes */}
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white rounded-xl shadow p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-6">
                  Upcoming Live Classes
                </h2>
                <div className="space-y-4">
                  {upcomingClasses.map((classItem) => (
                    <div
                      key={classItem.id}
                      className="border rounded-lg p-4 hover:border-blue-300 transition-colors"
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-bold text-gray-900">
                            {classItem.title}
                          </h3>
                          <div className="flex items-center text-sm text-gray-600 mt-1">
                            <Calendar className="h-4 w-4 mr-1" />
                            {classItem.time}
                          </div>
                          <div className="text-sm text-gray-600 mt-1">
                            By: {classItem.instructor}
                          </div>
                        </div>
                        {classItem.time.includes("Live Now") ? (
                          <button className="px-4 py-2 bg-red-100 text-red-700 rounded-lg font-medium">
                            Join Now
                          </button>
                        ) : (
                          <button className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg font-medium">
                            Remind Me
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Activity */}
              <div className="bg-white rounded-xl shadow p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-6">
                  Recent Activity
                </h2>
                <div className="space-y-4">
                  {recentActivities.map((activity) => (
                    <div
                      key={activity.id}
                      className="flex items-start space-x-4 p-3 hover:bg-gray-50 rounded-lg"
                    >
                      <div
                        className={`p-2 rounded-lg ${
                          activity.type === "quiz"
                            ? "bg-blue-100 text-blue-600"
                            : activity.type === "assignment"
                            ? "bg-green-100 text-green-600"
                            : "bg-purple-100 text-purple-600"
                        }`}
                      >
                        {activity.type === "quiz" ? (
                          <Award className="h-5 w-5" />
                        ) : activity.type === "assignment" ? (
                          <FileText className="h-5 w-5" />
                        ) : (
                          <Video className="h-5 w-5" />
                        )}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">
                          {activity.title}
                        </h4>
                        <div className="flex items-center text-sm text-gray-600 mt-1">
                          {activity.score && (
                            <span className="font-medium">
                              {activity.score}
                            </span>
                          )}
                          {activity.duration && (
                            <span>{activity.duration}</span>
                          )}
                          <span className="mx-2">•</span>
                          <span>{activity.time}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <button className="bg-white p-4 rounded-xl shadow hover:shadow-md transition-shadow flex items-center justify-center flex-col">
                <Video className="h-8 w-8 text-blue-600 mb-2" />
                <span className="font-medium">Live Classes</span>
              </button>
              <button className="bg-white p-4 rounded-xl shadow hover:shadow-md transition-shadow flex items-center justify-center flex-col">
                <FileText className="h-8 w-8 text-green-600 mb-2" />
                <span className="font-medium">Assignments</span>
              </button>
              <button className="bg-white p-4 rounded-xl shadow hover:shadow-md transition-shadow flex items-center justify-center flex-col">
                <Award className="h-8 w-8 text-purple-600 mb-2" />
                <span className="font-medium">Certificates</span>
              </button>
              <button className="bg-white p-4 rounded-xl shadow hover:shadow-md transition-shadow flex items-center justify-center flex-col">
                <Download className="h-8 w-8 text-orange-600 mb-2" />
                <span className="font-medium">Downloads</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;

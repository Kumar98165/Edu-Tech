import React, { useState } from "react";
import {
  Users,
  BookOpen,
  DollarSign,
  TrendingUp,
  Settings,
  Shield,
  FileText,
  Download,
  Filter,
  Search,
  MoreVertical,
  BarChart3,
  Calendar,
  Bell,
  LogOut,
  UserPlus,
  Video,
  CheckCircle,
  XCircle,
  Edit,
  Trash2,
} from "lucide-react";

const AdminDashboard = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState("overview");

  // Mock data
  const recentUsers = [
    {
      id: 1,
      name: "Rahul Sharma",
      email: "rahul@example.com",
      type: "Student",
      status: "active",
      joined: "2 days ago",
    },
    {
      id: 2,
      name: "Priya Patel",
      email: "priya@example.com",
      type: "Student",
      status: "active",
      joined: "1 week ago",
    },
    {
      id: 3,
      name: "Dr. Amit Kumar",
      email: "amit@example.com",
      type: "Teacher",
      status: "pending",
      joined: "3 days ago",
    },
    {
      id: 4,
      name: "Neha Verma",
      email: "neha@example.com",
      type: "Student",
      status: "active",
      joined: "5 days ago",
    },
    {
      id: 5,
      name: "Prof. Rajesh",
      email: "rajesh@example.com",
      type: "Teacher",
      status: "active",
      joined: "2 weeks ago",
    },
  ];

  const recentCourses = [
    {
      id: 1,
      title: "Advanced AI/ML",
      instructor: "Dr. Sarah Chen",
      students: 189,
      status: "active",
      revenue: "₹2,45,000",
    },
    {
      id: 2,
      title: "Web Dev Bootcamp",
      instructor: "John Doe",
      students: 312,
      status: "active",
      revenue: "₹1,89,000",
    },
    {
      id: 3,
      title: "Digital Marketing",
      instructor: "Emma Wilson",
      students: 156,
      status: "draft",
      revenue: "₹98,000",
    },
  ];

  const stats = [
    {
      label: "Total Users",
      value: "2,845",
      change: "+12%",
      icon: <Users />,
      color: "blue",
    },
    {
      label: "Active Courses",
      value: "48",
      change: "+5%",
      icon: <BookOpen />,
      color: "green",
    },
    {
      label: "Revenue",
      value: "₹15.2L",
      change: "+23%",
      icon: <DollarSign />,
      color: "purple",
    },
    {
      label: "Conversion Rate",
      value: "8.2%",
      change: "+1.5%",
      icon: <TrendingUp />,
      color: "orange",
    },
  ];

  const revenueData = [
    { month: "Jan", revenue: 1200000 },
    { month: "Feb", revenue: 1350000 },
    { month: "Mar", revenue: 980000 },
    { month: "Apr", revenue: 1450000 },
    { month: "May", revenue: 1650000 },
    { month: "Jun", revenue: 1520000 },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Admin Dashboard
              </h1>
              <p className="text-gray-600">Welcome, Administrator!</p>
            </div>
            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-600 hover:text-gray-900">
                <Bell className="h-6 w-6" />
              </button>
              <div className="flex items-center space-x-3">
                <div className="h-10 w-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold">
                  {user?.name?.charAt(0) || "A"}
                </div>
                <div>
                  <p className="font-medium">{user?.name || "Admin"}</p>
                  <p className="text-sm text-gray-600">Super Administrator</p>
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
                  { id: "users", label: "Users", icon: <Users /> },
                  { id: "courses", label: "Courses", icon: <BookOpen /> },
                  { id: "finance", label: "Finance", icon: <DollarSign /> },
                  { id: "analytics", label: "Analytics", icon: <TrendingUp /> },
                  { id: "content", label: "Content", icon: <FileText /> },
                  { id: "settings", label: "Settings", icon: <Settings /> },
                  { id: "security", label: "Security", icon: <Shield /> },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg ${
                      activeTab === item.id
                        ? "bg-purple-50 text-purple-600"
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
                <h3 className="font-medium text-gray-900 mb-4">
                  Platform Health
                </h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm text-gray-600">
                        Server Uptime
                      </span>
                      <span className="text-sm font-medium">99.9%</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-green-500"
                        style={{ width: "99%" }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm text-gray-600">Storage</span>
                      <span className="text-sm font-medium">78%</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-500"
                        style={{ width: "78%" }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm text-gray-600">
                        Active Sessions
                      </span>
                      <span className="text-sm font-medium">1,245</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-purple-500"
                        style={{ width: "65%" }}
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
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className={`inline-flex p-3 rounded-lg bg-${stat.color}-100 text-${stat.color}-600`}
                    >
                      {stat.icon}
                    </div>
                    <span
                      className={`text-sm font-medium ${
                        stat.change.startsWith("+")
                          ? "text-green-600"
                          : "text-red-600"
                      }`}
                    >
                      {stat.change}
                    </span>
                  </div>
                  <div className="text-2xl font-bold text-gray-900">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Revenue Chart */}
            <div className="bg-white rounded-xl shadow p-6 mb-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900">
                  Revenue Overview
                </h2>
                <div className="flex items-center space-x-2">
                  <button className="px-4 py-2 border rounded-lg text-sm">
                    This Year
                  </button>
                  <button className="px-4 py-2 bg-purple-600 text-white rounded-lg text-sm">
                    Export
                  </button>
                </div>
              </div>

              <div className="h-64 flex items-end space-x-2">
                {revenueData.map((item, index) => (
                  <div
                    key={index}
                    className="flex-1 flex flex-col items-center"
                  >
                    <div
                      className="w-full bg-gradient-to-t from-purple-500 to-purple-300 rounded-t-lg"
                      style={{ height: `${(item.revenue / 2000000) * 100}%` }}
                    />
                    <div className="mt-2 text-sm text-gray-600">
                      {item.month}
                    </div>
                    <div className="text-xs text-gray-500">
                      ₹{item.revenue.toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Users & Courses */}
            <div className="grid md:grid-cols-2 gap-8">
              {/* Recent Users */}
              <div className="bg-white rounded-xl shadow p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold text-gray-900">
                    Recent Users
                  </h2>
                  <button className="flex items-center space-x-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
                    <UserPlus className="h-5 w-5" />
                    <span>Add User</span>
                  </button>
                </div>

                <div className="space-y-4">
                  {recentUsers.map((user) => (
                    <div
                      key={user.id}
                      className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="h-10 w-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white">
                          {user.name.charAt(0)}
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900">
                            {user.name}
                          </h4>
                          <p className="text-sm text-gray-600">{user.email}</p>
                          <div className="flex items-center space-x-2 mt-1">
                            <span
                              className={`px-2 py-1 text-xs rounded-full ${
                                user.type === "Student"
                                  ? "bg-blue-100 text-blue-700"
                                  : "bg-green-100 text-green-700"
                              }`}
                            >
                              {user.type}
                            </span>
                            <span
                              className={`px-2 py-1 text-xs rounded-full ${
                                user.status === "active"
                                  ? "bg-green-100 text-green-700"
                                  : "bg-yellow-100 text-yellow-700"
                              }`}
                            >
                              {user.status}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-600">{user.joined}</p>
                        <div className="flex space-x-2 mt-2">
                          <button className="p-1 text-blue-600 hover:bg-blue-50 rounded">
                            <Edit className="h-4 w-4" />
                          </button>
                          <button className="p-1 text-red-600 hover:bg-red-50 rounded">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <button className="w-full mt-6 py-2 border-2 border-gray-300 text-gray-600 rounded-lg hover:border-purple-300 hover:text-purple-600">
                  View All Users
                </button>
              </div>

              {/* Recent Courses */}
              <div className="bg-white rounded-xl shadow p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold text-gray-900">
                    Course Management
                  </h2>
                  <button className="flex items-center space-x-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
                    <Video className="h-5 w-5" />
                    <span>New Course</span>
                  </button>
                </div>

                <div className="space-y-4">
                  {recentCourses.map((course) => (
                    <div
                      key={course.id}
                      className="border rounded-lg p-4 hover:border-purple-300 transition-colors"
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-bold text-gray-900">
                            {course.title}
                          </h3>
                          <p className="text-sm text-gray-600 mt-1">
                            By {course.instructor}
                          </p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span
                            className={`px-2 py-1 text-xs rounded-full ${
                              course.status === "active"
                                ? "bg-green-100 text-green-700"
                                : "bg-gray-100 text-gray-700"
                            }`}
                          >
                            {course.status}
                          </span>
                          <button className="p-1 text-gray-600 hover:bg-gray-100 rounded">
                            <MoreVertical className="h-4 w-4" />
                          </button>
                        </div>
                      </div>

                      <div className="mt-4 flex items-center justify-between">
                        <div className="space-y-2">
                          <div className="flex items-center text-sm">
                            <Users className="h-4 w-4 mr-1 text-gray-400" />
                            <span className="text-gray-600">
                              {course.students} students
                            </span>
                          </div>
                          <div className="flex items-center text-sm">
                            <DollarSign className="h-4 w-4 mr-1 text-gray-400" />
                            <span className="text-gray-600">
                              {course.revenue} revenue
                            </span>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <button className="px-3 py-1 bg-blue-100 text-blue-700 rounded-lg text-sm hover:bg-blue-200">
                            Edit
                          </button>
                          <button className="px-3 py-1 bg-purple-100 text-purple-700 rounded-lg text-sm hover:bg-purple-200">
                            Analytics
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <button className="w-full mt-6 py-2 border-2 border-gray-300 text-gray-600 rounded-lg hover:border-purple-300 hover:text-purple-600">
                  Manage All Courses
                </button>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <button className="bg-white p-4 rounded-xl shadow hover:shadow-md transition-shadow flex items-center justify-center flex-col">
                <Shield className="h-8 w-8 text-purple-600 mb-2" />
                <span className="font-medium">Security</span>
              </button>
              <button className="bg-white p-4 rounded-xl shadow hover:shadow-md transition-shadow flex items-center justify-center flex-col">
                <Settings className="h-8 w-8 text-blue-600 mb-2" />
                <span className="font-medium">Settings</span>
              </button>
              <button className="bg-white p-4 rounded-xl shadow hover:shadow-md transition-shadow flex items-center justify-center flex-col">
                <Download className="h-8 w-8 text-green-600 mb-2" />
                <span className="font-medium">Reports</span>
              </button>
              <button className="bg-white p-4 rounded-xl shadow hover:shadow-md transition-shadow flex items-center justify-center flex-col">
                <FileText className="h-8 w-8 text-orange-600 mb-2" />
                <span className="font-medium">Logs</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

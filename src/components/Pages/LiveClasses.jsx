import React from "react";
import { Video, Calendar, Users, Clock, PlayCircle } from "lucide-react";

const LiveClasses = () => {
  const liveClasses = [
    {
      id: 1,
      title: "React Advanced Patterns",
      instructor: "John Doe",
      time: "Live Now",
      viewers: 245,
    },
    {
      id: 2,
      title: "Python Data Analysis",
      instructor: "Sarah Chen",
      time: "Starting in 15 min",
      viewers: 189,
    },
    {
      id: 3,
      title: "UI/UX Design Workshop",
      instructor: "Lisa Wong",
      time: "2:30 PM Today",
      viewers: 156,
    },
  ];

  const recordedClasses = [
    {
      id: 1,
      title: "JavaScript Fundamentals",
      duration: "2h 15m",
      views: "1.2k",
    },
    {
      id: 2,
      title: "Web Development Bootcamp",
      duration: "4h 30m",
      views: "2.5k",
    },
    {
      id: 3,
      title: "Machine Learning Basics",
      duration: "3h 45m",
      views: "890",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Live Classes</h1>

        {/* Current Live Classes */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Currently Live
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {liveClasses.map((classItem) => (
              <div
                key={classItem.id}
                className="bg-white rounded-xl shadow-lg overflow-hidden"
              >
                <div className="h-48 bg-gradient-to-r from-blue-500 to-purple-500 relative">
                  <div className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                    🔴 LIVE
                  </div>
                  <div className="absolute bottom-4 right-4 bg-black/50 text-white px-3 py-1 rounded-lg text-sm">
                    <Users className="h-4 w-4 inline mr-1" />
                    {classItem.viewers}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-gray-900 text-lg mb-2">
                    {classItem.title}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    By {classItem.instructor}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-blue-600 font-medium">
                      {classItem.time}
                    </span>
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center">
                      <PlayCircle className="h-5 w-5 mr-2" />
                      Join Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Schedule */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Upcoming Classes
          </h2>
          <div className="bg-white rounded-xl shadow p-6">
            <div className="space-y-4">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
                >
                  <div>
                    <h3 className="font-bold text-gray-900">
                      Advanced React Workshop
                    </h3>
                    <div className="flex items-center space-x-4 mt-2">
                      <span className="flex items-center text-gray-600">
                        <Calendar className="h-4 w-4 mr-1" />
                        Tomorrow, 3:00 PM
                      </span>
                      <span className="flex items-center text-gray-600">
                        <Clock className="h-4 w-4 mr-1" />2 hours
                      </span>
                    </div>
                  </div>
                  <button className="px-4 py-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200">
                    Set Reminder
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recorded Classes */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Recorded Sessions
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            {recordedClasses.map((classItem) => (
              <div
                key={classItem.id}
                className="bg-white rounded-xl shadow overflow-hidden"
              >
                <div className="h-32 bg-gradient-to-r from-gray-400 to-gray-300 relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <PlayCircle className="h-12 w-12 text-white/80" />
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-gray-900 mb-2">
                    {classItem.title}
                  </h3>
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>{classItem.duration}</span>
                    <span>{classItem.views} views</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveClasses;

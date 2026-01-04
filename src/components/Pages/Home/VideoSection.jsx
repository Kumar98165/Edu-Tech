import React, { useState } from "react";
import {
  PlayCircle,
  Pause,
  Volume2,
  Maximize2,
  Youtube,
  FileVideo,
} from "lucide-react";

const VideoSection = () => {
  const [activeVideo, setActiveVideo] = useState(0);

  const videos = [
    {
      id: 1,
      title: "Live Lok Sewa Class - Public Administration",
      instructor: "Dr. Ram Prasad",
      duration: "2:45:32",
      viewers: "1.2K",
      thumbnail: "📊",
      category: "Lok Sewa",
    },
    {
      id: 2,
      title: "MBA Entrance - Quantitative Aptitude",
      instructor: "Prof. Sita Sharma",
      duration: "1:58:21",
      viewers: "987",
      thumbnail: "📈",
      category: "Management",
    },
    {
      id: 3,
      title: "IOE Preparation - Mathematics",
      instructor: "Er. Krishna Bahadur",
      duration: "3:12:45",
      viewers: "1.5K",
      thumbnail: "🧮",
      category: "Engineering",
    },
    {
      id: 4,
      title: "Medical Entrance - Biology",
      instructor: "Dr. Anita Thapa",
      duration: "2:23:18",
      viewers: "876",
      thumbnail: "🔬",
      category: "Medical",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-red-100 to-pink-100 text-red-700 rounded-full mb-4">
            <Youtube className="h-5 w-5 mr-2" />
            <span className="font-bold">LIVE & RECORDED CLASSES</span>
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Experience{" "}
            <span className="text-red-600">Interactive Learning</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            Watch live classes, recorded sessions, and expert discussions
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Video Player */}
          <div className="lg:col-span-2">
            <div className="bg-black rounded-2xl overflow-hidden shadow-2xl">
              {/* Video Container */}
              <div className="aspect-video bg-gradient-to-br from-gray-900 to-black relative">
                {/* Video Thumbnail */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-8xl mb-4">
                      {videos[activeVideo].thumbnail}
                    </div>
                    <div className="text-white text-xl font-bold">
                      {videos[activeVideo].category}
                    </div>
                  </div>
                </div>

                {/* Play Button */}
                <button className="absolute inset-0 flex items-center justify-center bg-black/30 hover:bg-black/40 transition-colors">
                  <div className="h-24 w-24 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                    <PlayCircle className="h-16 w-16 text-white" />
                  </div>
                </button>

                {/* Live Badge */}
                <div className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 rounded-full flex items-center">
                  <div className="h-2 w-2 bg-white rounded-full mr-2 animate-pulse" />
                  LIVE NOW
                </div>

                {/* Viewers Count */}
                <div className="absolute top-4 right-4 bg-black/50 text-white px-3 py-1 rounded-lg">
                  👥 {videos[activeVideo].viewers} watching
                </div>

                {/* Video Info */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6">
                  <h3 className="text-white text-xl font-bold mb-2">
                    {videos[activeVideo].title}
                  </h3>
                  <div className="flex items-center text-gray-300">
                    <span className="mr-4">
                      👨‍🏫 {videos[activeVideo].instructor}
                    </span>
                    <span>⏱️ {videos[activeVideo].duration}</span>
                  </div>
                </div>
              </div>

              {/* Video Controls */}
              <div className="bg-gray-900 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <button className="h-10 w-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20">
                      <PlayCircle className="h-5 w-5 text-white" />
                    </button>
                    <button className="h-10 w-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20">
                      <Volume2 className="h-5 w-5 text-white" />
                    </button>
                  </div>
                  <div className="flex items-center space-x-4">
                    <button className="text-white hover:text-gray-300">
                      <FileVideo className="h-5 w-5" />
                    </button>
                    <button className="text-white hover:text-gray-300">
                      <Maximize2 className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Video Stats */}
            <div className="mt-6 grid grid-cols-3 gap-4">
              <div className="bg-white p-4 rounded-xl shadow">
                <div className="text-2xl font-bold text-gray-900">24/7</div>
                <div className="text-gray-600">Live Support</div>
              </div>
              <div className="bg-white p-4 rounded-xl shadow">
                <div className="text-2xl font-bold text-gray-900">5000+</div>
                <div className="text-gray-600">Video Library</div>
              </div>
              <div className="bg-white p-4 rounded-xl shadow">
                <div className="text-2xl font-bold text-gray-900">HD</div>
                <div className="text-gray-600">Quality Videos</div>
              </div>
            </div>
          </div>

          {/* Video Playlist */}
          <div>
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6">
                <h3 className="font-bold text-xl">Upcoming Live Sessions</h3>
                <p className="text-blue-100">Join these classes live</p>
              </div>

              <div className="p-4 max-h-[500px] overflow-y-auto">
                {videos.map((video, index) => (
                  <button
                    key={video.id}
                    onClick={() => setActiveVideo(index)}
                    className={`w-full text-left p-4 rounded-xl mb-3 transition-all ${
                      activeVideo === index
                        ? "bg-blue-50 border-2 border-blue-200"
                        : "hover:bg-gray-50"
                    }`}
                  >
                    <div className="flex items-start">
                      <div className="h-12 w-12 bg-gradient-to-r from-gray-200 to-gray-300 rounded-lg flex items-center justify-center mr-4">
                        <div className="text-2xl">{video.thumbnail}</div>
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-1">
                          <span className="font-medium text-gray-900">
                            {video.title}
                          </span>
                          <span className="text-sm text-gray-500">
                            {video.duration}
                          </span>
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                          <span className="mr-3">👨‍🏫 {video.instructor}</span>
                          <span>👥 {video.viewers}</span>
                        </div>
                        <div className="mt-2">
                          <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                            {video.category}
                          </span>
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              <div className="p-4 border-t">
                <button className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg transition-shadow">
                  View All Sessions
                </button>
              </div>
            </div>

            {/* Recording Notice */}
            <div className="mt-6 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl p-6">
              <h4 className="font-bold text-gray-900 mb-2">
                All Sessions Recorded
              </h4>
              <p className="text-gray-600 text-sm mb-4">
                Missed a class? Watch recorded sessions anytime with lifetime
                access.
              </p>
              <button className="w-full py-2 border border-green-600 text-green-600 rounded-lg hover:bg-green-50">
                Access Recorded Library
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;

import React from "react";
import { TrendingUp, Users, Award, Briefcase, Clock, Star } from "lucide-react";

const StatsSection = () => {
  const stats = [
    {
      icon: <Users className="h-8 w-8" />,
      value: "50,000+",
      label: "Students Enrolled",
      change: "+25%",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: <Award className="h-8 w-8" />,
      value: "95%",
      label: "Success Rate",
      change: "+5%",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: <Briefcase className="h-8 w-8" />,
      value: "85%",
      label: "Placement Rate",
      change: "+8%",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: <Clock className="h-8 w-8" />,
      value: "10,000+",
      label: "Study Hours",
      change: "+40%",
      color: "from-orange-500 to-red-500",
    },
    {
      icon: <Star className="h-8 w-8" />,
      value: "4.9/5",
      label: "Student Rating",
      change: "+0.2",
      color: "from-yellow-500 to-amber-500",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 to-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Our <span className="text-yellow-300">Impressive</span> Numbers
          </h2>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            Trusted by thousands of students for quality education and career
            success
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all group"
            >
              <div className="flex items-center justify-between mb-4">
                <div
                  className={`p-3 rounded-xl bg-gradient-to-r ${stat.color}`}
                >
                  {stat.icon}
                </div>
                <div className="flex items-center text-green-400 text-sm">
                  <TrendingUp className="h-4 w-4 mr-1" />
                  {stat.change}
                </div>
              </div>

              <div className="text-3xl font-bold mb-2">{stat.value}</div>
              <div className="text-gray-300">{stat.label}</div>

              <div className="mt-4 h-1 bg-white/10 rounded-full overflow-hidden">
                <div
                  className={`h-full bg-gradient-to-r ${stat.color} transition-all duration-1000 group-hover:w-full`}
                  style={{ width: `${Math.random() * 30 + 70}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Download Brochure */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-white/10 backdrop-blur-sm rounded-2xl p-8">
            <div className="text-left">
              <h3 className="text-xl font-bold mb-2">
                Download Complete Course Brochure
              </h3>
              <p className="text-gray-300">
                Get detailed information about all courses, fees, and schedules
              </p>
            </div>
            <button className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-2xl transition-all">
              Download PDF
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;

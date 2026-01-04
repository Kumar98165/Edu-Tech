import React from "react";
import {
  Trophy,
  Award,
  Users,
  Target,
  TrendingUp,
  Star,
  Briefcase,
  GraduationCap,
} from "lucide-react";

const AchievementSection = () => {
  const achievements = [
    {
      year: "2024",
      title: "National Education Excellence Award",
      description: "Best Online Education Platform in Nepal",
      icon: <Trophy className="h-8 w-8" />,
      color: "from-yellow-400 to-orange-500",
    },
    {
      year: "2023",
      title: "Top Lok Sewa Results",
      description: "1000+ selections in government jobs",
      icon: <Award className="h-8 w-8" />,
      color: "from-blue-500 to-cyan-500",
    },
    {
      year: "2023",
      title: "Best Entrance Results",
      description: "Highest MBBS/IOE selections",
      icon: <GraduationCap className="h-8 w-8" />,
      color: "from-green-500 to-emerald-500",
    },
    {
      year: "2022",
      title: "Innovation in Education",
      description: "AI-powered learning technology",
      icon: <Target className="h-8 w-8" />,
      color: "from-purple-500 to-pink-500",
    },
  ];

  const successStories = [
    {
      name: "Anil Sharma",
      course: "Lok Sewa - Nayab Subba",
      result: "Rank 5",
      placement: "Ministry of Finance",
      photo: "AS",
    },
    {
      name: "Priya Thapa",
      course: "MBBS Entrance",
      result: "Rank 12",
      placement: "TU Teaching Hospital",
      photo: "PT",
    },
    {
      name: "Rajesh Karki",
      course: "IOE Entrance",
      result: "Rank 8",
      placement: "Pulchowk Campus",
      photo: "RK",
    },
    {
      name: "Sita Gurung",
      course: "Banking Preparation",
      result: "Selected",
      placement: "Nepal Rastra Bank",
      photo: "SG",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-yellow-100 to-orange-100 text-orange-700 rounded-full mb-4">
            <Trophy className="h-5 w-5 mr-2" />
            <span className="font-bold">
              OUR ACHIEVEMENTS & SUCCESS STORIES
            </span>
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Transforming{" "}
            <span className="text-orange-600">Dreams into Reality</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            Join thousands of successful students who achieved their career
            goals with us
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Achievements */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-8">
              Our Achievements
            </h3>
            <div className="space-y-6">
              {achievements.map((achievement, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
                >
                  <div className="flex items-start">
                    <div
                      className={`p-3 rounded-xl bg-gradient-to-r ${achievement.color} text-white mr-4`}
                    >
                      {achievement.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
                          {achievement.year}
                        </span>
                        <TrendingUp className="h-5 w-5 text-green-500" />
                      </div>
                      <h4 className="font-bold text-gray-900 text-lg mb-2">
                        {achievement.title}
                      </h4>
                      <p className="text-gray-600">{achievement.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Success Stories */}
          <div>
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-bold text-gray-900">
                Success Stories
              </h3>
              <div className="flex items-center text-green-600">
                <Star className="h-5 w-5 fill-current mr-1" />
                <span className="font-bold">95% Success Rate</span>
              </div>
            </div>

            <div className="space-y-6">
              {successStories.map((story, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
                >
                  <div className="flex items-center">
                    <div className="h-16 w-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-xl font-bold mr-4">
                      {story.photo}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-900">{story.name}</h4>
                      <p className="text-gray-600 text-sm mb-2">
                        {story.course}
                      </p>
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-green-600 font-bold">
                            {story.result}
                          </span>
                          <span className="text-gray-500 text-sm ml-2">
                            Achieved
                          </span>
                        </div>
                        <div className="flex items-center text-blue-600">
                          <Briefcase className="h-4 w-4 mr-1" />
                          <span className="text-sm">{story.placement}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Placement Stats */}
            <div className="mt-8 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6">
              <h4 className="font-bold text-gray-900 mb-4">
                Placement Statistics
              </h4>
              <div className="space-y-4">
                {[
                  {
                    label: "Lok Sewa Selections",
                    percentage: 85,
                    color: "bg-blue-500",
                  },
                  {
                    label: "Medical Entrances",
                    percentage: 78,
                    color: "bg-green-500",
                  },
                  {
                    label: "Engineering Entrances",
                    percentage: 82,
                    color: "bg-purple-500",
                  },
                  {
                    label: "Banking Jobs",
                    percentage: 76,
                    color: "bg-yellow-500",
                  },
                ].map((stat, index) => (
                  <div key={index}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-700">{stat.label}</span>
                      <span className="font-bold">{stat.percentage}%</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${stat.color} rounded-full`}
                        style={{ width: `${stat.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AchievementSection;

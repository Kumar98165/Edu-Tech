import React from "react";
import {
  Award,
  Users,
  Target,
  Globe,
  Clock,
  Shield,
  CheckCircle,
  Video,
  BookOpen,
  GraduationCap,
} from "lucide-react";

const About = () => {
  const stats = [
    { icon: <Users />, value: "25,000+", label: "Active Students" },
    { icon: <Award />, value: "50+", label: "Expert Instructors" },
    { icon: <Globe />, value: "100+", label: "Countries" },
    { icon: <BookOpen />, value: "500+", label: "Courses" },
    { icon: <GraduationCap />, value: "95%", label: "Success Rate" },
    { icon: <Clock />, value: "24/7", label: "Support" },
  ];

  const values = [
    {
      icon: <Target className="h-8 w-8" />,
      title: "Mission",
      description:
        "To democratize quality education through technology and make learning accessible to everyone.",
    },
    {
      icon: <Globe className="h-8 w-8" />,
      title: "Vision",
      description:
        "Create a world where anyone, anywhere can transform their life through accessible education.",
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Core Values",
      description:
        "Excellence, Innovation, Integrity, Student Success, and Continuous Improvement.",
    },
  ];

  const features = [
    "Live Interactive Classes",
    "Recorded Sessions Available",
    "AI-Powered Learning Assistant",
    "Daily Practice Tests",
    "Certified Instructors",
    "Industry-Relevant Curriculum",
    "Career Support",
    "Mobile App Access",
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              About NextGen Edu
            </h1>
            <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto">
              Transforming education through technology, innovation, and expert
              guidance
            </p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 text-center shadow-lg"
            >
              <div className="text-blue-600 mb-3 flex justify-center">
                {stat.icon}
              </div>
              <div className="text-2xl font-bold text-gray-900">
                {stat.value}
              </div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Mission, Vision & Values */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Our Story & Values
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Founded with a vision to revolutionize education, we've been
            empowering learners worldwide since 2020.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <div key={index} className="bg-white p-8 rounded-xl shadow-lg">
              <div className="inline-flex p-3 bg-blue-100 text-blue-600 rounded-lg mb-4">
                {value.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {value.title}
              </h3>
              <p className="text-gray-600">{value.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Features */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Why Choose Us?
            </h2>
            <p className="text-gray-600">
              Everything you need for successful learning
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg"
              >
                <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                <span className="text-gray-800">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Meet Our Leadership
          </h2>
          <p className="text-gray-600">
            Experienced professionals guiding your learning journey
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              name: "Dr. Anil Sharma",
              role: "CEO & Founder",
              exp: "15+ years in EdTech",
            },
            { name: "Priya Verma", role: "CTO", exp: "AI & Tech Expert" },
            {
              name: "Rajesh Kumar",
              role: "Head of Academics",
              exp: "Former University Dean",
            },
            {
              name: "Meera Patel",
              role: "Student Success",
              exp: "Career Counselor",
            },
          ].map((member, index) => (
            <div key={index} className="text-center">
              <div className="h-32 w-32 mx-auto bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mb-4" />
              <h3 className="font-bold text-gray-900">{member.name}</h3>
              <p className="text-blue-600 font-medium">{member.role}</p>
              <p className="text-sm text-gray-600">{member.exp}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Start Your Learning Journey Today
          </h2>
          <p className="text-gray-600 mb-8 text-lg">
            Join thousands of successful learners who have transformed their
            careers with us.
          </p>
          <button className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all">
            Explore Courses
          </button>
        </div>
      </div>
    </div>
  );
};

export default About;

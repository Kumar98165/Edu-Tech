import React, { useState, useEffect, useRef } from "react";
import { 
  Check, 
  Clock, 
  Users, 
  Star, 
  BookOpen, 
  Award, 
  Zap, 
  Building, 
  Target, 
  TrendingUp, 
  Code, 
  Globe,
  ChevronRight,
  Sparkles,
  Trophy,
  Shield,
  Rocket,
  Brain,
  GraduationCap,
  Layers,
  BarChart3,
  Languages
} from "lucide-react";

const Pricing = () => {
  const [selectedCategory, setSelectedCategory] = useState("loksewa");
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const courseCategories = [
    {
      id: "loksewa",
      title: "Lok Sewa Aayog Preparation",
      icon: <Building className="h-6 w-6" />,
      color: "from-blue-500 to-cyan-500",
      gradient: "linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%)",
      courses: [
        {
          name: "Nayab Subba Preparation",
          duration: "6 months",
          price: "Rs. 15,000",
          discount: "Rs. 12,000",
          students: "1,250+",
          rating: 4.8,
          badge: "Most Popular"
        },
        {
          name: "Kharidar Preparation",
          duration: "4 months",
          price: "Rs. 12,000",
          discount: "Rs. 9,000",
          students: "850+",
          rating: 4.7,
          badge: "Fast Track"
        },
        {
          name: "Section Officer",
          duration: "8 months",
          price: "Rs. 25,000",
          discount: "Rs. 20,000",
          students: "450+",
          rating: 4.9,
          badge: "Premium"
        },
        {
          name: "Lok Sewa Interview",
          duration: "1 month",
          price: "Rs. 5,000",
          discount: "Rs. 3,500",
          students: "2,100+",
          rating: 4.6,
          badge: "Crash Course"
        },
      ],
    },
    {
      id: "entrance",
      title: "Entrance Preparation",
      icon: <Target className="h-6 w-6" />,
      color: "from-purple-500 to-pink-500",
      gradient: "linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)",
      courses: [
        {
          name: "CMAT Preparation",
          duration: "5 months",
          price: "Rs. 18,000",
          discount: "Rs. 15,000",
          students: "980+",
          rating: 4.8,
          badge: "Best Value"
        },
        {
          name: "BBA Entrance",
          duration: "3 months",
          price: "Rs. 10,000",
          discount: "Rs. 8,000",
          students: "1,200+",
          rating: 4.7,
          badge: "Fast Track"
        },
        {
          name: "CEE Medical",
          duration: "6 months",
          price: "Rs. 25,000",
          discount: "Rs. 20,000",
          students: "1,500+",
          rating: 4.9,
          badge: "Premium"
        },
        {
          name: "IOE Engineering",
          duration: "7 months",
          price: "Rs. 22,000",
          discount: "Rs. 18,000",
          students: "1,350+",
          rating: 4.8,
          badge: "Most Popular"
        },
      ],
    },
    {
      id: "management",
      title: "Management & Commerce",
      icon: <TrendingUp className="h-6 w-6" />,
      color: "from-emerald-500 to-green-500",
      gradient: "linear-gradient(135deg, #10b981 0%, #22c55e 100%)",
      courses: [
        {
          name: "BBA Complete",
          duration: "4 years",
          price: "Rs. 150,000/year",
          discount: "Rs. 120,000/year",
          students: "320+",
          rating: 4.7,
          badge: "Degree Program"
        },
        {
          name: "MBA Preparation",
          duration: "2 years",
          price: "Rs. 200,000/year",
          discount: "Rs. 160,000/year",
          students: "280+",
          rating: 4.8,
          badge: "Premium"
        },
        {
          name: "Tally + VAT",
          duration: "3 months",
          price: "Rs. 12,000",
          discount: "Rs. 9,000",
          students: "650+",
          rating: 4.6,
          badge: "Professional"
        },
        {
          name: "Banking Prep",
          duration: "4 months",
          price: "Rs. 15,000",
          discount: "Rs. 12,000",
          students: "890+",
          rating: 4.7,
          badge: "Career Oriented"
        },
      ],
    },
    {
      id: "it",
      title: "IT & Technical Courses",
      icon: <Code className="h-6 w-6" />,
      color: "from-orange-500 to-red-500",
      gradient: "linear-gradient(135deg, #f97316 0%, #ef4444 100%)",
      courses: [
        {
          name: "Web Development",
          duration: "6 months",
          price: "Rs. 25,000",
          discount: "Rs. 20,000",
          students: "1,100+",
          rating: 4.9,
          badge: "High Demand"
        },
        {
          name: "Python Programming",
          duration: "4 months",
          price: "Rs. 18,000",
          discount: "Rs. 15,000",
          students: "950+",
          rating: 4.8,
          badge: "Beginner Friendly"
        },
        {
          name: "Data Science",
          duration: "8 months",
          price: "Rs. 35,000",
          discount: "Rs. 28,000",
          students: "420+",
          rating: 4.9,
          badge: "Premium"
        },
        {
          name: "Cyber Security",
          duration: "6 months",
          price: "Rs. 30,000",
          discount: "Rs. 24,000",
          students: "380+",
          rating: 4.7,
          badge: "Specialized"
        },
      ],
    },
    {
      id: "language",
      title: "Language Courses",
      icon: <Globe className="h-6 w-6" />,
      color: "from-violet-500 to-purple-500",
      gradient: "linear-gradient(135deg, #8b5cf6 0%, #a855f7 100%)",
      courses: [
        {
          name: "English Speaking",
          duration: "3 months",
          price: "Rs. 10,000",
          discount: "Rs. 8,000",
          students: "1,800+",
          rating: 4.8,
          badge: "Communication"
        },
        {
          name: "IELTS Preparation",
          duration: "2 months",
          price: "Rs. 15,000",
          discount: "Rs. 12,000",
          students: "2,100+",
          rating: 4.9,
          badge: "Test Prep"
        },
        {
          name: "Japanese N5/N4",
          duration: "6 months",
          price: "Rs. 20,000",
          discount: "Rs. 16,000",
          students: "650+",
          rating: 4.7,
          badge: "Language"
        },
        {
          name: "Korean EPS-TOPIK",
          duration: "4 months",
          price: "Rs. 18,000",
          discount: "Rs. 14,000",
          students: "520+",
          rating: 4.6,
          badge: "Career Focus"
        },
      ],
    },
  ];

  const packages = [
    {
      name: "Basic",
      price: "Rs. 2,999",
      period: "per month",
      features: [
        "Access to 5 courses",
        "Live Classes (2/week)",
        "Practice Tests (10)",
        "Email Support",
        "Basic AI Tutor Access",
      ],
      icon: <BookOpen className="h-8 w-8" />,
      color: "from-blue-500 to-cyan-500",
      badge: null,
      tilt: -2,
    },
    {
      name: "Pro",
      price: "Rs. 7,999",
      period: "per month",
      features: [
        "Access to ALL courses",
        "Unlimited Live Classes",
        "Unlimited Practice Tests",
        "Priority Support",
        "Full AI Tutor Access",
        "Personal Mentor",
        "Certificate",
      ],
      icon: <Award className="h-8 w-8" />,
      color: "from-purple-600 to-pink-600",
      badge: "MOST POPULAR",
      tilt: 0,
    },
    {
      name: "Annual",
      price: "Rs. 79,999",
      period: "per year",
      features: [
        "Everything in Pro",
        "Save 20%",
        "Free Workshop Access",
        "Career Counseling",
        "Job Placement Support",
        "Lifetime Community Access",
      ],
      icon: <Zap className="h-8 w-8" />,
      color: "from-emerald-600 to-green-600",
      badge: "BEST VALUE",
      tilt: 2,
    },
  ];

  const stats = [
    { 
      value: "95%", 
      label: "Success Rate", 
      icon: <Trophy className="h-8 w-8" />,
      gradient: "from-yellow-500 to-orange-500"
    },
    { 
      value: "50,000+", 
      label: "Students Guided", 
      icon: <GraduationCap className="h-8 w-8" />,
      gradient: "from-blue-500 to-purple-500"
    },
    { 
      value: "24/7", 
      label: "Support Available", 
      icon: <Shield className="h-8 w-8" />,
      gradient: "from-green-500 to-emerald-500"
    },
  ];

  const parallaxOffset = scrollY * 0.1;
  const mouseX = (mousePosition.x / window.innerWidth - 0.5) * 20;
  const mouseY = (mousePosition.y / window.innerHeight - 0.5) * 20;

  return (
    <div 
      ref={containerRef}
      className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-blue-50 overflow-hidden"
      style={{
        background: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(59, 130, 246, 0.05) 0%, transparent 50%)`,
      }}
    >
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-3/4 left-1/2 w-48 h-48 bg-gradient-to-r from-emerald-500/10 to-green-500/10 rounded-full blur-2xl animate-pulse delay-500"></div>
      </div>

      {/* Hero Section with 3D Effect */}
      <div 
        className="relative overflow-hidden"
        style={{
          transform: `translate3d(${mouseX * 0.1}px, ${mouseY * 0.1}px, 0)`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900">
          <div 
            className="absolute inset-0 opacity-50"
            style={{
              backgroundImage: `radial-gradient(circle at 30% 20%, rgba(255,255,255,0.1) 2px, transparent 40px),
                                radial-gradient(circle at 70% 40%, rgba(255,255,255,0.1) 1px, transparent 30px),
                                radial-gradient(circle at 40% 70%, rgba(255,255,255,0.1) 2px, transparent 50px)`,
              backgroundSize: '600px 600px',
            }}
          ></div>
        </div>

        <div 
          className="container mx-auto px-4 py-32 relative z-10"
          style={{
            transform: `perspective(1000px) rotateX(${mouseY * 0.05}deg) rotateY(${mouseX * 0.05}deg)`,
          }}
        >
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
              <Sparkles className="h-4 w-4 text-yellow-300" />
              <span className="text-sm font-medium">TRUSTED BY 10,000+ STUDENTS</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight bg-gradient-to-r from-white via-blue-100 to-cyan-100 bg-clip-text text-transparent">
              Pricing Plans & Courses
            </h1>
            
            <p className="text-xl md:text-2xl mb-8 text-blue-100 font-light">
              Choose the perfect plan for your learning journey
            </p>
            
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600/20 to-purple-600/20 backdrop-blur-lg rounded-2xl px-8 py-4 border border-white/10">
              <Star className="h-6 w-6 text-yellow-300 animate-spin-slow" />
              <span className="font-medium text-lg">4.8/5 Rating from 10,000+ Students</span>
            </div>
          </div>
        </div>

        {/* Floating Elements */}
        <div 
          className="absolute top-1/4 left-10 w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl opacity-20 animate-float"
          style={{
            transform: `translateY(${parallaxOffset * 0.5}px) rotate(${mouseX * 0.5}deg)`,
          }}
        ></div>
        <div 
          className="absolute top-1/3 right-10 w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full opacity-20 animate-float delay-500"
          style={{
            transform: `translateY(${parallaxOffset * 0.3}px) rotate(${mouseY * 0.5}deg)`,
          }}
        ></div>
      </div>

      {/* Subscription Packages with 3D Cards */}
      <div className="container mx-auto px-4 py-24 relative">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
            Choose Your Plan
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Flexible learning options tailored to your needs
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {packages.map((pkg, index) => (
            <div
              key={index}
              className="relative group"
              style={{
                transform: `perspective(1000px) rotateY(${pkg.tilt}deg)`,
                transition: 'transform 0.5s ease-out',
              }}
            >
              {/* Card Shadow */}
              <div className="absolute inset-0 bg-gradient-to-r from-gray-900 to-gray-700 rounded-3xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity duration-500"></div>
              
              {/* Main Card */}
              <div
                className="relative bg-gradient-to-br from-white via-white to-gray-50 rounded-3xl border border-gray-200/50 shadow-2xl overflow-hidden group-hover:shadow-3xl transition-all duration-500 hover:-translate-y-2"
                style={{
                  backdropFilter: 'blur(10px)',
                  transform: `perspective(1000px) rotateY(${mouseX * 0.02}deg) rotateX(${mouseY * -0.02}deg)`,
                }}
              >
                {/* Animated Border */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                
                {pkg.badge && (
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <div className={`bg-gradient-to-r ${pkg.color} text-white px-6 py-2 rounded-full font-bold shadow-lg animate-pulse`}>
                      <div className="flex items-center gap-2">
                        <Trophy className="h-4 w-4" />
                        <span>{pkg.badge}</span>
                      </div>
                    </div>
                  </div>
                )}

                <div className="p-8 pt-12">
                  {/* Icon with 3D Effect */}
                  <div className="flex justify-center mb-8">
                    <div 
                      className={`p-6 rounded-2xl bg-gradient-to-r ${pkg.color} text-white shadow-xl relative`}
                      style={{
                        transform: 'perspective(500px) rotateX(10deg)',
                        boxShadow: '0 20px 40px rgba(0,0,0,0.1), inset 0 -10px 20px rgba(0,0,0,0.1)',
                      }}
                    >
                      {pkg.icon}
                    </div>
                  </div>

                  <div className="text-center mb-8">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{pkg.name}</h3>
                    <div className="flex items-center justify-center mb-2">
                      <span className="text-5xl font-bold text-gray-900">{pkg.price}</span>
                    </div>
                    <p className="text-gray-500 font-medium">{pkg.period}</p>
                  </div>

                  <ul className="space-y-4 mb-8">
                    {pkg.features.map((feature, idx) => (
                      <li 
                        key={idx}
                        className="flex items-start opacity-0 animate-fade-in"
                        style={{
                          animationDelay: `${idx * 100}ms`,
                          animationFillMode: 'forwards',
                        }}
                      >
                        <div className="flex-shrink-0 mt-1">
                          <div className="h-6 w-6 rounded-full bg-gradient-to-r from-green-400 to-emerald-500 flex items-center justify-center shadow-lg">
                            <Check className="h-4 w-4 text-white" />
                          </div>
                        </div>
                        <span className="ml-3 text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    className={`w-full py-4 rounded-xl font-bold text-lg bg-gradient-to-r ${pkg.color} text-white shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 relative overflow-hidden group`}
                  >
                    <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                    <span className="relative">Get Started</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Course Categories with Interactive 3D Grid */}
      <div className="bg-gradient-to-b from-white to-slate-50 py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
              Complete Course List
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Expert-led courses across various disciplines
            </p>
          </div>

          {/* 3D Category Tabs */}
          <div className="flex flex-wrap justify-center gap-4 mb-16 max-w-5xl mx-auto">
            {courseCategories.map((cat, index) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className="relative group"
                style={{
                  transform: `translateY(${index % 2 === 0 ? parallaxOffset * 0.1 : -parallaxOffset * 0.1}px)`,
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-gray-900 to-gray-700 rounded-xl blur opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>
                <div
                  className={`relative flex items-center gap-3 px-6 py-4 rounded-xl font-bold transition-all duration-500 ${
                    selectedCategory === cat.id
                      ? `bg-gradient-to-r ${cat.color} text-white shadow-2xl transform scale-105`
                      : 'bg-white text-gray-700 hover:bg-gray-50 shadow-lg'
                  }`}
                  style={{
                    transform: selectedCategory === cat.id 
                      ? 'perspective(500px) rotateX(5deg)' 
                      : 'none',
                    boxShadow: selectedCategory === cat.id
                      ? '0 20px 40px rgba(0,0,0,0.15)'
                      : '0 10px 25px rgba(0,0,0,0.1)',
                  }}
                >
                  <div className={`p-2 rounded-lg ${
                    selectedCategory === cat.id ? 'bg-white/20' : 'bg-gray-100'
                  }`}>
                    {cat.icon}
                  </div>
                  <span>{cat.title}</span>
                </div>
              </button>
            ))}
          </div>

          {/* 3D Course Grid */}
          <div className="max-w-6xl mx-auto">
            <div className="mb-12 text-center">
              <div className="inline-flex items-center gap-4 px-6 py-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl border border-gray-200/50">
                <div className={`p-3 rounded-lg bg-gradient-to-r ${courseCategories.find(c => c.id === selectedCategory)?.color} text-white shadow-lg`}>
                  {courseCategories.find(c => c.id === selectedCategory)?.icon}
                </div>
                <div className="text-left">
                  <h3 className="text-2xl font-bold text-gray-900">
                    {courseCategories.find(c => c.id === selectedCategory)?.title}
                  </h3>
                  <p className="text-gray-600">Professional courses with industry experts</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
              {courseCategories
                .find((cat) => cat.id === selectedCategory)
                ?.courses.map((course, index) => (
                  <div
                    key={index}
                    className="group relative"
                    style={{
                      transform: `translateY(${index % 2 === 0 ? parallaxOffset * 0.05 : -parallaxOffset * 0.05}px)`,
                    }}
                  >
                    {/* Card with 3D Effect */}
                    <div
                      className="relative bg-gradient-to-br from-white via-white to-gray-50 rounded-2xl border border-gray-200/50 shadow-xl overflow-hidden transform transition-all duration-500 group-hover:shadow-2xl group-hover:-translate-y-2"
                      style={{
                        backdropFilter: 'blur(10px)',
                        transform: 'perspective(1000px) rotateX(2deg)',
                      }}
                    >
                      {/* Badge */}
                      {course.badge && (
                        <div className="absolute top-4 right-4 z-10">
                          <div className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                            {course.badge}
                          </div>
                        </div>
                      )}

                      <div className="p-8">
                        <div className="flex justify-between items-start mb-6">
                          <div className="flex-1">
                            <h4 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                              {course.name}
                            </h4>
                            <div className="flex items-center gap-4 text-sm text-gray-500">
                              <div className="flex items-center gap-1">
                                <Clock className="h-4 w-4" />
                                <span>{course.duration}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Users className="h-4 w-4" />
                                <span>{course.students}</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-1 bg-gradient-to-r from-yellow-400 to-orange-400 px-3 py-1 rounded-full shadow-lg">
                            <Star className="h-4 w-4 text-white fill-current" />
                            <span className="text-sm font-bold text-white">{course.rating}</span>
                          </div>
                        </div>

                        <div className="mb-8">
                          <div className="flex items-center justify-between">
                            <div className="flex items-baseline gap-2">
                              <span className="text-3xl font-bold text-gray-900">{course.discount}</span>
                              <span className="text-gray-500 line-through">{course.price}</span>
                            </div>
                            <div className="bg-gradient-to-r from-green-400 to-emerald-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                              Save {Math.round((1 - parseInt(course.discount.replace(/[^0-9]/g, '')) / parseInt(course.price.replace(/[^0-9]/g, ''))) * 100)}%
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-3">
                          <button className="flex-1 relative overflow-hidden group">
                            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-600"></div>
                            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            <div className="relative py-3 rounded-xl font-bold text-white text-center transform group-hover:scale-105 transition-transform duration-300">
                              Enroll Now
                            </div>
                          </button>
                          <button className="px-6 py-3 border-2 border-blue-600 text-blue-600 rounded-xl font-bold hover:bg-blue-50 transition-all duration-300 group">
                            <div className="flex items-center gap-2">
                              <span>Details</span>
                              <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                            </div>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section with 3D Cards */}
      <div className="bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 py-24 relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 opacity-10">
          <div 
            className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full blur-3xl animate-pulse"
            style={{
              transform: `translate(${mouseX * 0.2}px, ${mouseY * 0.2}px)`,
            }}
          ></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              Need Help Choosing the Right Course?
            </h2>
            <p className="text-xl text-blue-200 mb-8">
              Get free career counseling from our experts. We'll help you choose the perfect course based on your goals and background.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="relative group"
                style={{
                  transform: `translateY(${parallaxOffset * 0.1}px)`,
                }}
              >
                {/* 3D Card */}
                <div
                  className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl border border-white/20 p-8 shadow-2xl overflow-hidden transform transition-all duration-500 group-hover:scale-105"
                  style={{
                    transform: 'perspective(1000px) rotateX(5deg)',
                  }}
                >
                  {/* Hover Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

                  {/* Icon */}
                  <div className="flex justify-center mb-6">
                    <div className={`p-4 rounded-xl bg-gradient-to-r ${stat.gradient} shadow-lg`}>
                      {stat.icon}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="text-center">
                    <div className="text-4xl font-bold text-white mb-2">{stat.value}</div>
                    <p className="text-blue-200 font-medium">{stat.label}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <p className="text-xl text-blue-200 mb-8">
              Need help choosing a course? Visit the homepage enquiry form to get free career guidance.
            </p>
            <button className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-2xl font-bold text-lg shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300 group">
              <Brain className="h-6 w-6" />
              <span>Get Free Career Counseling</span>
              <ChevronRight className="h-5 w-5 group-hover:translate-x-2 transition-transform" />
            </button>
          </div>
        </div>
      </div>

      {/* Add custom animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }

        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }

        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
        }

        .delay-500 {
          animation-delay: 500ms;
        }

        .delay-1000 {
          animation-delay: 1000ms;
        }
      `}</style>
    </div>
  );
};

export default Pricing;